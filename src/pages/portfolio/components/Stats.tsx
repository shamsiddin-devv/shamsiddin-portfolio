import { useLang } from "../lang";

export default function Stats() {
  const { t } = useLang();
  return (
    <section className="developer-stats border-b border-background-200 bg-background-50">
      <div className="mx-auto w-full max-w-content px-4 md:px-6">
        <dl className="grid grid-cols-2 gap-y-9 py-11 md:grid-cols-4 md:gap-y-0 md:py-14 md:divide-x md:divide-background-200">
          {t.stats.map((item, index) => (
            <div
              key={item.label}
              className={`reveal flex flex-col ${index === 0 ? "md:pr-7" : "md:px-7"} ${index === 3 ? "md:pr-0" : ""}`}
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              <dd className="font-heading text-[2.5rem] leading-none tracking-[-0.02em] text-foreground-950 md:text-[2.9rem]">{item.value}</dd>
              <dt className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-foreground-600">
                <span className="mt-[7px] size-1 flex-none rounded-full bg-accent-500" aria-hidden />
                {item.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}