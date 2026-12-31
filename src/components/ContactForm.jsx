import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, WarningCircle } from "@phosphor-icons/react";

const EMPTY = { name: "", email: "", company: "", message: "", website: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const company = values.company.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Enter your name so I know who I am replying to.";
  else if (name.length > 80) errors.name = "Keep your name under 80 characters.";

  if (email.length === 0) errors.email = "Enter your email so I can reply.";
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "That email address does not look right. Check it for typos.";
  }

  if (company.length > 80) errors.company = "Keep the company or team name under 80 characters.";

  if (message.length < 20) {
    errors.message = "Tell me a little about the role or project, at least 20 characters.";
  } else if (message.length > 3000) errors.message = "Keep the message under 3000 characters.";

  return errors;
}

const FIELDS = {
  name: {
    label: "Name",
    type: "text",
    placeholder: "Jordan Lee",
    autoComplete: "name",
    maxLength: 80,
  },
  email: {
    label: "Email",
    type: "email",
    placeholder: "jordan@example.com",
    autoComplete: "email",
    maxLength: 254,
    inputMode: "email",
  },
  company: {
    label: "Company or team",
    optional: true,
    type: "text",
    placeholder: "Kestrel Software",
    autoComplete: "organization",
    maxLength: 80,
  },
  message: {
    label: "What would you like to talk about?",
    type: "textarea",
    placeholder:
      "We are hiring a junior developer for our support team and would like to see your CampusLoop project.",
    maxLength: 3000,
  },
};

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | error | success
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const inputs = useRef({});
  const successRef = useRef(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    if (formError) setFormError("");
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (name === "website" || value.trim() === "") return;
    const nextErrors = validate(values);
    setErrors((previous) => {
      const next = { ...previous };
      if (nextErrors[name]) next[name] = nextErrors[name];
      else delete next[name];
      return next;
    });
  };

  const focusFirstError = (fieldErrors) => {
    const first = Object.keys(fieldErrors)[0];
    if (first) inputs.current[first]?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      focusFirstError(nextErrors);
      return;
    }

    setStatus("sending");
    setFormError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          company: values.company,
          message: values.message,
          website: values.website,
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok && payload?.ok) {
        setSubmitted({ name: values.name.trim(), email: values.email.trim() });
        setStatus("success");
        return;
      }

      if (response.status === 400 && payload?.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        focusFirstError(payload.errors);
        return;
      }

      setStatus("error");
      setFormError(
        payload?.error ||
          "Your message could not be sent right now. Try again in a moment, or email bashistarana2013@gmail.com directly."
      );
    } catch {
      setStatus("error");
      setFormError(
        "The server could not be reached. Check your connection and try again, or email bashistarana2013@gmail.com directly."
      );
    }
  };

  const resetForm = () => {
    setValues(EMPTY);
    setErrors({});
    setSubmitted(null);
    setFormError("");
    setStatus("idle");
    window.setTimeout(() => inputs.current.name?.focus(), 0);
  };

  if (status === "success" && submitted) {
    const firstName = submitted.name.split(/\s+/)[0];
    return (
      <div className="contact-form-wrap">
        <div className="form-success" role="status" ref={successRef} tabIndex={-1}>
          <span className="form-success-icon" aria-hidden="true">
            <CheckCircle size={24} weight="fill" />
          </span>
          <h3 className="heading-5">Message received.</h3>
          <p className="body-3 subtle">
            Thanks, {firstName}. I will reply to {submitted.email} within two working days.
          </p>
          <button type="button" className="btn btn-ghost button-sm" onClick={resetForm}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  const renderField = (name) => {
    const field = FIELDS[name];
    const error = errors[name];
    const errorId = `brief-${name}-error`;
    const label = (
      <label htmlFor={`brief-${name}`} className="title-4 form-label">
        {field.label}
        {field.optional ? <span className="caption-5 subtle form-optional">Optional</span> : null}
      </label>
    );
    const shared = {
      id: `brief-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      placeholder: field.placeholder,
      maxLength: field.maxLength,
      required: !field.optional,
      disabled: sending,
      "aria-invalid": error ? "true" : undefined,
      "aria-describedby": error ? errorId : undefined,
      className: `form-input body-3${error ? " has-error" : ""}`,
      ref: (node) => {
        inputs.current[name] = node;
      },
    };

    return (
      <div className={`form-field${error ? " has-error" : ""}`}>
        {label}
        {field.type === "textarea" ? (
          <textarea {...shared} rows={5} autoComplete="off" />
        ) : (
          <input {...shared} type={field.type} autoComplete={field.autoComplete} inputMode={field.inputMode} />
        )}
        {error ? (
          <p id={errorId} className="caption-2 form-error">
            <WarningCircle size={16} weight="bold" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <div className="contact-form-wrap">
      <form className="brief-form" id="brief-form" onSubmit={handleSubmit} noValidate aria-busy={sending}>
        <div className="form-row">
          {renderField("name")}
          {renderField("email")}
        </div>
        {renderField("company")}
        {renderField("message")}

        {/* Honeypot: hidden from people, tempting for bots. */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="brief-website" className="caption-5">
            Leave this field empty
          </label>
          <input
            id="brief-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>

        {status === "error" && formError ? (
          <p className="form-alert caption-2" role="alert">
            <WarningCircle size={16} weight="bold" aria-hidden="true" />
            <span>{formError}</span>
          </p>
        ) : null}

        <button type="submit" className="btn btn-primary button-md btn-block" disabled={sending}>
          {sending ? "Sending your message…" : "Get in touch"}
          {sending ? null : <ArrowRight size={16} weight="bold" className="icon-arrow" aria-hidden="true" />}
        </button>

        <p className="caption-5 subtle form-note">
          Your details are only used to reply to this message. Read the{" "}
          <Link to="/privacy" className="form-note-link">
            privacy policy
          </Link>
          .
        </p>

        {sending ? (
          <div className="form-skeleton" role="status" aria-live="polite">
            <span className="sr-only">Sending your message</span>
            <div className="form-skeleton-row" aria-hidden="true">
              <span className="skeleton-block skeleton-field" />
              <span className="skeleton-block skeleton-field" />
            </div>
            <span className="skeleton-block skeleton-field" aria-hidden="true" />
            <span className="skeleton-block skeleton-area" aria-hidden="true" />
            <span className="skeleton-block skeleton-button" aria-hidden="true" />
          </div>
        ) : null}
      </form>
    </div>
  );
}
