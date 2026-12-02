import { useLang } from "../lang";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="scroll-mt-24 border-t border-background-200 py-16 md:py-24">
      <div className="mx-auto w-full max-w-content px-4 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
          <aside className="about-toolbox portfolio-dark-panel reveal" aria-label={t.stack.title}>
            <div className="editor-bar"><i className="ri-terminal-box-line" aria-hidden /><span>~/shamsiddin/stack</span></div>
            <div className="toolbox-groups">
              {t.stack.groups.map((group) => (
                <div key={group.title}>
                  <p><i className="ri-folder-3-line" aria-hidden />{group.title}</p>
                  <span>{group.items.slice(0, 3).join(" · ")}</span>
                </div>
              ))}
            </div>
            <p className="toolbox-caption"><span aria-hidden>↳</span> {t.about.badge}</p>
          </aside>

          <div>
            <SectionHeading label={t.about.label} title={t.about.title} />
            <div className="mt-7 flex flex-col gap-4">
              {t.about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={`reveal max-w-2xl leading-[1.8] text-foreground-600 ${
                    index === 0 ? "text-[16px] md:text-[17px] text-foreground-700" : "text-[14.5px]"
                  }`}
                  style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="reveal mt-10 grid gap-x-10 gap-y-1 sm:grid-cols-2">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 border-t border-background-200 py-3">
                  <dt className="text-[12px] font-medium text-foreground-500">{fact.label}</dt>
                  <dd className="text-right text-[13.5px] font-medium text-foreground-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
