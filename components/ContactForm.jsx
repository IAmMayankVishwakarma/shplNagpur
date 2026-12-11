"use client";

import { useEffect, useState } from "react";

const initial = { name: "", email: "", phone: "", subject: "", message: "", company: "", startedAt: "" };

export default function ContactForm({
  title = "Request for Our Free Consultation",
  optionalMessage = false,
  hideSubject = false,
  fixedSubject = ""
}) {
  const [values, setValues] = useState({ ...initial, subject: fixedSubject });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setValues((current) => ({ ...current, startedAt: Date.now() }));
  }, []);

  function validate() {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (values.phone && !/^[+()\d\s-]{7,20}$/.test(values.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (values.subject.trim().length < 2) next.subject = "Please enter a subject.";
    if (!optionalMessage && values.message.trim().length < 10) next.message = "Please enter a meaningful message of at least 10 characters.";
    if (values.message.trim().length > 2000) next.message = "Message must be 2000 characters or fewer.";
    return next;
  }

  async function submit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("loading");
    setStatusMessage("");
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          subject: fixedSubject || values.subject,
          message: optionalMessage && !values.message.trim() ? "No message provided." : values.message,
          startedAt: values.startedAt || Date.now()
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be submitted.");
      setStatus("success");
      setStatusMessage(result.message || "Thank you. Your message has been submitted.");
      setValues({ ...initial, subject: fixedSubject });
    } catch (error) {
      setStatus("error");
      setStatusMessage(error.message);
    }
  }

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate onFocus={(event) => {
      if (!values.startedAt) setValues((current) => ({ ...current, startedAt: Date.now() }));
    }}>
      <h2>{title}</h2>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" value={values.name} onChange={update} aria-describedby={errors.name ? "contact-name-error" : undefined} aria-invalid={Boolean(errors.name)} required />
          {errors.name ? <p className="field-error" id="contact-name-error">{errors.name}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="contact-email">Your email</label>
          <input id="contact-email" name="email" type="email" value={values.email} onChange={update} aria-describedby={errors.email ? "contact-email-error" : undefined} aria-invalid={Boolean(errors.email)} required />
          {errors.email ? <p className="field-error" id="contact-email-error">{errors.email}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="contact-phone">Phone number</label>
          <input id="contact-phone" name="phone" type="tel" value={values.phone} onChange={update} aria-describedby={errors.phone ? "contact-phone-error" : undefined} aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <p className="field-error" id="contact-phone-error">{errors.phone}</p> : null}
        </div>
        {!hideSubject ? (
          <div className="col-md-6">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" value={values.subject} onChange={update} aria-describedby={errors.subject ? "contact-subject-error" : undefined} aria-invalid={Boolean(errors.subject)} required />
            {errors.subject ? <p className="field-error" id="contact-subject-error">{errors.subject}</p> : null}
          </div>
        ) : null}
        <div className="col-12">
          <label htmlFor="contact-message">Your message{optionalMessage ? " (optional)" : ""}</label>
          <textarea id="contact-message" name="message" rows="6" maxLength="2000" value={values.message} onChange={update} aria-describedby={errors.message ? "contact-message-error" : undefined} aria-invalid={Boolean(errors.message)} />
          {errors.message ? <p className="field-error" id="contact-message-error">{errors.message}</p> : null}
        </div>
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" tabIndex="-1" autoComplete="off" value={values.company} onChange={update} />
        </div>
      </div>
      <button className="btn btn-shpl mt-3" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Submit"}
      </button>
      {statusMessage ? (
        <p className={`form-status ${status}`} role="status" aria-live="polite">{statusMessage}</p>
      ) : null}
    </form>
  );
}
