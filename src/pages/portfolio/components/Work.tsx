import { useLang } from "../lang";
import { PERSONAL } from "../personal";
import type { Project } from "../types";
import ProjectVisual from "./ProjectVisual";
import SectionHeading from "./SectionHeading";

function StackList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label={label}>
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-background-200 bg-background-100/70 px-2.5 py-1 text-[11.5px] font-medium text-foreground-600"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function LiveLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/live inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-foreground-950 px-4 py-2.5 text-[13px] font-medium text-background-50 transition-colors duration-300 hover:bg-primary-600"
    >
      {label}
      <span className="grid size-3.5 place-items-center transition-transform duration-300 group-hover/live:translate-x-0.5" aria-hidden>
        <i className="ri-arrow-right-line text-[15px]" />
      </span>
    </a>
  );
}

function FeaturedCard({
  project,
  label,
  stackLabel,
  liveLabel,
  viewLabel,
}: {
  project: Project;
  label: string;
  stackLabel: string;
  liveLabel: string;
  viewLabel: string;
}) {
  return (
    <article className="project-card project-featured group grid overflow-hidden rounded-[1.75rem] border border-background-200 bg-background-50 transition-colors duration-500 hover:border-primary-300 lg:grid-cols-[1.05fr_.95fr]">
      <div className="project-cover"><ProjectVisual project={project} /><span className="project-feature-label">{label}</span></div>

      <div className="flex flex-col p-6 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-foreground-400">{project.index}</span>
            <h3 className="mt-2 font-heading text-[2rem] leading-none tracking-[-0.02em] text-foreground-950 md:text-[2.5rem]">{project.name}</h3>
          </div>
          <span className="mt-1 grid size-10 flex-none place-items-center rounded-full border border-background-300 text-foreground-500 transition-all duration-500 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
            <i className="ri-arrow-right-up-line text-lg" aria-hidden />
          </span>
        </div>

        <p className="mt-4 text-[14.5px] font-medium leading-snug text-primary-700">{project.tagline}</p>
        <p className="mt-3 flex-1 text-[14px] leading-[1.75] text-foreground-600">{project.description}</p>

        <StackList items={project.stack} label={stackLabel} />

        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-background-200 pt-5">
          {project.url ? <LiveLink url={project.url} label={liveLabel} /> : null}
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-background-300 px-4 py-2.5 text-[13px] font-medium text-foreground-700 transition-colors duration-300 hover:border-foreground-950/40 hover:text-foreground-950"
          >
            <i className="ri-github-line text-[15px]" aria-hidden />
            {viewLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({
  project,
  stackLabel,
  liveLabel,
  viewLabel,
}: {
  project: Project;
  stackLabel: string;
  liveLabel: string;
  viewLabel: string;
}) {
  return (
    <article className="project-card lift group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-background-200 bg-background-50 hover:border-primary-300">
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-[1.6rem] leading-none tracking-[-0.02em] text-foreground-950">{project.name}</h3>
          <span className="mt-0.5 grid size-8 flex-none place-items-center rounded-full border border-background-300 text-foreground-500 transition-all duration-500 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
            <i className="ri-arrow-right-up-line text-sm" aria-hidden />
          </span>
        </div>
        <p className="mt-2.5 text-[13px] font-medium leading-snug text-primary-700">{project.tagline}</p>
        <p className="mt-2.5 flex-1 text-[13px] leading-[1.7] text-foreground-600">{project.description}</p>

        <StackList items={project.stack.slice(0, 3)} label={stackLabel} />

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-background-200 pt-4">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-foreground-900 transition-colors hover:text-primary-700"
            >
              {liveLabel}
              <i className="ri-arrow-right-up-line text-sm" aria-hidden />
            </a>
          ) : (
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-foreground-900 transition-colors hover:text-primary-700"
            >
              {viewLabel}
              <i className="ri-github-line text-sm" aria-hidden />
            </a>
          )}
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={viewLabel}
            className="grid size-8 flex-none place-items-center rounded-full border border-background-300 text-foreground-500 transition-colors hover:border-primary-400 hover:text-primary-700"
          >
            <i className="ri-github-line text-sm" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const { t } = useLang();
  const [featured, ...rest] = t.work.items;

  return (
    <section id="work" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto w-full max-w-content px-4 md:px-6">
        <SectionHeading
          label={t.work.label}
          title={t.work.title}
          subtitle={t.work.subtitle}
          aside={
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-background-300 bg-background-50 px-4 py-2 text-[12.5px] font-medium text-foreground-700 transition-colors duration-300 hover:border-primary-400 hover:text-primary-700"
            >
              <i className="ri-github-line text-[15px]" aria-hidden />
              {PERSONAL.githubHandle}
              <i className="ri-arrow-right-up-line text-xs" aria-hidden />
            </a>
          }
        />

        <div className="reveal mt-11">
          <FeaturedCard project={featured} label={t.work.featuredLabel} stackLabel={t.work.stackLabel} liveLabel={t.work.liveLabel} viewLabel={t.work.viewLabel} />
        </div>

        <div className="mt-10 flex items-center gap-3">
          <span className="text-[12px] font-medium text-foreground-500">{t.work.allLabel}</span>
          <span className="h-px flex-1 bg-background-200" aria-hidden />
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
          {rest.map((project, index) => (
            <div key={project.id} className="reveal" style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}>
              <ProjectCard project={project} stackLabel={t.work.stackLabel} liveLabel={t.work.liveLabel} viewLabel={t.work.viewLabel} />
            </div>
          ))}
        </div>

        <div className="reveal mt-9 flex flex-col gap-4 border-t border-background-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[13.5px] leading-relaxed text-foreground-600">{t.work.moreNote}</p>
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-foreground-950/20 px-5 py-3 text-[13px] font-medium text-foreground-900 transition-colors duration-300 hover:border-foreground-950/40 hover:bg-background-100"
          >
            {t.work.githubCta}
            <span className="grid size-4 place-items-center transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
              <i className="ri-arrow-right-line text-base" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}