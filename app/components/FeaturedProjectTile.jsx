export default function FeaturedProjectTile({ project, active }) {
  return (
    <a
      className={`project-tile ${project.visual}-art${active ? " active" : ""}`}
      href={`/projects/${project.id}`}
    >
      {project.diagram ? (
        <img className="tile-image" src={project.diagram} alt="" />
      ) : null}
      <div className="tile-scrim" aria-hidden="true" />
      <div className="tile-copy">
        <span className="tile-category">{project.category}</span>
        <h3>{project.title}</h3>
      </div>
    </a>
  );
}
