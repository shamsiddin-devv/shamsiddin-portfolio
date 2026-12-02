import { useEffect, useRef, useState } from "react";
import { useLang } from "../lang";
import { LANG_LIST } from "../locales";
import type { Lang } from "../types";

type Props = {
  fullWidth?: boolean;
  align?: "left" | "right";
  className?: string;
};

export default function LanguageSwitcher({ fullWidth = false, align = "right", className = "" }: Props) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = LANG_LIST.find((item) => item.code === lang) ?? LANG_LIST[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (next: Lang) => {
    setLang(next);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className={`relative ${fullWidth ? "w-full" : ""} ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Til / Язык / Language"
        className={`group inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-background-300/80 bg-background-50/60 px-3 text-foreground-800 transition-all duration-300 hover:border-primary-400 hover:bg-background-100 ${
          fullWidth ? "w-full justify-between px-4" : ""
        }`}
      >
        <span className="text-[10.5px] font-semibold tracking-[0.16em] text-foreground-500">{current.short}</span>
        <span className="h-3 w-px bg-background-300" aria-hidden />
        <span className="text-[12.5px] font-medium text-foreground-800">{current.label}</span>
        <i className={`ri-arrow-down-s-line text-[15px] text-foreground-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Til / Язык / Language"
          className={`absolute z-[60] mt-2 w-52 overflow-hidden rounded-2xl border border-background-200 bg-background-50 p-1.5 ${
            fullWidth ? "inset-x-0" : align === "right" ? "right-0" : "left-0"
          }`}
        >
          {LANG_LIST.map((item) => {
            const active = item.code === lang;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => pick(item.code)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    active ? "bg-primary-50" : "hover:bg-background-100"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`text-[10px] font-semibold tracking-[0.16em] ${active ? "text-primary-700" : "text-foreground-400"}`}>
                      {item.short}
                    </span>
                    <span className={`text-[13.5px] font-medium ${active ? "text-primary-800" : "text-foreground-800"}`}>{item.label}</span>
                  </span>
                  {active ? <i className="ri-check-line text-sm text-primary-600" aria-hidden /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}