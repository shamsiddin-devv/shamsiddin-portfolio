import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CONTENT, LANG_LIST, isLang } from "@/pages/portfolio/locales";
import { PERSONAL, RESUME_PDF } from "@/pages/portfolio/personal";

type ResumeText = (typeof CONTENT)["uz"]["resumePage"];

function ResumeDocument({ url, text }: { url: string; text: ResumeText }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const controller = new AbortController();
    const { signal } = controller;
    const ready = () => { if (!signal.aborted) setStatus("ready"); };
    const failed = () => { if (!signal.aborted) setStatus("error"); };

    void import("./pdf-view")
      .then(({ showResumePdf }) => showResumePdf(container, url, signal, ready, failed))
      .catch(failed);

    return () => controller.abort();
  }, [url]);

  return (
    <main className="mx-auto w-full max-w-content px-4 pt-8 md:px-6 md:pt-12" aria-label={`${PERSONAL.name} — ${text.title}`}>
      {status === "loading" ? <p role="status" className="text-center text-sm text-foreground-600">{text.loading}</p> : null}
      {status === "error" ? <p role="alert" className="text-center text-sm text-foreground-700">{text.error}</p> : null}
      <div ref={containerRef} className="resume-sheet pdfViewer" />
    </main>
  );
}

export default function ResumePage() {
  const { lang: param } = useParams<{ lang: string }>();
  const lang = param && isLang(param) ? param : "uz";
  const { meta, resumePage } = CONTENT[lang];
  const pdf = RESUME_PDF[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.lang = lang;
    document.title = `${PERSONAL.name} — ${resumePage.title}`;
    document.head.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [lang, meta.description, resumePage.title]);

  return (
    <div className="min-h-screen bg-background-100 pb-14">
      <div className="no-print border-b border-background-200 bg-background-50">
        <div className="mx-auto flex w-full max-w-content flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground-800 transition-colors hover:text-primary-700">
            <i className="ri-arrow-left-line text-base" aria-hidden />
            {resumePage.back}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex items-center gap-1 rounded-md border border-background-300 p-1" aria-label={CONTENT[lang].resume.subtitle}>
              {LANG_LIST.map((item) => (
                <Link
                  key={item.code}
                  to={`/resume/${item.code}`}
                  hrefLang={item.code}
                  lang={item.code}
                  aria-label={item.label}
                  aria-current={item.code === lang ? "page" : undefined}
                  className={`whitespace-nowrap rounded px-2.5 py-1.5 font-label text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    item.code === lang ? "bg-foreground-950 text-background-50" : "text-foreground-600 hover:bg-background-200"
                  }`}
                >
                  {item.short}
                </Link>
              ))}
            </nav>
            <a href={pdf} download className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary-600 px-4 py-2.5 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-700">
              <i className="ri-download-2-line text-base" aria-hidden />
              {resumePage.download}
            </a>
          </div>
        </div>
      </div>

      <ResumeDocument key={lang} url={pdf} text={resumePage} />
    </div>
  );
}
