import { AnnotationMode, getDocument, GlobalWorkerOptions, PixelsPerInch, RenderingCancelledException } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { PDFPageView } from "pdfjs-dist/web/pdf_viewer.mjs";
import "pdfjs-dist/web/pdf_viewer.css";
import "./resume.css";

GlobalWorkerOptions.workerSrc = workerUrl;

export async function showResumePdf(
  container: HTMLDivElement,
  url: string,
  signal: AbortSignal,
  onReady: () => void,
  onError: (error: unknown) => void,
) {
  if (signal.aborted) return;

  const loadingTask = getDocument({ url });
  let view: PDFPageView | undefined;
  let resize: ResizeObserver | undefined;
  const dispose = () => {
    resize?.disconnect();
    if (view) {
      view.destroy();
      view.div.remove();
    }
    void loadingTask.destroy().catch(() => undefined);
  };
  signal.addEventListener("abort", dispose, { once: true });

  const [document, viewer] = await Promise.all([loadingTask.promise, import("pdfjs-dist/web/pdf_viewer.mjs")]);
  const page = await document.getPage(1);
  if (signal.aborted) return;

  const eventBus = new viewer.EventBus();
  const linkService = new viewer.SimpleLinkService({ eventBus, externalLinkTarget: viewer.LinkTarget.BLANK });
  const naturalWidth = page.getViewport({ scale: PixelsPerInch.PDF_TO_CSS_UNITS }).width;
  const initialScale = container.clientWidth / naturalWidth;
  const pageView = new viewer.PDFPageView({
    container,
    id: page.pageNumber,
    scale: initialScale,
    defaultViewport: page.getViewport({ scale: initialScale * PixelsPerInch.PDF_TO_CSS_UNITS }),
    eventBus,
    layerProperties: { linkService },
    annotationMode: AnnotationMode.ENABLE,
    enableAutoLinking: false,
  });
  view = pageView;
  pageView.setPdfPage(page);

  const draw = () => {
    void pageView.draw().then(onReady).catch((error: unknown) => {
      if (!(error instanceof RenderingCancelledException)) onError(error);
    });
  };
  resize = new ResizeObserver(() => {
    const scale = container.clientWidth / naturalWidth;
    if (signal.aborted || scale <= 0 || scale === pageView.scale) return;
    pageView.update({ scale });
    draw();
  });
  resize.observe(container);
  draw();
}
