import { useLang } from "../lang";
import { PERSONAL } from "../personal";

import DeveloperCard from "./DeveloperCard";

const STACK_MARQUEE = [
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "REST API",
  "Prisma",
  "Docker",
  "Redis",
  "JWT",
  "Express",
  "Git",
];

export default function Hero() {
  const { t } = useLang();
  const [first, ...rest] = PERSONAL.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="developer-hero relative pt-[118px] md:pt-[148px]">
      <div className="mx-auto w-full max-w-content px-4 md:px-6">
        <div className="hero-layout grid items-center gap-12 lg:grid-cols-[1.06fr_.94fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <span className="enter inline-flex items-center gap-2.5 rounded-full border border-background-300/90 bg-background-50/70 px-3.5 py-1.5 text-[12px] font-medium text-foreground-700 backdrop-blur-sm">
              <span className="pulse-dot grid size-1.5 place-items-center rounded-full bg-primary-500" aria-hidden />
              {t.hero.status}
            </span>

            <p className="hero-eyebrow enter">&lt;{t.hero.eyebrow} /&gt;</p>

            <h1
              className="hero-name enter mt-7 font-heading text-[clamp(2.9rem,8.2vw,5.4rem)] leading-[0.9] tracking-[-0.03em] text-foreground-950"
              style={{ ["--enter-delay" as string]: "90ms" }}
            >
              <span className="block">{first}</span>
              <span className="block">{last}</span>
            </h1>

            <p
              className="hero-role enter mt-6 max-w-lg font-heading text-[1.4rem] italic leading-[1.3] text-primary-700 md:text-[1.7rem]"
              style={{ ["--enter-delay" as string]: "180ms" }}
            >
              {t.hero.role}
            </p>

            <p
              className="enter mt-5 max-w-xl text-[15px] leading-[1.8] text-foreground-600 md:text-base"
              style={{ ["--enter-delay" as string]: "250ms" }}
            >
              {t.hero.bio}
            </p>

            <div className="enter mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center" style={{ ["--enter-delay" as string]: "330ms" }}>
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-6 py-3.5 text-sm font-medium text-background-50 transition-all duration-300 hover:bg-primary-600"
              >
                {t.hero.ctaWork}
                <span className="grid size-4 place-items-center transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
                  <i className="ri-arrow-right-line text-base" />
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-foreground-950/20 px-6 py-3.5 text-sm font-medium text-foreground-900 transition-all duration-300 hover:border-foreground-950/40 hover:bg-background-100"
              >
                {t.hero.ctaContact}
              </a>
            </div>

            <div className="enter mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] font-medium text-foreground-500" style={{ ["--enter-delay" as string]: "400ms" }}>
              <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-700">
                <i className="ri-github-line text-[15px]" aria-hidden />
                GitHub
              </a>
              <a href={PERSONAL.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-700">
                <i className="ri-telegram-line text-[15px]" aria-hidden />
                Telegram
              </a>
              <a href={PERSONAL.telegramChannel} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-700">
                <i className="ri-megaphone-line text-[15px]" aria-hidden />
                {t.contact.telegramChannelLabel}
              </a>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-700">
                <i className="ri-linkedin-line text-[15px]" aria-hidden />
                LinkedIn
              </a>
            </div>
          </div>

          <DeveloperCard />
        </div>
      </div>

      <div className="marquee mt-14 overflow-hidden border-y border-background-200 bg-background-100/50 py-3.5 md:mt-20" aria-label={t.hero.marqueeLabel}>
        <div className="marquee-track items-center gap-10 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {STACK_MARQUEE.map((item) => (
                <span key={item} className="flex items-center gap-10 text-[12px] font-medium tracking-[0.1em] text-foreground-500">
                  {item}
                  <span className="size-1 rounded-full bg-accent-500/70" aria-hidden />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
