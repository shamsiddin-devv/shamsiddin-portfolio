import { useLang } from "../lang";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const { t } = useLang();

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-content px-4 md:px-6">
        <SectionHeading label={t.process.label} title={t.process.title} />

        <ol className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {t.process.items.map((step, index) => (
            <li
              key={step.title}
              className="reveal group relative border-t border-background-300 pt-6"
              style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
            >
              <span className="absolute -top-px left-0 h-px w-12 origin-left bg-accent-500 transition-transform duration-500 group-hover:scale-x-[1.7]" aria-hidden />
              <span className="font-heading text-[2.6rem] leading-none tracking-tight text-foreground-300 transition-colors duration-500 group-hover:text-primary-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-[1.4rem] leading-tight tracking-tight text-foreground-950">{step.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.75] text-foreground-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}