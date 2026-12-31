import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { navLinks } from "../data/content.js";
import ThemeToggle from "./ThemeToggle.jsx";

const NAV_IDS = navLinks.map((link) => link.id);
const OBSERVED_IDS = ["top", "problem", "work", "experience", "process", "about", "faq", "contact"];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  /* Highlight the nav link of the section currently on screen. */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActive(NAV_IDS.includes(id) ? id : "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* While the mobile menu is open: lock scrolling, trap focus, close on Escape or on desktop widths. */
  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    /* Keep the page behind the menu out of the tab order and the accessibility tree. */
    const main = document.getElementById("main");
    const footer = document.querySelector(".site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const firstLink = panelRef.current?.querySelector("a");
    firstLink?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = [toggleRef.current, ...(panelRef.current?.querySelectorAll("a, button") || [])].filter(Boolean);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 960px)");
    const handleBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [menuOpen]);

  /* Panel links: close the menu first, then scroll once the scroll lock is released. */
  const handlePanelLink = (id) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      if (window.location.pathname === "/") {
        window.history.replaceState(null, "", `#${id}`);
      }
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }, 80);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <a href="#top" className="brand" onClick={closeMenu} aria-label="Bashista Rana, back to top">
          <span className="brand-mark button-sm" aria-hidden="true">
            B
          </span>
          <span className="brand-name title-4">Bashista Rana</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav-link title-4${active === link.id ? " is-active" : ""}`}
                aria-current={active === link.id ? "location" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn-primary button-sm nav-cta">
          Get in touch
          <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
        </a>

        <ThemeToggle />

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-line" aria-hidden="true" />
          <span className="menu-line" aria-hidden="true" />
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-panel${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-panel-inner" aria-label="Mobile">
          <ul className="mobile-links">
            {navLinks.map((link, index) => (
              <li key={link.id} className="stagger-item" style={{ "--i": index }}>
                <a
                  href={`#${link.id}`}
                  className={`mobile-link${active === link.id ? " is-active" : ""}`}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={handlePanelLink(link.id)}
                >
                  <span className="caption-4 mono subtle" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="heading-4">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-panel-foot">
            <a
              href="#contact"
              className="btn btn-primary button-md mobile-cta stagger-item"
              style={{ "--i": navLinks.length }}
              onClick={handlePanelLink("contact")}
            >
              Get in touch
              <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
            </a>
            <div className="stagger-item mobile-panel-meta" style={{ "--i": navLinks.length + 1 }}>
              <p className="caption-1 subtle">Open to IT internships and junior roles</p>
              <a href="mailto:bashistarana2013@gmail.com" className="title-3">
                bashistarana2013@gmail.com
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
