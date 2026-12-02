import { Link } from "react-router-dom";
import StatusPill from "./StatusPill";
import ProgressBar from "./ProgressBar";

function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card project-card">
      <div className="project-card__art">
        <img src={project.boxart} alt="" loading="lazy" />
        <StatusPill status={project.status} />
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__jp" lang="ja">{project.jpTitle}</p>
        <p className="project-card__tagline">{project.tagline}</p>
        <div className="project-card__bars">
          {project.progress.map((p) => (
            <ProgressBar key={p.label} {...p} compact />
          ))}
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
