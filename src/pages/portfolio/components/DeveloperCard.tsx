import { useLang } from "../lang";
import { PERSONAL } from "../personal";

export default function DeveloperCard() {
  const { t } = useLang();
  const lines = [
    <><span className="code-keyword">const</span> <span className="code-identifier">developer</span> = {'{'}</>,
    <>{"  "}<span className="code-identifier">name</span>: <span className="code-string">"{PERSONAL.name}"</span>,</>,
    <>{"  "}<span className="code-identifier">focus</span>: <span className="code-string">"Backend & API"</span>,</>,
    <>{"  "}<span className="code-identifier">stack</span>: [</>,
    <>    <span className="code-string">"TypeScript"</span>, <span className="code-string">"Node.js"</span>,</>,
    <>    <span className="code-string">"PostgreSQL"</span></>,
    <>  ],</>,
    <>{"  "}<span className="code-identifier">projects</span>: <span className="code-number">{t.work.items.length}</span>,</>,
    <>{"  "}<span className="code-identifier">openToWork</span>: <span className="code-keyword">true</span></>,
    <>{'};'}</>,
    <> </>,
    <><span className="code-control">export default</span> <span className="code-identifier">developer</span>;</>,
  ];

  return (
    <div className="developer-card portfolio-dark-panel enter-fade" style={{ ["--enter-delay" as string]: "180ms" }}>
      <div className="editor-bar">
        <span className="editor-dots" aria-hidden><i /><i /><i /></span>
        <span>developer.ts</span>
        <span className="editor-language">TS</span>
      </div>
      <div className="editor-code">
        {lines.map((line, index) => (
          <div className="code-line" key={index}>
            <span className="line-number" aria-hidden>{index + 1}</span>
            <code>{line}</code>
          </div>
        ))}
      </div>
      <div className="editor-bottom"><span><i className="ri-git-branch-line" aria-hidden /> main</span><span>TypeScript · UTF-8</span></div>
      <a className="editor-github" href={PERSONAL.github} target="_blank" rel="noopener noreferrer">
        <i className="ri-github-line" aria-hidden />
        <span>{PERSONAL.githubHandle}</span>
        <i className="ri-arrow-right-up-line" aria-hidden />
      </a>
    </div>
  );
}
