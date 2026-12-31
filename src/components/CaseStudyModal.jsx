import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, Quotes, X } from "@phosphor-icons/react";
import WorkShot from "./WorkShot.jsx";

/**
 * Case study dialog: focus trap, Escape and backdrop close, body scroll lock
 * and focus returned to the card button that opened it.
 */
export default function CaseStudyModal({ study, onClose, onGetInTouch }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const skipRestoreRef = useRef(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    openerRef.current = document.activeElement;
    const frame = requestAnimationFrame(() => setEntered(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    /* The dialog is portaled to <body>, so the app root can go inert behind it. */
    const root = document.getElementById("root");
    root?.setAttribute("inert", "");
    closeRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        panelRef.current?.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') || []
      );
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

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      root?.removeAttribute("inert");
      if (!skipRestoreRef.current && openerRef.current instanceof HTMLElement) {
        openerRef.current.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const handleGetInTouch = () => {
    skipRestoreRef.current = true;
    onGetInTouch();
  };

  return createPortal(
    <div className={`modal${entered ? " is-open" : ""}`}>
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close case study">
          <X size={20} weight="bold" aria-hidden="true" />
        </button>

        <div className="modal-shot">
          <WorkShot variant={study.id} />
        </div>

        <div className="modal-body">
          <p className="caption-4 subtle">
            {study.context} · {study.kind} · {study.year}
          </p>
          <h2 id="case-study-title" className="heading-4 modal-title">
            {study.metric}
          </h2>
          <p className="body-3 modal-overview">{study.overview}</p>

          <dl className="modal-facts">
            <div>
              <dt className="caption-5 subtle">Role</dt>
              <dd className="caption-1">{study.role}</dd>
            </div>
            <div>
              <dt className="caption-5 subtle">Timeline</dt>
              <dd className="caption-1">{study.timeline}</dd>
            </div>
            <div>
              <dt className="caption-5 subtle">Year</dt>
              <dd className="caption-1">{study.year}</dd>
            </div>
            <div>
              <dt className="caption-5 subtle">Stack</dt>
              <dd className="caption-1">{study.stack}</dd>
            </div>
          </dl>

          <section className="modal-section" aria-label="The challenge">
            <h3 className="heading-6">The challenge</h3>
            <p className="body-3 subtle">{study.challenge}</p>
          </section>

          <section className="modal-section" aria-label="What I did">
            <h3 className="heading-6">What I did</h3>
            <ul className="modal-list">
              {study.actions.map((action) => (
                <li key={action}>
                  <span className="modal-check" aria-hidden="true">
                    <Check size={14} weight="bold" />
                  </span>
                  <span className="body-3 subtle">{action}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="modal-section" aria-label="The result">
            <h3 className="heading-6">The result</h3>
            <div className="modal-result">
              <p className="body-2">{study.result}</p>
            </div>
          </section>

          <figure className="modal-quote">
            <Quotes size={24} weight="fill" className="modal-quote-mark" aria-hidden="true" />
            <blockquote className="body-2">{study.quote.text}</blockquote>
            <figcaption className="modal-quote-author">
              <span className="avatar caption-3" aria-hidden="true">
                {study.quote.initials}
              </span>
              <span>
                <span className="title-4 modal-quote-name">{study.quote.name}</span>
                <span className="caption-2 subtle modal-quote-role">{study.quote.role}</span>
              </span>
            </figcaption>
          </figure>

          <div className="modal-cta">
            <button type="button" className="btn btn-primary button-md" onClick={handleGetInTouch}>
              Get in touch
              <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-ghost button-md" onClick={onClose}>
              Back to projects
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
