import { Link } from "react-router-dom";
import "./caseStudy.css";

export function NotFoundSheet() {
  return (
    <main className="cs-root cs-notfound">
      <div className="cs-grain" aria-hidden="true" />
      <div className="cs-notfound-inner">
        <p className="cs-hand cs-notfound-kicker">404 · page missing from the margins</p>
        <h1 className="cs-display cs-notfound-title">Case study not found.</h1>
        <p className="cs-body cs-notfound-copy">
          The work you are looking for either moved or has not been published yet.
        </p>
        <Link to="/" className="cs-back-btn">
          ← back to all work
        </Link>
      </div>
    </main>
  );
}
