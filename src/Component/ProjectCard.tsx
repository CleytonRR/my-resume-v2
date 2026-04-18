import type { Project } from "./data";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <img
        className="project-thumb"
        src={project.image}
        alt={`Previa do projeto ${project.name}`}
        loading="lazy"
      />
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-meta">
          <span className="tag">{project.language}</span>
          <a
            className="project-link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            Acessar
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
