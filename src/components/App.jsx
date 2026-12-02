import { useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Home from "../pages/Home";
import Projects from "../pages/Projects";
import Project from "../pages/Project";
import Updates from "../pages/Updates";
import Install from "../pages/Install";
import About from "../pages/About";
import Links from "../pages/Links";
import NotFound from "../pages/NotFound";
import { findProject } from "../data/site";

const SITE = "StupidRobot Translations";

// browser-tab title for each page
const titles = {
  "/": `Home · ${SITE}`,
  "/projects": `Projects · ${SITE}`,
  "/updates": `Updates · ${SITE}`,
  "/install": `How to install · ${SITE}`,
  "/about": `About · ${SITE}`,
  "/links": `Links · ${SITE}`,
};

function titleFor(pathname) {
  if (titles[pathname]) return titles[pathname];
  const match = pathname.match(/^\/projects\/([^/]+)$/);
  const project = match && findProject(match[1]);
  return project ? `${project.title} · ${SITE}` : `Not found · ${SITE}`;
}

function App() {
  const { pathname } = useLocation();

  // start each page at the top
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.title = titleFor(pathname);
  }, [pathname]);

  return (
    <>
      {/* the router uses the # part of the address, so focus <main> by hand */}
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main").focus();
        }}
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/install" element={<Install />} />
          <Route path="/about" element={<About />} />
          <Route path="/links" element={<Links />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
