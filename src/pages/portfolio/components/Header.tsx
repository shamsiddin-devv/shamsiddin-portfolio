import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../lang";
import { useTheme } from "../theme";
import { useScrolled, useScrollProgress } from "../hooks";
import { PERSONAL } from "../personal";
import ResumeModal from "./ResumeModal";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_ITEMS: { key: "work" | "about" | "stack" | "contact"; hash: string }[] = [
  { key: "work", hash: "#work" },
  { key: "about", hash: "#about" },
  { key: "stack", hash: "#stack" },
  { key: "contact", hash: "#contact" },
];

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Yorug' rejimga o'tish" : "Qorong'u rejimga o'tish"}
      title={isDark ? "Yorug' rejim" : "Qorong'u rejim"}
      className="grid size-10 flex-none place-items-center rounded-full border border-background-300/80 bg-background-50/60 text-foreground-700 transition-all duration-300 hover:border-primary-400 hover:bg-background-100 hover:text-primary-700"
    >
      <i className={isDark ? "ri-sun-line text-base" : "ri-moon-line text-base"} aria-hidden />
    </button>
  );
}

export default function Header() {
  const { t } = useLang();
  const scrolled = useScrolled(10);
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px]">
          <div className="h-full origin-left bg-primary-500/70 transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} aria-hidden />
        </div>

        <div className={`transition-all duration-500 ease-smooth ${scrolled ? "pt-3" : "pt-1"}`}>
          <div className="mx-auto w-full max-w-content px-4 md:px-6">
            <div
              className={`header-frame relative flex items-center justify-between gap-3 rounded-full border transition-all duration-500 ease-smooth ${
                scrolled
                  ? "h-[62px] border-background-200/90 bg-background-50/85 px-2.5 backdrop-blur-xl md:px-3"
                  : "h-[74px] border-transparent bg-transparent px-1 md:px-2"
              }`}
            >
              <Link to="/" className="group flex items-center gap-2.5 pl-1" aria-label={t.meta.title}>
                <span className="grid size-9 flex-none place-items-center rounded-full border border-foreground-950/20 font-heading text-[15px] leading-none text-foreground-950 transition-colors duration-300 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
                  &lt;/&gt;
                </span>
                <span className="hidden flex-col leading-none sm:flex">
                  <span className="font-heading text-[17px] tracking-tight text-foreground-950">Shamsiddin</span>
                  <span className="mt-0.5 text-[10.5px] font-medium tracking-[0.13em] text-foreground-500">Backend Developer</span>
                </span>
              </Link>

              <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border border-background-200/70 bg-background-50/50 px-1.5 py-1.5 backdrop-blur-md lg:flex" aria-label="Asosiy navigatsiya">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.key}
                    href={item.hash}
                    className="whitespace-nowrap rounded-full px-4 py-1.5 text-[13.5px] font-medium text-foreground-600 transition-colors duration-300 hover:bg-background-100 hover:text-foreground-950"
                  >
                    {t.nav[item.key]}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <LanguageSwitcher className="hidden sm:block" />
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-4 py-2.5 text-[13.5px] font-medium text-background-50 transition-all duration-300 hover:bg-primary-600 sm:inline-flex"
                >
                  {t.resume.button}
                  <span className="grid size-3.5 place-items-center" aria-hidden>
                    <i className="ri-arrow-right-line text-[15px]" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-expanded={menuOpen}
                  aria-label="Menyu"
                  className="grid size-10 place-items-center rounded-full border border-background-300/80 text-foreground-900 transition-colors hover:bg-background-100 lg:hidden"
                >
                  <i className={menuOpen ? "ri-close-line text-lg" : "ri-menu-3-line text-lg"} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background-50 px-5 pb-10 pt-[92px] lg:hidden">
          <nav className="flex flex-col" aria-label="Mobil navigatsiya">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.hash}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between border-b border-background-200 py-4"
              >
                <span className="font-heading text-[26px] leading-none text-foreground-950">{t.nav[item.key]}</span>
                <i className="ri-arrow-right-line text-lg text-foreground-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary-600" aria-hidden />
              </a>
            ))}
          </nav>
          <div className="mt-7 flex flex-col gap-3">
            <LanguageSwitcher fullWidth />
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setResumeOpen(true);
              }}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-4 py-3.5 text-sm font-medium text-background-50"
            >
              {t.resume.button}
              <i className="ri-arrow-right-line text-base" aria-hidden />
            </button>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-background-300 px-4 py-3.5 text-sm font-medium text-foreground-800"
            >
              <i className="ri-mail-line text-base" aria-hidden />
              {PERSONAL.email}
            </a>
          </div>
        </div>
      ) : null}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
