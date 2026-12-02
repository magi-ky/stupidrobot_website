import { Link } from "react-router-dom";
import srDead from "../assets/emotes/srDead.png";

function NotFound() {
  return (
    <section className="not-found">
      <img src={srDead} alt="" width="128" height="128" />
      <p className="page-header__label">Error 404</p>
      <h1 className="not-found__title">This page didn't survive translation.</h1>
      <p>The link might be old, or the robot misplaced it.</p>
      <Link to="/" className="btn btn--primary">
        Back to home
      </Link>
    </section>
  );
}

export default NotFound;
