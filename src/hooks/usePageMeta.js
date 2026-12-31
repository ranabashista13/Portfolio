import { useEffect } from "react";

export const SITE_URL = "https://bashistarana.dev";

export const HOME_META = {
  title: "Bashista Rana | Bachelor of Information Technology student",
  description:
    "Bashista Rana is a Bachelor of Information Technology student at Texas College of Management & IT in Kathmandu. See projects and creative experience.",
  path: "/",
  robots: "index, follow",
};

function setMetaContent(selector, value) {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute("content", value);
}

/**
 * Keeps the document head in step with client side route changes. The home
 * page values are already present in index.html; the legal pages and the 404
 * call this hook so every route has an accurate title, description and
 * canonical URL, and the 404 is marked noindex.
 *
 * Pass `path: null` for pages that must not declare a canonical URL, such as
 * the 404. The canonical tag is recreated by the next routed page.
 */
export default function usePageMeta({ title, description, path = "/", robots = "index, follow" }) {
  useEffect(() => {
    const hasCanonical = typeof path === "string";
    const url = hasCanonical ? `${SITE_URL}${path === "/" ? "/" : path}` : null;

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[name="robots"]', robots);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (hasCanonical) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", url);
    } else if (canonical) {
      canonical.remove();
    }

    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', url ?? `${SITE_URL}/`);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
  }, [title, description, path, robots]);
}
