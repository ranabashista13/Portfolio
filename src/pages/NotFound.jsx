import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import PageShell from "../components/PageShell.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta({
    title: "Page not found | Bashista Rana",
    description:
      "The page you requested is not part of the Bashista Rana portfolio. Head back home or explore the projects instead.",
    path: null,
    robots: "noindex, follow",
  });

  return (
    <PageShell
      eyebrow="Error 404"
      title="This page has moved on."
      intro="The address you followed is not part of this portfolio. Head back home, or take a look at the projects instead."
    >
      <div className="notfound-actions">
        <Link to="/" className="btn btn-primary button-md">
          Back to home
          <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
        </Link>
        <Link to="/#work" className="btn btn-ghost button-md">
          See projects
        </Link>
      </div>
    </PageShell>
  );
}
