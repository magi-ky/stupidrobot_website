import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo-horizontal.png";
import { socials } from "../data/site";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/updates", label: "Updates" },
  { to: "/install", label: "How to install" },
  { to: "/about", label: "About" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const navClass = ({ isActive }) => (isActive ? "nav__link nav__link--active" : "nav__link");

  return (
    <header className={open ? "header header--open" : "header"}>
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={close}>
          <img src={logo} alt="StupidRobot — home" width="200" height="65" />
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <div className="header__right" id="site-menu">
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={navClass} onClick={close}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="socials">
            {socials
              .filter((s) => s.url)
              .map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  title={name}
                  target="_blank"
                  rel="noreferrer"
                  className="socials__link"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
