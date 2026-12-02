import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import srTL from "../assets/emotes/srTL.png";
import { projects } from "../data/site";

function Projects() {
  return (
    <>
      <PageHeader
        label="Projects"
        title="Everything we're working on"
        intro="Every game here was only released in Japan. Each patch covers menus, story and in-game images."
        emote={srTL}
      />
      <section className="section section--tight">
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;
