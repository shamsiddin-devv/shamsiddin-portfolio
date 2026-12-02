import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Content, Lang } from "./types";
import { CONTENT, isLang } from "./locales";

type LangState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Content;
};

const LangContext = createContext<LangState>({ lang: "uz", setLang: () => undefined, t: CONTENT.uz });

const STORAGE_KEY = "shamsiddin-portfolio-lang";

const readInitial = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isLang(saved)) return saved;
  } catch {
    // localStorage yo'q bo'lsa ham sahifa ishlayveradi
  }
  return "uz";
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitial);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // saqlash imkoni bo'lmasa e'tiborsiz qoldiramiz
    }
  }, []);

  const value = useMemo<LangState>(() => ({ lang, setLang, t: CONTENT[lang] }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
