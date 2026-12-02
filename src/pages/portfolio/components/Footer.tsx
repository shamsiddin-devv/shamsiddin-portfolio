import { useState } from "react";
import { useLang } from "../lang";
import { LANG_LIST } from "../locales";
import { PERSONAL } from "../personal";
import ResumeModal from "./ResumeModal";

export default function Footer() {
  const { t, setLang } = useLang();
  const [resumeOpen, setResumeOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="deep-band grain relative overflow-hidden bg-primary-950 text-background-100">
      <div className="pointer-events-none absolute -right-20 -top-24 size-[300px] rounded-full border border-background-100/10" aria-hidden />

      <div className="relative mx-auto w-full max-w-content px-4 py-14 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8">
          <div>
            <p className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-background-50/25 font-heading text-base text-background-50">S</span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[17px] tracking-tight text-background-50">{PERSONAL.name}</span>
                <span className="mt-1 text-[10.5px] font-medium tracking-[0.12em] text-background-400">{t.hero.eyebrow}</span>
              </span>
            </p>
            <p className="mt-6 max-w-sm text-[13.5px] leading-[1.8] text-background-200">{t.footer.tagline}</p>
            <div className="mt-6 flex flex-col gap-2 text-[13.5px]">
              <a href={`mailto:${PERSONAL.email}`} className="inline-flex w-fit items-center gap-2 break-all text-background-100 transition-colors hover:text-background-50">
                <i className="ri-mail-line text-base text-background-400" aria-hidden />
                {PERSONAL.email}
              </a>
              <a href={PERSONAL.phoneHref} className="inline-flex w-fit items-center gap-2 text-background-100 transition-colors hover:text-background-50">
                <i className="ri-phone-line text-base text-background-400" aria-hidden />
                {PERSONAL.phone}
              </a>
            </div>
          </div>

          <nav className="flex flex-col gap-2.5" aria-label="Sahifa bo'limlari">
            <p className="text-[11px] font-medium text-background-400">{t.contact.label}</p>
            <a href="#work" className="w-fit text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              {t.nav.work}
            </a>
            <a href="#about" className="w-fit text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              {t.nav.about}
            </a>
            <a href="#stack" className="w-fit text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              {t.nav.stack}
            </a>
            <a href="#contact" className="w-fit text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              {t.nav.contact}
            </a>
            <button type="button" onClick={() => setResumeOpen(true)} className="mt-1 inline-flex w-fit items-center gap-1.5 text-[13.5px] font-medium text-background-50">
              <i className="ri-file-download-line text-base" aria-hidden />
              {t.resume.button}
            </button>
          </nav>

          <div className="flex flex-col gap-2.5">
            <p className="text-[11px] font-medium text-background-400">{t.contact.socialLabel}</p>
            <a href={PERSONAL.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              <i className="ri-telegram-line text-base" aria-hidden />
              Telegram
            </a>
            <a href={PERSONAL.telegramChannel} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              <i className="ri-megaphone-line text-base" aria-hidden />
              {t.contact.telegramChannelLabel}
            </a>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              <i className="ri-github-line text-base" aria-hidden />
              GitHub
            </a>
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 text-[13.5px] text-background-200 transition-colors hover:text-background-50">
              <i className="ri-linkedin-line text-base" aria-hidden />
              LinkedIn
            </a>

            <div className="mt-3 flex items-center gap-1.5">
              {LANG_LIST.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className="rounded-full border border-background-50/25 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.1em] text-background-200 transition-colors hover:border-background-50 hover:text-background-50"
                >
                  {item.short}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-background-100/15 pt-5 text-[12px] text-background-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {PERSONAL.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">{t.footer.made}</span>
            <a href="#top" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-background-50">
              {t.footer.top}
              <i className="ri-arrow-up-line text-sm" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </footer>
  );
}
