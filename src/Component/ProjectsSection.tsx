import type { Project } from "./data";
import ProjectCard from "./ProjectCard";

type ProjectsSectionProps = {
  projects: Project[];
};

function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projetos"
      className="section projetos"
      aria-labelledby="titulo-projetos"
    >
      <div className="container">
        <h2 id="titulo-projetos">Meus Projetos</h2>
        <div id="projects-list" className="projects-grid" aria-live="polite">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
