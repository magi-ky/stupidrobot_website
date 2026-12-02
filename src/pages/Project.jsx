import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiDownload, FiExternalLink } from "react-icons/fi";
import Rich from "../components/Rich";
import StatusPill from "../components/StatusPill";
import ProgressBar from "../components/ProgressBar";
import UpdateCard from "../components/UpdateCard";
import DiscordButton from "../components/DiscordButton";
import NotFound from "./NotFound";
import { findProject, sortedUpdates } from "../data/site";

function Project() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;

  const updates = sortedUpdates().filter((u) => u.project === project.slug);

  return (
    <>
      <section className="project-hero">
        <div className="project-hero__inner">
          <Link to="/projects" className="back-link">
            <FiArrowLeft aria-hidden="true" /> All projects
          </Link>
          <div className="project-hero__grid">
            <img className="project-hero__art" src={project.boxart} alt={`${project.title} box art`} />
            <div>
              <StatusPill status={project.status} />
              <h1 className="project-hero__title">{project.title}</h1>
              <p className="project-hero__jp" lang="ja">{project.jpTitle}</p>
              <dl className="facts">
                <div>
                  <dt>Released</dt>
                  <dd>{project.released}</dd>
                </div>
                <div>
                  <dt>Developer / Publisher</dt>
                  <dd>{project.developer}</dd>
                </div>
                <div>
                  <dt>Title ID</dt>
                  <dd><code>{project.titleId}</code></dd>
                </div>
                {project.needsUpdate && (
                  <div>
                    <dt>Needs update</dt>
                    <dd>{project.needsUpdate}</dd>
                  </div>
                )}
              </dl>
              <div className="project-hero__buttons">
                {project.download ? (
                  <a href={project.download} className="btn btn--primary">
                    <FiDownload aria-hidden="true" /> Download patch
                  </a>
                ) : (
                  <span className="btn btn--primary btn--disabled" aria-disabled="true">
                    <FiDownload aria-hidden="true" /> Patch not out yet
                  </span>
                )}
                <Link to="/install" className="btn btn--ghost">
                  How to install
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="project-layout">
          <div className="card status-card">
            <h2>Current status</h2>
            <p className="status-card__summary">{project.statusText}</p>
            {project.progress.map((p) => (
              <div key={p.label} className="status-card__row">
                <ProgressBar {...p} />
                {p.note && <p className="status-card__note">{p.note}</p>}
              </div>
            ))}
          </div>

          <div className="prose">
            <h2>About the game</h2>
            <p><Rich text={project.about} /></p>
            <h2>About the patch</h2>
            <p>
              The patch installs through Luma3DS game patching (LayeredFS), so your installed
              game is never modified. <Rich text={project.patchInfo} />
            </p>
            {project.resources?.length > 0 && (
              <>
                <h2>More about the game</h2>
                <ul className="resource-list">
                  {project.resources.map((r) => (
                    <li key={r.url}>
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.label} <FiExternalLink aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {updates.length > 0 && (
        <section className="section section--tight">
          <h2 className="section-title section-title--left">Progress updates</h2>
          <div className="updates">
            {updates.map((u) => (
              <UpdateCard key={u.date + u.project} update={u} showProject={false} />
            ))}
          </div>
        </section>
      )}

      <section className="cta">
        <h2 className="cta__title">Want to know when it's out?</h2>
        <p className="cta__text">Release news goes up on the Discord first.</p>
        <DiscordButton />
      </section>
    </>
  );
}

export default Project;
