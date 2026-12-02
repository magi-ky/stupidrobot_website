import { Link } from "react-router-dom";
import logo from "../assets/logo-horizontal.png";
import { socials } from "../data/site";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src={logo} alt="StupidRobot Translations" width="180" height="58" />
          <p>English fan translations for Japanese-only Nintendo 3DS games.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <Link to="/projects">Projects</Link>
          <Link to="/updates">Updates</Link>
          <Link to="/install">How to install</Link>
          <Link to="/about">About</Link>
          <Link to="/links">Links</Link>
          {socials
            .filter((s) => s.url)
            .map(({ name, url }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name}
              </a>
            ))}
        </nav>
      </div>

      <p className="footer__legal">
        StupidRobot Translations is an unofficial fan project, not affiliated with Nintendo
        or any game's publisher. All games and characters belong to their owners. We never
        share game files: you need your own copy of each game.
        <br />© {new Date().getFullYear()} StupidRobot Translations
      </p>
    </footer>
  );
}

export default Footer;
