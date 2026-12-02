import type { Project, ProjectId } from "../types";

const icons: Record<ProjectId, string> = {
  leximind: "ri-translate-2",
  dealalert: "ri-line-chart-line",
  workuz: "ri-briefcase-4-line",
  meduzaai: "ri-heart-pulse-line",
};

/** A project identity graphic, not a screenshot of the live application. */
export default function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-visual project-visual--${project.id}`} aria-hidden="true">
      <div className="project-path"><i className="ri-folder-code-line" /> projects/{project.id}<span>{project.index}</span></div>
      <div className="project-identity">
        <span className="project-icon"><i className={icons[project.id]} /></span>
        <strong>{project.name}<span>_</span></strong>
      </div>
      <div className="project-visual-stack">{project.stack.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}</div>
    </div>
  );
}
