import { Link } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";
import Footer from "./Footer.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

/**
 * Shared layout for the legal pages and the 404. It keeps the floating pill
 * look with a simple header and always gives visitors a way back home.
 */
export default function PageShell({ eyebrow, title, intro, children }) {
  return (
    <div className="page-shell">
      <a href="#page-main" className="skip-link button-sm">
        Skip to content
      </a>

      <header className="page-header">
        <div className="container page-header-inner">
          <Link to="/" className="brand" aria-label="Bashista Rana, back to home">
            <span className="brand-mark button-sm" aria-hidden="true">
              B
            </span>
            <span className="brand-name title-4">Bashista Rana</span>
          </Link>
          <div className="page-header-actions">
            <ThemeToggle />
            <Link to="/" className="btn btn-ghost button-sm">
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>
      </header>

      <main id="page-main" tabIndex={-1} className="page-main">
        <div className="container page-container">
          <article className="page-article">
            <p className="eyebrow caption-3">{eyebrow}</p>
            <h1 className="heading-2 page-title">{title}</h1>
            {intro ? <p className="body-2 page-intro">{intro}</p> : null}
            <div className="page-content">{children}</div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
