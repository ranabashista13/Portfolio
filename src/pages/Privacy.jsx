import PageShell from "../components/PageShell.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const META = {
  title: "Privacy policy | Bashista Rana",
  description:
    "How this portfolio handles the details you share through the contact form, how long they are kept and how to ask for changes.",
  path: "/privacy",
};

export default function Privacy() {
  usePageMeta(META);

  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy policy"
      intro="This is a sample policy for this demo portfolio. It describes how the contact form on this site behaves. Last updated: 30 December 2026."
    >
      <section className="legal-section" aria-labelledby="privacy-who">
        <h2 id="privacy-who" className="heading-6">
          Who is responsible
        </h2>
        <p className="body-3">
          This site is the portfolio of Bashista Rana, a Bachelor of Information Technology student at Texas College of
          Management &amp; IT. Bashista Rana is responsible for the personal data described here. You can reach
          Bashista at{" "}
          <a href="mailto:bashistarana2013@gmail.com" className="legal-link">
            bashistarana2013@gmail.com
          </a>
          .
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-collect">
        <h2 id="privacy-collect" className="heading-6">
          What this site collects
        </h2>
        <p className="body-3">
          When you send a message through the contact form, the site collects the name, email address, optional company
          or team name, and message you enter. The server also receives your IP address and basic request data in
          memory to apply a rate limit and keep the form working. The saved message does not include your IP address.
          The site sets no cookies and uses no analytics, advertising pixels or third party fonts.
        </p>
        <p className="body-3">
          If email delivery is switched on, the message details are shared with Resend, the email provider, so the
          message can reach Bashista&apos;s inbox.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-use">
        <h2 id="privacy-use" className="heading-6">
          How it is used
        </h2>
        <p className="body-3">
          Your details are used only to reply to your message and keep a record of the conversation. They are not
          sold, used for marketing or shared for other purposes.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-retention">
        <h2 id="privacy-retention" className="heading-6">
          How long it is kept
        </h2>
        <p className="body-3">
          Saved messages are kept until the conversation is handled or you ask for them to be deleted. Email copies
          follow the retention settings of the inbox that receives them.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-choices">
        <h2 id="privacy-choices" className="heading-6">
          Your choices
        </h2>
        <p className="body-3">
          You can ask to see, correct or delete the details you sent by emailing{" "}
          <a href="mailto:bashistarana2013@gmail.com" className="legal-link">
            bashistarana2013@gmail.com
          </a>
          . Include enough detail for me to find the message. You can also ask how the details are used.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-security">
        <h2 id="privacy-security" className="heading-6">
          Security
        </h2>
        <p className="body-3">
          The site uses basic security headers and limits repeated form submissions to reduce abuse. No website or
          storage method is completely secure, so please do not send passwords, financial details or other sensitive
          information through the form.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-changes">
        <h2 id="privacy-changes" className="heading-6">
          Changes to this policy
        </h2>
        <p className="body-3">
          If the way this site handles data changes, this page will be updated and the date at the top will change.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-contact">
        <h2 id="privacy-contact" className="heading-6">
          Contact
        </h2>
        <p className="body-3">
          For any privacy question, email{" "}
          <a href="mailto:bashistarana2013@gmail.com" className="legal-link">
            bashistarana2013@gmail.com
          </a>
          .
        </p>
      </section>
    </PageShell>
  );
}
