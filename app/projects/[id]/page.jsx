import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import ProjectVisual from "../../components/ProjectVisual";
import TableauEmbed from "../../components/TableauEmbed";
import { projects } from "../../projects-data";

const Arrow = () => (
  <span aria-hidden="true" className="arrow">
    ↗
  </span>
);

function ModelComparisonChart({ comparisons }) {
  return (
    <div className="metric-compare-grid">
      {comparisons.map((group) => {
        const max = Math.max(...group.models.map((model) => model.value));
        return (
          <div className="metric-compare" key={group.metric}>
            <h3>
              {group.metric}
              <span>{group.note}</span>
            </h3>
            {group.models.map((model) => (
              <div
                className={`metric-bar-row${model.winner ? " winner" : ""}`}
                key={model.name}
              >
                <span className="metric-bar-label">{model.name}</span>
                <div className="metric-bar-track">
                  <div
                    className="metric-bar-fill"
                    style={{ width: `${(model.value / max) * 100}%` }}
                  />
                </div>
                <span className="metric-bar-value">{model.display}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function FeatureImportanceChart({ features }) {
  const max = Math.max(...features.map((item) => item.importance));
  return (
    <div className="importance-chart">
      {features.map((item) => (
        <div className="importance-row" key={item.feature}>
          <span className="importance-label">{item.feature}</span>
          <div className="importance-track">
            <div
              className="importance-fill"
              style={{ width: `${(item.importance / max) * 100}%` }}
            />
          </div>
          <span className="importance-value">
            {(item.importance * 100).toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  return {
    title: `${project.title} | Nikhil Gupta`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  return (
    <main>
      <SiteHeader />

      <article className="project-detail section-dark">
        <a className="back-link" href="/projects">
          <span aria-hidden="true">←</span> All projects
        </a>

        <div className="project-detail-head">
          <span className="project-category">{project.category}</span>
          <p className="project-eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-summary">{project.summary}</p>
          <p className="project-impact">{project.impact}</p>
        </div>

        <ProjectVisual visual={project.visual} />

        <div className="project-detail-body">
          {project.execSummary ? (
            <div className="brief-item brief-item-full">
              <h2>Executive summary</h2>
              <p>{project.execSummary}</p>
            </div>
          ) : null}

          {project.keyNumbers ? (
            <div className="numbers-grid brief-item-full">
              {project.keyNumbers.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="brief-grid">
            <div className="brief-item">
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </div>
            <div className="brief-item">
              <h2>The outcome</h2>
              <p>{project.outcome}</p>
            </div>
          </div>

          {project.methodology ? (
            <div className="process-grid detail-methodology">
              {project.methodology.map((step, index) => (
                <article key={step.title}>
                  <span className="process-dot" />
                  <h3>
                    {index + 1}. {step.title}
                  </h3>
                  <p>{step.detail}</p>
                </article>
              ))}
            </div>
          ) : null}

          {project.modelComparison ? (
            <div className="brief-item brief-item-full">
              <h2>Model comparison</h2>
              <ModelComparisonChart comparisons={project.modelComparison} />
            </div>
          ) : null}

          {project.featureImportance ? (
            <div className="brief-item brief-item-full">
              <h2>Feature importance</h2>
              <FeatureImportanceChart features={project.featureImportance} />
            </div>
          ) : null}

          {project.tableauEmbed ? (
            <div className="brief-item brief-item-full">
              <h2>Live dashboard</h2>
              <TableauEmbed />
            </div>
          ) : null}

          {project.diagram ? (
            <div className="brief-item brief-item-full">
              <h2>Architecture</h2>
              <div className="detail-diagram">
                <img src={project.diagram} alt={project.diagramCaption || ""} />
              </div>
              {project.diagramCaption ? (
                <p className="diagram-caption">{project.diagramCaption}</p>
              ) : null}
            </div>
          ) : null}

          {project.schemaTables ? (
            <div className="brief-item brief-item-full">
              <h2>Schema at a glance</h2>
              <div className="schema-table-wrap">
                <table className="schema-table">
                  <thead>
                    <tr>
                      <th>Table</th>
                      <th>Rows</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.schemaTables.map((table) => (
                      <tr key={table.name}>
                        <td>
                          <code>{table.name}</code>
                        </td>
                        <td>{table.rows}</td>
                        <td>{table.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          <div className="tag-row" aria-label="Project tools">
            {project.tools.map((tool) => (
              <span className="tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>

          <div className="project-actions">
            {project.github ? (
              <a
                className="button button-light"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow />
              </a>
            ) : null}
            {project.liveDashboard ? (
              <a
                className="button button-light"
                href={project.liveDashboard}
                target="_blank"
                rel="noreferrer"
              >
                Open live dashboard <Arrow />
              </a>
            ) : null}
            {project.report ? (
              <a className="button button-outline" href={project.report} download>
                Download report <span aria-hidden="true">↓</span>
              </a>
            ) : null}
            {project.secondaryReport ? (
              <a className="text-link" href={project.secondaryReport} download>
                {project.secondaryReportLabel || "Download files"} <Arrow />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </main>
  );
}
