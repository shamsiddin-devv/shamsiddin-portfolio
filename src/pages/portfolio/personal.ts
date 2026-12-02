import type { Lang, ProjectId } from "./types";

export const PERSONAL = {
  name: "Shamsiddin Xamrokulov",
  email: "xamroqulovsh7@gmail.com",
  phone: "+998 97 192 22 27",
  phoneHref: "tel:+998971922227",
  telegram: "https://t.me/shamsiddin_devv",
  telegramHandle: "@shamsiddin_devv",
  telegramChannel: "https://t.me/shamsiddinblogs",
  telegramChannelHandle: "@shamsiddinblogs",
  github: "https://github.com/shamsiddin-devv",
  githubHandle: "shamsiddin-devv",
  linkedin: "https://www.linkedin.com/in/shamsiddindev",
  linkedinHandle: "in/shamsiddindev",
} as const;

export const RESUME_PDF: Record<Lang, string> = {
  uz: `${import.meta.env.BASE_URL}resumes/shamsiddin-xamrokulov-uz.pdf`,
  ru: `${import.meta.env.BASE_URL}resumes/shamsiddin-xamrokulov-ru.pdf`,
  en: `${import.meta.env.BASE_URL}resumes/shamsiddin-xamrokulov-en.pdf`,
};

export const FORM_URL = import.meta.env.VITE_CONTACT_FORM_URL || "https://readdy.ai/api/form/dc811h28ginl2btt8q10";

export const PROJECT_IMAGES: Record<ProjectId, string> = {
  leximind:
    `${import.meta.env.BASE_URL}images/leximind.jpg`,
  dealalert:
    `${import.meta.env.BASE_URL}images/dealalert.jpg`,
  workuz:
    `${import.meta.env.BASE_URL}images/workuz.jpg`,
  meduzaai:
    `${import.meta.env.BASE_URL}images/meduza.jpg`,
};

export const HERO_IMAGE =
  `${import.meta.env.BASE_URL}images/shams-hero.jpg`;

export const ABOUT_IMAGE =
  `${import.meta.env.BASE_URL}images/shams-workspace.jpg`;
