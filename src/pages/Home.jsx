import { useCallback, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Browser,
  ChatsCircle,
  Check,
  CheckCircle,
  Clock,
  Code,
  Database,
  EnvelopeSimple,
  FilmStrip,
  FolderOpen,
  GitBranch,
  Globe,
  MapPin,
  Palette,
  Robot,
  ShieldCheck,
  XCircle,
} from "@phosphor-icons/react";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";
import HeroMock from "../components/HeroMock.jsx";
import WorkShot from "../components/WorkShot.jsx";
import Portrait from "../components/Portrait.jsx";
import CaseStudyModal from "../components/CaseStudyModal.jsx";
import ContactForm from "../components/ContactForm.jsx";
import EmptyState from "../components/EmptyState.jsx";
import usePageMeta, { HOME_META } from "../hooks/usePageMeta.js";
import {
  caseStudies,
  experience,
  faqs,
  foundations,
  problems,
  riskReversal,
  solutions,
  steps,
  toolkit,
} from "../data/content.js";

const FOUNDATION_ICONS = {
  code: Code,
  browser: Browser,
  database: Database,
  globe: Globe,
  shield: ShieldCheck,
  branch: GitBranch,
};

const EXPERIENCE_ICONS = {
  robot: Robot,
  video: FilmStrip,
  design: Palette,
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function SectionHead({ eyebrow, title, id, children }) {
  return (
    <Reveal className="section-head">
      <p className="eyebrow caption-3">{eyebrow}</p>
      <h2 id={id} className="heading-3 section-title">
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

export default function Home() {
  const [openStudyId, setOpenStudyId] = useState(null);
  const contactHeadingRef = useRef(null);
  const openStudy = caseStudies.find((study) => study.id === openStudyId) || null;

  usePageMeta(HOME_META);

  const closeModal = useCallback(() => setOpenStudyId(null), []);

  const handleGetInTouch = useCallback(() => {
    setOpenStudyId(null);
    window.setTimeout(() => {
      const reduce = prefersReducedMotion();
      document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => contactHeadingRef.current?.focus({ preventScroll: true }), reduce ? 0 : 650);
    }, 80);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link button-sm">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1}>
        {/* ============================== HERO ============================== */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <Reveal className="hero-badge-row">
              <p className="hero-badge caption-4">
                <span className="hero-dot" aria-hidden="true" />
                Bachelor of Information Technology
              </p>
              <p className="caption-2 subtle hero-location">Texas College of Management &amp; IT, Kathmandu.</p>
            </Reveal>

            <Reveal as="h1" id="hero-title" className="heading-1 hero-title" delay={60}>
              IT student building
              <br />
              practical systems.
            </Reveal>

            <Reveal as="p" className="body-2 hero-sub" delay={120}>
              I&apos;m Bashista Rana, a Bachelor of Information Technology student at Texas College of Management &amp; IT
              in Kathmandu. I build web apps, databases and network tools, with hands on experience in robotics,
              video editing and graphic design.
            </Reveal>

            <Reveal className="hero-actions" delay={180}>
              <a href="#contact" className="btn btn-primary button-md">
                Get in touch
                <ArrowRight size={18} weight="bold" className="icon-arrow" aria-hidden="true" />
              </a>
              <span className="caption-2 subtle">Open to IT internships and junior roles. I reply within two working days.</span>
            </Reveal>

            <Reveal className="hero-proof" delay={220}>
              <span className="hero-proof-mark" aria-hidden="true">
                <CheckCircle size={18} weight="fill" />
              </span>
              <span className="caption-1">Four projects with working demos and documented code</span>
            </Reveal>

            <Reveal className="hero-visual" delay={260}>
              <HeroMock />
            </Reveal>
          </div>

          <Reveal className="container foundation-strip" delay={80}>
            <p className="caption-3 subtle foundation-strip-title">What my degree covers so far</p>
            <ul className="foundation-list">
              {foundations.map(({ name, icon }) => {
                const Icon = FOUNDATION_ICONS[icon];
                return (
                  <li key={name} className="foundation-item">
                    <Icon size={20} aria-hidden="true" />
                    <span className="title-3">{name}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>

        {/* ============================ PROBLEM ============================= */}
        <section className="section" id="problem" aria-labelledby="problem-title">
          <div className="container">
            <SectionHead
              eyebrow="The problem"
              id="problem-title"
              title="Most student portfolios show coursework. Few show work someone actually uses."
            />

            <div className="problem-grid">
              <Reveal>
                <article className="problem-card">
                  <div className="problem-card-head">
                    <span className="card-icon" aria-hidden="true">
                      <XCircle size={24} />
                    </span>
                    <h3 className="heading-5">The usual student portfolio</h3>
                  </div>
                  <ul className="problem-list">
                    {problems.map((item) => (
                      <li key={item}>
                        <span className="list-mark is-off" aria-hidden="true">
                          <XCircle size={20} />
                        </span>
                        <span className="body-3 subtle">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={80}>
                <article className="problem-card is-solution">
                  <div className="problem-card-head">
                    <span className="card-icon" aria-hidden="true">
                      <CheckCircle size={24} weight="fill" />
                    </span>
                    <h3 className="heading-5">How I work instead</h3>
                  </div>
                  <ul className="problem-list">
                    {solutions.map((item) => (
                      <li key={item}>
                        <span className="list-mark" aria-hidden="true">
                          <CheckCircle size={20} weight="fill" />
                        </span>
                        <span className="body-3">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================== WORK ============================== */}
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container">
            <SectionHead
              eyebrow="Projects"
              id="work-title"
              title="Four projects, each built for a real user."
            >
              <p className="body-2 subtle section-sub">
                Every project here has a working demo, a repository and a short write up. Open a case study to see the
                problem, what I built and what changed.
              </p>
            </SectionHead>

            {caseStudies.length > 0 ? (
              <div className="work-grid">
                {caseStudies.map((study, index) => (
                  <Reveal key={study.id} delay={(index % 2) * 80}>
                    <article className="work-card">
                      <div className="work-shot">
                        <WorkShot variant={study.id} />
                      </div>
                      <div className="work-body">
                        <p className="caption-4 work-meta">
                          <span>{study.context}</span>
                          <span aria-hidden="true">·</span>
                          <span className="subtle">
                            {study.kind}, {study.year}
                          </span>
                        </p>
                        <h3 className="heading-6 work-title">{study.metric}</h3>
                        <p className="body-3 subtle work-summary">{study.summary}</p>
                        <ul className="work-tags" aria-label="Skills used">
                          {study.tags.map((tag) => (
                            <li key={tag} className="tag caption-2">
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className="work-link button-sm"
                          onClick={() => setOpenStudyId(study.id)}
                          aria-haspopup="dialog"
                        >
                          Read the case study
                          <ArrowUpRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={FolderOpen}
                eyebrow="Projects"
                title="Project write ups are on the way."
                body="The first case studies are being finished now. In the meantime, send a short note about the role or team and I will reply with relevant examples."
                action={
                  <a href="#contact" className="btn btn-primary button-md">
                    Get in touch
                    <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />
                  </a>
                }
              />
            )}
          </div>
        </section>

        {/* =========================== EXPERIENCE =========================== */}
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <SectionHead
              eyebrow="Experience"
              id="experience-title"
              title="Robotics, video editing and graphic design."
            >
              <p className="body-2 subtle section-sub">
                Beyond coursework, I build robots, cut video and design visuals for student events and personal
                projects.
              </p>
            </SectionHead>

            <div className="experience-grid">
              {experience.map((item, index) => {
                const Icon = EXPERIENCE_ICONS[item.icon];
                return (
                  <Reveal key={item.id} delay={index * 80}>
                    <article className="experience-card">
                      <div className="experience-head">
                        <span className="experience-icon" aria-hidden="true">
                          <Icon size={24} />
                        </span>
                        <p className="caption-4 mono experience-number" aria-hidden="true">
                          {item.number}
                        </p>
                      </div>

                      <div className="experience-title-wrap">
                        <h3 className="heading-5 experience-title">{item.title}</h3>
                        <p className="caption-1 experience-place">{item.place}</p>
                      </div>

                      <p className="body-3 subtle">{item.summary}</p>

                      <ul className="experience-list">
                        {item.highlights.map((point) => (
                          <li key={point}>
                            <span className="list-mark" aria-hidden="true">
                              <Check size={16} weight="bold" />
                            </span>
                            <span className="body-6 subtle">{point}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="experience-tools" aria-label={`Tools for ${item.title.toLowerCase()}`}>
                        {item.tools.map((tool) => (
                          <li key={tool} className="tag caption-2">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================= PROCESS ============================ */}
        <section className="section" id="process" aria-labelledby="process-title">
          <div className="container">
            <SectionHead
              eyebrow="How I work"
              id="process-title"
              title="Three steps from a messy brief to a clean handover."
            />

            <ol className="steps-grid">
              {steps.map((step, index) => (
                <li key={step.number}>
                  <Reveal delay={index * 80} className="steps-item">
                    <article className="step-card">
                      <p className="heading-4 mono step-number" aria-hidden="true">
                        {step.number}
                      </p>
                      <h3 className="heading-5 step-title">{step.title}</h3>
                      <p className="body-3 subtle step-body">{step.body}</p>
                      <p className="caption-1 step-meta">
                        <Clock size={16} aria-hidden="true" />
                        {step.meta}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================== ABOUT ============================= */}
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="container">
            <div className="about-grid">
              <Reveal className="about-visual">
                <div className="about-portrait">
                  <Portrait />
                </div>
                <div className="about-caption">
                  <p className="title-3">Bashista Rana</p>
                  <p className="caption-2 subtle">Kathmandu, Nepal · IT student</p>
                </div>
              </Reveal>

              <Reveal className="about-copy" delay={80}>
                <p className="eyebrow caption-3">About</p>
                <h2 id="about-title" className="heading-3 section-title">
                  A student who would rather show you the work.
                </h2>
                <p className="body-3 subtle about-text">
                  I am a Bachelor of Information Technology student at Texas College of Management &amp; IT in Kathmandu,
                  with a focus on web systems, databases and networks. I learn fastest when real people depend on what I
                  make, so I build projects, help with robotics, edit video and design graphics for student events.
                </p>

                <div className="about-stats">
                  <div className="about-stat">
                    <p className="heading-4 mono">4</p>
                    <p className="caption-2 subtle">Projects built and documented</p>
                  </div>
                  <div className="about-stat">
                    <p className="heading-4 mono">3</p>
                    <p className="caption-2 subtle">Creative areas: robotics, video and design</p>
                  </div>
                </div>

                <div className="toolkit">
                  <p className="caption-3 subtle">Tools I use in class and projects</p>
                  <ul className="toolkit-list">
                    {toolkit.map((tool) => (
                      <li key={tool} className="tag caption-2">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =============================== FAQ ============================== */}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <SectionHead
              eyebrow="FAQ"
              id="faq-title"
              title="Questions hiring managers usually ask."
            />

            {faqs.length > 0 ? (
              <div className="faq-grid">
                {faqs.map((faq, index) => (
                  <Reveal key={faq.q} delay={(index % 2) * 80}>
                    <article className="faq-card">
                      <h3 className="title-1 faq-q">{faq.q}</h3>
                      <p className="body-3 subtle">{faq.a}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={ChatsCircle}
                eyebrow="FAQ"
                title="No questions have been published yet."
                body="Ask anything about my studies, availability or how I work. A real answer usually goes up here within a day."
                action={
                  <a href="mailto:bashistarana2013@gmail.com" className="btn btn-ghost button-md">
                    Email a question
                  </a>
                }
              />
            )}
          </div>
        </section>

        {/* ============================ FINAL CTA =========================== */}
        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <Reveal className="contact-card">
              <aside className="contact-copy" aria-label="Contact details and response times">
                <p className="eyebrow caption-3">Get in touch</p>
                <h2 id="contact-title" ref={contactHeadingRef} tabIndex={-1} className="heading-3 contact-title">
                  Tell me about your team.
                </h2>
                <p className="body-2 contact-lede">
                  Send a few lines about the role, the team or the project you need help with. I reply within two
                  working days with my availability and code samples if they are useful.
                </p>

                <ul className="risk-list">
                  {riskReversal.map((item) => (
                    <li key={item}>
                      <span className="risk-check" aria-hidden="true">
                        <Check size={16} weight="bold" />
                      </span>
                      <span className="body-5">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="contact-details">
                  <li>
                    <span className="contact-icon" aria-hidden="true">
                      <EnvelopeSimple size={20} />
                    </span>
                    <div>
                      <p className="caption-5 subtle">Email</p>
                      <a href="mailto:bashistarana2013@gmail.com" className="title-3 contact-link">
                        bashistarana2013@gmail.com
                      </a>
                    </div>
                  </li>
                  <li>
                    <span className="contact-icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="caption-5 subtle">Location</p>
                      <p className="body-5">Kathmandu, Nepal</p>
                    </div>
                  </li>
                </ul>
              </aside>

              <ContactForm />
            </Reveal>
          </div>
        </section>

      </main>

      <Footer />

      {openStudy ? <CaseStudyModal study={openStudy} onClose={closeModal} onGetInTouch={handleGetInTouch} /> : null}
    </>
  );
}
