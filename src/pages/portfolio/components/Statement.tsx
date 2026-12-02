import { useLang } from "../lang";

export default function Statement() {
  const { t } = useLang();

  return (
    <section className="developer-statement deep-band relative isolate overflow-hidden bg-primary-950 py-16 text-background-100 md:py-24">

      <div className="relative mx-auto w-full max-w-content px-4 md:px-6">
        <div className="grid gap-9 md:grid-cols-[1fr_auto] md:items-end">
          <div className="reveal">
            <p className="flex items-center gap-3 text-[12.5px] font-medium text-accent-300">
              <span className="h-px w-9 bg-accent-400" aria-hidden />
              {t.statement.label}
            </p>
            <h2 className="mt-6 max-w-4xl font-heading text-[2.1rem] italic leading-[1.12] tracking-[-0.02em] text-background-50 md:text-[3.4rem]">
              {t.statement.line}
            </h2>
            <p className="mt-7 max-w-xl text-[14.5px] leading-[1.8] text-background-300">{t.statement.note}</p>
          </div>
          <div className="reveal hidden md:block" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <span className="grid size-24 place-items-center rounded-full border border-background-100/20 text-background-100">
              <i className="ri-code-s-slash-line text-3xl text-accent-400" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}