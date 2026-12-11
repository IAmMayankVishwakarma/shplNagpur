"use client";

import { useEffect, useState } from "react";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
  company: "",
  startedAt: ""
};

export default function AppointmentForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setValues((current) => ({ ...current, startedAt: Date.now() }));
  }, []);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function validate() {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (!/^[+()\d\s-]{7,20}$/.test(values.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (values.message.trim().length < 10) next.message = "Please enter a message of at least 10 characters.";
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
          subject: "SHKI Appointment Request",
          startedAt: values.startedAt || Date.now()
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your appointment request could not be submitted.");
      setStatus("success");
      setStatusMessage(result.message || "Thank you. Your appointment request has been submitted.");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setStatusMessage(error.message);
    }
  }

  return (
    <form className="contact-form mb-0" onSubmit={submit} noValidate onFocus={() => {
      if (!values.startedAt) setValues((current) => ({ ...current, startedAt: Date.now() }));
    }}>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="appointment-name">Name</label>
          <input id="appointment-name" name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "appointment-name-error" : undefined} required />
          {errors.name ? <p className="field-error" id="appointment-name-error">{errors.name}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="appointment-email">Email</label>
          <input id="appointment-email" name="email" type="email" value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "appointment-email-error" : undefined} required />
          {errors.email ? <p className="field-error" id="appointment-email-error">{errors.email}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="appointment-phone">Phone Number</label>
          <input id="appointment-phone" name="phone" type="tel" value={values.phone} onChange={update} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "appointment-phone-error" : undefined} required />
          {errors.phone ? <p className="field-error" id="appointment-phone-error">{errors.phone}</p> : null}
        </div>
        <div className="col-12">
          <label htmlFor="appointment-message">Message</label>
          <textarea id="appointment-message" name="message" rows="4" maxLength="2000" value={values.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "appointment-message-error" : undefined} required />
          {errors.message ? <p className="field-error" id="appointment-message-error">{errors.message}</p> : null}
        </div>
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="appointment-company">Company</label>
          <input id="appointment-company" name="company" tabIndex="-1" autoComplete="off" value={values.company} onChange={update} />
        </div>
      </div>
      <button className="btn btn-shpl mt-3" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Request Appointment"}
      </button>
      {statusMessage ? <p className={`form-status ${status}`} role="status" aria-live="polite">{statusMessage}</p> : null}
    </form>
  );
}
