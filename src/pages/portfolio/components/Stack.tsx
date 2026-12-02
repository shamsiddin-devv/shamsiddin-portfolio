import { useLang } from "../lang";
import SectionHeading from "./SectionHeading";

export default function Stack() {
  const { t } = useLang();

  return (
    <section id="stack" className="relative scroll-mt-24 overflow-hidden border-t border-background-200 bg-background-100/50 py-16 md:py-24">
      <div className="relative mx-auto w-full max-w-content px-4 md:px-6">
        <SectionHeading label={t.stack.label} title={t.stack.title} subtitle={t.stack.subtitle} />

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.stack.groups.map((group, index) => (
            <div
              key={group.title}
              className="stack-card reveal flex flex-col rounded-[1.35rem] border border-background-200 bg-background-50 p-5 transition-colors duration-500 hover:border-primary-200"
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-heading text-[1.35rem] leading-none tracking-tight text-foreground-950">{group.title}</h3>
                <span className="text-[11px] font-semibold text-foreground-400">{String(group.items.length).padStart(2, "0")}</span>
              </div>
              <span className="mt-3.5 h-px w-full bg-background-200" aria-hidden />
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-secondary-100 px-2.5 py-1 text-[12px] font-medium text-foreground-700 transition-colors duration-300 hover:bg-primary-50 hover:text-primary-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
