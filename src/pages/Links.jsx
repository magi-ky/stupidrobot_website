import { Link } from "react-router-dom";
import { FiGrid, FiBookOpen, FiRss } from "react-icons/fi";
import logo from "../assets/logo-stacked.png";
import { socials } from "../data/site";

// Bio-link hub: one page to put in profiles and forum signatures.
function Links() {
  const live = socials.filter((s) => s.url);

  return (
    <section className="links">
      <img className="links__logo" src={logo} alt="StupidRobot Translations" width="220" height="220" />
      <p className="links__intro">English fan translations for Japanese 3DS games.</p>

      <div className="links__list">
        {live.map(({ name, handle, url, Icon }) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" className="links__item">
            <Icon aria-hidden="true" />
            <span>
              {name}
              <small>{handle}</small>
            </span>
          </a>
        ))}
        <Link to="/projects" className="links__item">
          <FiGrid aria-hidden="true" />
          <span>Projects<small>Progress on every game</small></span>
        </Link>
        <Link to="/updates" className="links__item">
          <FiRss aria-hidden="true" />
          <span>Updates<small>Latest progress reports</small></span>
        </Link>
        <Link to="/install" className="links__item">
          <FiBookOpen aria-hidden="true" />
          <span>How to install<small>Patch your game in five minutes</small></span>
        </Link>
      </div>
    </section>
  );
}

export default Links;
