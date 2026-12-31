import { Link, useLocation } from "react-router-dom";
import {
  ArrowUp,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  TiktokLogo,
} from "@phosphor-icons/react";
import SectionLink from "./SectionLink.jsx";
import { socialLinks } from "../data/content.js";

const SOCIAL_ICONS = {
  linkedin: LinkedinLogo,
  tiktok: TiktokLogo,
  instagram: InstagramLogo,
  facebook: FacebookLogo,
  email: EnvelopeSimple,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const legalLinkClass = (path) => `title-4 footer-link${pathname === path ? " is-current" : ""}`;
  const currentPage = (path) => (pathname === path ? "page" : undefined);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <SectionLink id="top" className="brand" aria-label="Bashista Rana, back to top">
              <span className="brand-mark button-sm" aria-hidden="true">
                B
              </span>
              <span className="brand-name title-4">Bashista Rana</span>
            </SectionLink>
            <p className="body-6 subtle footer-line">
              Bachelor of Information Technology student at Texas College of Management &amp; IT in Kathmandu. Open to
              IT internships and junior roles.
            </p>

            <ul className="social-list" aria-label="Social links">
              {socialLinks.map((link) => {
                const Icon = SOCIAL_ICONS[link.icon];
                const external = link.href.startsWith("https://");
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="social-link"
                      aria-label={
                        external
                          ? `Bashista Rana on ${link.label} (opens in a new tab)`
                          : `Email Bashista Rana at ${link.href.replace("mailto:", "")}`
                      }
                      title={external ? link.label : "Email"}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <Icon size={18} weight="bold" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <div className="footer-col">
              <p className="caption-3 subtle">Explore</p>
              <SectionLink id="work" className="title-4 footer-link">
                Projects
              </SectionLink>
              <SectionLink id="experience" className="title-4 footer-link">
                Experience
              </SectionLink>
              <SectionLink id="process" className="title-4 footer-link">
                Process
              </SectionLink>
              <SectionLink id="about" className="title-4 footer-link">
                About
              </SectionLink>
              <SectionLink id="faq" className="title-4 footer-link">
                FAQ
              </SectionLink>
            </div>
            <div className="footer-col">
              <p className="caption-3 subtle">More</p>
              <SectionLink id="contact" className="title-4 footer-link">
                Get in touch
              </SectionLink>
              <Link
                to="/privacy"
                className={legalLinkClass("/privacy")}
                aria-current={currentPage("/privacy")}
              >
                Privacy policy
              </Link>
              <Link to="/terms" className={legalLinkClass("/terms")} aria-current={currentPage("/terms")}>
                Terms of service
              </Link>
            </div>
            <a href="mailto:bashistarana2013@gmail.com" className="title-4 footer-link footer-email">
              bashistarana2013@gmail.com
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="caption-2 subtle">© {year} Bashista Rana. All rights reserved.</p>

          <SectionLink id="top" className="footer-top-link caption-1">
            Back to top
            <ArrowUp size={16} weight="bold" aria-hidden="true" />
          </SectionLink>
        </div>
      </div>
    </footer>
  );
}
