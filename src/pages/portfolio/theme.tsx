import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { matchPath, useLocation } from "react-router-dom";

export type Theme = "light" | "dark";

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeState>({
  theme: "light",
  toggleTheme: () => undefined,
});

const STORAGE_KEY = "shamsiddin-portfolio-theme";
const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";
const parsePreference = (value: string | null): Theme | null => (value === "dark" || value === "light") ? value : null;

const readPreference = (): Theme | null => {
  try {
    return parsePreference(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const getSystemTheme = (): Theme => window.matchMedia(SYSTEM_THEME_QUERY).matches ? "dark" : "light";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [preference, setPreference] = useState(readPreference);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const theme = preference ?? systemTheme;
  const isResume = Boolean(matchPath("/resume/:lang", pathname));
  const displayedTheme = isResume ? "light" : theme;
  const colorScheme = isResume ? "light" : preference ?? "light dark";

  useEffect(() => {
    const media = window.matchMedia(SYSTEM_THEME_QUERY);
    const updateSystemTheme = () => setSystemTheme(media.matches ? "dark" : "light");
    const updatePreference = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) setPreference(readPreference());
    };
    media.addEventListener("change", updateSystemTheme);
    window.addEventListener("storage", updatePreference);
    updateSystemTheme();
    return () => {
      media.removeEventListener("change", updateSystemTheme);
      window.removeEventListener("storage", updatePreference);
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", displayedTheme === "dark");
    document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.setAttribute("content", colorScheme);
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
      "content", displayedTheme === "dark" ? "#18181b" : "#fafafa",
    );
  }, [displayedTheme, colorScheme]);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    const override = next === systemTheme ? null : next;
    setPreference(override);
    try {
      if (override) window.localStorage.setItem(STORAGE_KEY, override);
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be disabled while theme switching still works.
    }
  }, [systemTheme, theme]);

  const value = useMemo<ThemeState>(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
