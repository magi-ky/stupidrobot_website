import { Link } from "react-router-dom";
import Rich from "./Rich";
import { findProject, formatDate } from "../data/site";

function UpdateCard({ update, showProject = true }) {
  const project = findProject(update.project);

  return (
    <article className="card update">
      {showProject && project && (
        <Link to={`/projects/${project.slug}`} className="update__art" tabIndex={-1} aria-hidden="true">
          <img src={project.boxart} alt="" loading="lazy" />
        </Link>
      )}
      <div className="update__body">
        <p className="update__meta">
          <time dateTime={update.date}>{formatDate(update.date)}</time>
          {update.note && <span className="update__tag">{update.note}</span>}
        </p>
        {showProject && project && (
          <h3 className="update__title">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
        )}
        <ul className="update__list">
          {update.whatsNew.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
        {update.next && (
          <p className="update__next">
            <strong>Next up:</strong> <Rich text={update.next} />
          </p>
        )}
      </div>
    </article>
  );
}

export default UpdateCard;
