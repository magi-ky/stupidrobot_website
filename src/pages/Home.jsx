import { Link } from "react-router-dom";
import { FiShield, FiType, FiCpu } from "react-icons/fi";
import logo from "../assets/logo-stacked.png";
import srHype from "../assets/emotes/srHype.png";
import srHi from "../assets/emotes/srHi.png";
import ProjectCard from "../components/ProjectCard";
import UpdateCard from "../components/UpdateCard";
import DiscordButton from "../components/DiscordButton";
import { projects, sortedUpdates } from "../data/site";

const promises = [
  {
    Icon: FiShield,
    title: "Your game stays untouched",
    text: "Patches load through Luma3DS game patching, so the installed game is never modified. Remove the folder and it's back to Japanese.",
  },
  {
    Icon: FiType,
    title: "Text that actually fits",
    text: "We fix the fonts so English is properly spaced, wrap lines to the dialogue boxes, and redraw menus and images in English.",
  },
  {
    Icon: FiCpu,
    title: "Tested on real hardware",
    text: "Every patch gets played on a real 3DS before release, not just in an emulator.",
  },
];

function Home() {
  const latest = sortedUpdates().slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="hero__inner">
          <img className="hero__logo" src={logo} alt="" width="560" height="560" />
          <div className="hero__copy">
            <h1 className="hero__title">
              Japanese 3DS games,
              <br />
              <span>now in English.</span>
            </h1>
            <p className="hero__text">
              StupidRobot Translations makes fan translation patches for Nintendo 3DS games
              that never left Japan. Menus, story, images and all.
            </p>
            <div className="hero__buttons">
              <Link to="/projects" className="btn btn--primary">
                See the projects
              </Link>
              <DiscordButton className="btn btn--light" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <img src={srHype} alt="" width="72" height="72" className="section__emote" />
          <h2 className="section-title">What we're translating</h2>
          <p className="section-intro">
            {projects.length} games in the works. Click one for the full progress report.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section section--blue">
        <h2 className="section-title">How our patches work</h2>
        <div className="promises">
          {promises.map(({ Icon, title, text }) => (
            <article key={title} className="card promise">
              <Icon className="promise__icon" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="section__more">
          <Link to="/install" className="btn btn--light">
            How to install a patch
          </Link>
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Latest updates</h2>
        <div className="updates">
          {latest.map((u) => (
            <UpdateCard key={`${u.project}-${u.date}`} update={u} />
          ))}
        </div>
        <p className="section__more">
          <Link to="/updates" className="btn btn--ghost">
            All updates
          </Link>
        </p>
      </section>

      <section className="cta">
        <img src={srHi} alt="" width="96" height="96" />
        <h2 className="cta__title">Come hang out</h2>
        <p className="cta__text">
          Progress posts, early looks and release news land on our Discord first.
          Translators, editors, artists and testers are always welcome.
        </p>
        <DiscordButton />
      </section>
    </>
  );
}

export default Home;
