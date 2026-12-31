import PageShell from "../components/PageShell.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const META = {
  title: "Terms of service | Bashista Rana",
  description:
    "The terms that apply when you browse this portfolio site, read the sample case studies or send a message to Bashista Rana.",
  path: "/terms",
};

export default function Terms() {
  usePageMeta(META);

  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of service"
      intro="The ground rules for using this demo portfolio. The projects, experience notes, numbers, quotes and client names on it are sample content. Last updated: 30 December 2026."
    >
      <section className="legal-section" aria-labelledby="terms-use">
        <h2 id="terms-use" className="heading-6">
          Using this site
        </h2>
        <p className="body-3">
          You may browse this portfolio, read the case studies, and send a message through the contact form. By using
          the site you agree to these terms. If you do not agree, please do not use the site.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-sample">
        <h2 id="terms-sample" className="heading-6">
          Sample content
        </h2>
        <p className="body-3">
          The project clients, quotes, metrics and experience details on this site are sample content created to
          demonstrate the design and build. Nothing here is a verified case study, a real reference, or a promise of a
          particular result. Availability answers in the FAQ are also sample content.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-message">
        <h2 id="terms-message" className="heading-6">
          Sending a message
        </h2>
        <p className="body-3">
          Sending a message through the form does not create a contract, an offer of employment or an interview
          request. You are responsible for making sure the details you send are accurate and that you are allowed to
          share them.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-ip">
        <h2 id="terms-ip" className="heading-6">
          Content and intellectual property
        </h2>
        <p className="body-3">
          The layout, code, icons, illustrations and written copy on this site belong to the site owner. You may not
          copy the site or present it as your own work. Project code would live in the owner&apos;s repositories under
          the licence stated there.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-acceptable">
        <h2 id="terms-acceptable" className="heading-6">
          Acceptable use
        </h2>
        <p className="body-3">
          Please do not misuse the contact form. That includes sending automated submissions, uploading malicious
          content, trying to access parts of the server you were not given, or using the site to break the law.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-liability">
        <h2 id="terms-liability" className="heading-6">
          Limits of liability
        </h2>
        <p className="body-3">
          This site is provided as is, without warranties of any kind. It may be unavailable or contain mistakes. To
          the extent the law allows, the site owner is not liable for any loss that comes from relying on the site or
          from being unable to use it.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="terms-contact">
        <h2 id="terms-contact" className="heading-6">
          Questions
        </h2>
        <p className="body-3">
          If anything in these terms is unclear, email{" "}
          <a href="mailto:bashistarana2013@gmail.com" className="legal-link">
            bashistarana2013@gmail.com
          </a>{" "}
          and a plain language answer will follow.
        </p>
      </section>
    </PageShell>
  );
}
