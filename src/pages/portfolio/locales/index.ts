import type { Content, Lang } from "../types";
import uz from "./uz";
import ru from "./ru";
import en from "./en";

export const CONTENT: Record<Lang, Content> = { uz, ru, en };

export const LANG_LIST: { code: Lang; short: string; label: string }[] = [
  { code: "uz", short: "UZ", label: "O'zbekcha" },
  { code: "ru", short: "RU", label: "Русский" },
  { code: "en", short: "EN", label: "English" },
];

export const isLang = (value: string): value is Lang => value === "uz" || value === "ru" || value === "en";