import type { ReactNode } from "react";

type Props = {
  index?: string;
  label: string;
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  className?: string;
};

export default function SectionHeading({ label, title, subtitle, aside, className }: Props) {
  return (
    <div className={`section-heading reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className || ""}`}>
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 text-[12.5px] font-medium tracking-[0.02em] text-foreground-500">
          <span className="h-px w-9 bg-accent-500" aria-hidden />
          {label}
        </p>
        <h2 className="mt-5 font-heading text-[2.2rem] leading-[1.02] tracking-[-0.02em] text-foreground-950 md:text-[3.3rem]">{title}</h2>
        {subtitle ? <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-foreground-600">{subtitle}</p> : null}
      </div>
      {aside ? <div className="flex-none">{aside}</div> : null}
    </div>
  );
}