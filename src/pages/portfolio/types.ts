export type Lang = "uz" | "ru" | "en";
export type ProjectId = "leximind" | "dealalert" | "workuz" | "meduzaai";

export interface Project {
  id: ProjectId;
  index: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  stack: string[];
}

type ValueLabel = { value: string; label: string };
type Section = { label: string; title: string };
type ResumeOption = { code: string; lang: Lang; label: string; note: string };

export interface Content {
  meta: { title: string; description: string };
  nav: Record<"work" | "about" | "stack" | "contact" | "resume", string>;
  hero: Record<"eyebrow" | "role" | "bio" | "ctaWork" | "ctaContact" | "status" | "scroll" | "codeCaption" | "marqueeLabel", string>;
  stats: ValueLabel[];
  work: Section & Record<"subtitle" | "viewLabel" | "liveLabel" | "stackLabel" | "featuredLabel" | "allLabel" | "githubCta" | "moreNote", string> & {
    items: Project[];
  };
  about: Section & {
    paragraphs: string[];
    facts: ValueLabel[];
    imageAlt: string;
    badge: string;
  };
  stack: Section & { subtitle: string; groups: { title: string; items: string[] }[] };
  process: Section & { items: { title: string; text: string }[] };
  statement: Record<"label" | "line" | "note", string>;
  contact: Section & Record<
    "subtitle" | "emailLabel" | "phoneLabel" | "socialLabel" | "telegramChannelLabel" | "formTitle" | "nameLabel" |
    "namePlaceholder" | "emailPlaceholder" | "messageLabel" | "messagePlaceholder" |
    "submit" | "note" | "success" | "error" | "limit",
    string
  >;
  footer: Record<"tagline" | "rights" | "top" | "made", string>;
  resume: Record<"button" | "title" | "subtitle" | "close" | "formatTitle" | "formatSubtitle" | "openWeb" | "openPdf" | "back", string> & {
    options: ResumeOption[];
  };
  resumePage: Record<"title" | "download" | "back" | "loading" | "error", string>;
}
