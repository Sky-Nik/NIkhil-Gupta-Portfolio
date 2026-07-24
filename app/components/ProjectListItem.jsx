export default function ProjectListItem({ project, index }) {
  const thumbClass = `${project.visual}-art`;
  return (
    <a className="project-row" href={`/projects/${project.id}`}>
      <div className={`project-thumb ${thumbClass}`} aria-hidden="true">
        {project.diagram ? (
          <img className="thumb-image" src={project.diagram} alt="" />
        ) : null}
        <span className="thumb-stat">{project.thumbStat}</span>
      </div>
      <div className="project-copy">
        <div className="project-heading-row">
          <div>
            <span className="project-category">{project.category}</span>
            <p className="project-eyebrow">{project.eyebrow}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="project-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className="project-summary">{project.summary}</p>
        <p className="project-impact">{project.impact}</p>
        <div className="tag-row" aria-label="Project tools">
          {project.tools.map((tool) => (
            <span className="tag" key={tool}>
              {tool}
            </span>
          ))}
        </div>
        <span className="card-cta">
          View case study <span aria-hidden="true">→</span>
        </span>
      </div>
    </a>
  );
}
