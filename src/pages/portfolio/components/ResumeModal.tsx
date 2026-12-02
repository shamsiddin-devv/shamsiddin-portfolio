import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../lang";
import { RESUME_PDF } from "../personal";
import type { Lang } from "../types";

type Props = { open: boolean; onClose: () => void };

const OPTION_CLASS = "group flex w-full items-center gap-3.5 rounded-2xl border border-background-200 bg-background-50 px-3.5 py-3 text-left transition-colors duration-300 hover:border-primary-300 hover:bg-background-100";

function ResumeChoice({ code, label, lang, note, arrow }: { code: string; label: string; lang?: Lang; note?: string; arrow: string }) {
  return (
    <>
      <span aria-hidden className="grid size-10 flex-none place-items-center rounded-full border border-background-300 text-[10.5px] font-semibold tracking-[0.1em] text-foreground-700 transition-colors duration-300 group-hover:border-primary-400 group-hover:text-primary-700">
        {code}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span lang={lang} className="text-[14.5px] font-medium text-foreground-950">{label}</span>
        {note ? <span className="mt-0.5 text-[11px] text-foreground-500">{note}</span> : null}
      </span>
      <span className="grid size-8 flex-none place-items-center rounded-full bg-primary-500 text-background-50 transition-colors duration-300 group-hover:bg-primary-600">
        <i className={`${arrow} text-sm`} aria-hidden />
      </span>
    </>
  );
}

export default function ResumeModal({ open, onClose }: Props) {
  const { t } = useLang();
  const [selectedLang, setSelectedLang] = useState<Lang | null>(null);
  const selected = t.resume.options.find((option) => option.lang === selectedLang);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();
    headingRef.current?.focus();
  }, [open, selectedLang]);

  if (!open) return null;

  const closeDialog = () => dialogRef.current?.close();
  const handleClose = () => {
    setSelectedLang(null);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="portfolio-resume-dialog fixed inset-0 z-[80] items-end justify-center p-0 sm:items-center sm:p-6"
    >
      <button type="button" tabIndex={-1} aria-label={t.resume.close} onClick={closeDialog} className="scrim absolute inset-0 h-full w-full cursor-default backdrop-blur-sm" />
      <div className="relative w-full max-w-lg rounded-t-[1.75rem] border border-background-200 bg-background-50 p-6 sm:rounded-[1.75rem] sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="flex items-center gap-2.5 text-[11.5px] font-medium text-foreground-500">
              <span className="h-px w-7 bg-accent-500" aria-hidden />
              {selected ? <span lang={selected.lang}>{selected.label}</span> : "CV"}
            </p>
            <h2 ref={headingRef} tabIndex={-1} id={titleId} className="mt-3 font-heading text-[1.9rem] leading-[1.05] tracking-tight text-foreground-950">
              {selected ? t.resume.formatTitle : t.resume.title}
            </h2>
            <p id={descriptionId} className="mt-3 max-w-sm text-[13px] leading-[1.7] text-foreground-600">
              {selected ? t.resume.formatSubtitle : t.resume.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label={t.resume.close}
            className="grid size-9 flex-none place-items-center rounded-full border border-background-300 text-foreground-600 transition-colors hover:bg-background-100"
          >
            <i className="ri-close-line text-lg" aria-hidden />
          </button>
        </div>

        <ul className="mt-7 flex flex-col gap-2.5">
          {selected ? (
            <>
              <li>
                <Link to={`/resume/${selected.lang}`} hrefLang={selected.lang} target="_blank" rel="noopener noreferrer" className={OPTION_CLASS} onClick={closeDialog}>
                  <ResumeChoice code="WEB" label={t.resume.openWeb} arrow="ri-arrow-right-up-line" />
                </Link>
              </li>
              <li>
                <a href={RESUME_PDF[selected.lang]} hrefLang={selected.lang} target="_blank" rel="noopener noreferrer" className={OPTION_CLASS} onClick={closeDialog}>
                  <ResumeChoice code="PDF" label={t.resume.openPdf} note={selected.note} arrow="ri-arrow-right-up-line" />
                </a>
              </li>
            </>
          ) : t.resume.options.map((option) => (
            <li key={option.code}>
              <button type="button" className={OPTION_CLASS} onClick={() => setSelectedLang(option.lang)}>
                <ResumeChoice code={option.code} lang={option.lang} label={option.label} arrow="ri-arrow-right-line" />
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={selected ? () => setSelectedLang(null) : closeDialog}
          className="mt-6 w-full whitespace-nowrap rounded-full border border-background-300 px-4 py-3 text-[13px] font-medium text-foreground-700 transition-colors hover:bg-background-100"
        >
          {selected ? t.resume.back : t.resume.close}
        </button>
      </div>
    </dialog>
  );
}
