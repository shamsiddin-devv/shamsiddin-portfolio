import { useState, type FormEvent } from "react";
import { useLang } from "../lang";
import { FORM_URL, PERSONAL } from "../personal";

type FormState = "idle" | "sending" | "done" | "error";

const SOCIALS = [
  { label: "Telegram", href: PERSONAL.telegram, handle: PERSONAL.telegramHandle, icon: "ri-telegram-line" },
  { label: "telegramChannelLabel", href: PERSONAL.telegramChannel, handle: PERSONAL.telegramChannelHandle, icon: "ri-megaphone-line" },
  { label: "GitHub", href: PERSONAL.github, handle: PERSONAL.githubHandle, icon: "ri-github-line" },
  { label: "LinkedIn", href: PERSONAL.linkedin, handle: PERSONAL.linkedinHandle, icon: "ri-linkedin-line" },
];

const FIELD =
  "h-12 w-full min-w-0 rounded-xl border border-background-300 bg-background-50 px-3.5 text-sm text-foreground-900 placeholder:text-foreground-400 transition-colors duration-300 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200";

export default function Contact() {
  const { t } = useLang();
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [messageLength, setMessageLength] = useState(0);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: robotlar to'ldiradi — tashqi so'rov yubormay, oddiy natija ko'rsatamiz
    if (String(data.get("website_alt") || "").trim() !== "") {
      form.reset();
      setMessageLength(0);
      setState("done");
      return;
    }

    const payload = new FormData();
    payload.append("name", String(data.get("name") || "").trim());
    payload.append("email", String(data.get("email") || "").trim());
    payload.append("message", String(data.get("message") || "").trim());

    setState("sending");
    try {
      const response = await fetch(FORM_URL, { method: "POST", body: payload });
      const responseText = await response.text();
      let parsed: { code?: string; message?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }
      const ok = response.ok && parsed?.code === "OK";
      if (!ok) {
        const serverMessage = parsed?.meta?.message || parsed?.meta?.detail || parsed?.message || "";
        setErrorMsg(serverMessage && !serverMessage.toLowerCase().includes("spam") ? serverMessage : t.contact.error);
        setState("error");
        return;
      }
      form.reset();
      setMessageLength(0);
      setErrorMsg("");
      setState("done");
    } catch {
      setErrorMsg(t.contact.error);
      setState("error");
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-background-200 bg-background-100/50 py-16 md:py-24">

      <div className="relative mx-auto w-full max-w-content px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
          <div className="reveal">
            <p className="flex items-center gap-3 text-[12.5px] font-medium text-foreground-500">
              <span className="h-px w-9 bg-accent-500" aria-hidden />
              {t.contact.label}
            </p>
            <h2 className="mt-5 font-heading text-[2.4rem] leading-[1.0] tracking-[-0.025em] text-foreground-950 md:text-[3.6rem]">{t.contact.title}</h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-foreground-600">{t.contact.subtitle}</p>

            <div className="mt-9 flex flex-col">
              <a href={`mailto:${PERSONAL.email}`} className="group flex items-center justify-between gap-4 border-t border-background-300 py-4">
                <span className="flex min-w-0 flex-col">
                  <span className="text-[11.5px] font-medium text-foreground-500">{t.contact.emailLabel}</span>
                  <span className="mt-1 break-all text-[15px] font-medium text-foreground-900 transition-colors duration-300 group-hover:text-primary-700 sm:text-base">
                    {PERSONAL.email}
                  </span>
                </span>
                <span className="grid size-9 flex-none place-items-center rounded-full border border-background-300 text-foreground-500 transition-all duration-300 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
                  <i className="ri-mail-line text-base" aria-hidden />
                </span>
              </a>
              <a href={PERSONAL.phoneHref} className="group flex items-center justify-between gap-4 border-t border-background-300 py-4">
                <span className="flex flex-col">
                  <span className="text-[11.5px] font-medium text-foreground-500">{t.contact.phoneLabel}</span>
                  <span className="mt-1 text-[15px] font-medium text-foreground-900 transition-colors duration-300 group-hover:text-primary-700 sm:text-base">
                    {PERSONAL.phone}
                  </span>
                </span>
                <span className="grid size-9 flex-none place-items-center rounded-full border border-background-300 text-foreground-500 transition-all duration-300 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
                  <i className="ri-phone-line text-base" aria-hidden />
                </span>
              </a>
            </div>

            <p className="mt-8 text-[11.5px] font-medium text-foreground-500">{t.contact.socialLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-background-300 bg-background-50 px-3.5 py-2 text-[12.5px] font-medium text-foreground-800 transition-colors duration-300 hover:border-primary-400 hover:text-primary-700"
                  >
                    <i className={`${social.icon} text-base`} aria-hidden />
                    {social.label === "telegramChannelLabel" ? t.contact.telegramChannelLabel : social.label}
                    <span className="hidden text-foreground-500 sm:inline">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-panel reveal rounded-[1.6rem] border border-background-200 bg-background-50 p-5 md:p-8" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <h3 className="font-heading text-[1.6rem] leading-none tracking-tight text-foreground-950">{t.contact.formTitle}</h3>
            <form id="portfolio-contact-form" data-readdy-form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
              <div className="flex min-w-0 flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-[11.5px] font-medium text-foreground-600">
                  {t.contact.nameLabel}
                </label>
                <input id="contact-name" name="name" type="text" required placeholder={t.contact.namePlaceholder} className={FIELD} />
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-[11.5px] font-medium text-foreground-600">
                  {t.contact.emailLabel}
                </label>
                <input id="contact-email" name="email" type="email" required placeholder={t.contact.emailPlaceholder} className={FIELD} />
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="contact-message" className="text-[11.5px] font-medium text-foreground-600">
                    {t.contact.messageLabel}
                  </label>
                  <span className="text-[10.5px] font-medium text-foreground-400">{messageLength}/500</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={500}
                  placeholder={t.contact.messagePlaceholder}
                  onChange={(event) => setMessageLength(event.target.value.length)}
                  className={`${FIELD} h-auto min-h-28 resize-none py-3 leading-relaxed`}
                />
                <span className="text-[11px] text-foreground-500">{t.contact.limit}</span>
              </div>

              <div className="form-honeypot" aria-hidden>
                <input type="text" name="website_alt" tabIndex={-1} autoComplete="off" readOnly />
              </div>

              <button
                type="submit"
                disabled={state === "sending"}
                className="group mt-1 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-600 px-5 py-3.5 text-sm font-medium text-background-50 transition-colors duration-300 hover:bg-primary-700 disabled:opacity-60"
              >
                {t.contact.submit}
                <span className="grid size-4 place-items-center transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
                  <i className="ri-arrow-right-line text-base" />
                </span>
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`text-[12px] leading-relaxed ${state === "error" ? "text-primary-800" : "text-accent-700"} ${
                  state === "idle" || state === "sending" ? "sr-only" : ""
                }`}
              >
                {state === "done" ? t.contact.success : state === "error" ? errorMsg || t.contact.error : ""}
              </p>

              <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-foreground-500">
                <i className="ri-shield-check-line mt-px text-sm text-primary-500" aria-hidden />
                {t.contact.note}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
