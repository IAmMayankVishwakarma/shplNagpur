"use client";

import { useState } from "react";

export default function CareerApplicationForm() {
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const cv = form.elements.cv.files[0];
    if (!cv) {
      setMessage("Please select your CV, then attach it to the email draft before sending.");
      return;
    }

    const body = [
      `Name: ${values.get("name")}`,
      `Phone Number: ${values.get("phone")}`,
      `Email: ${values.get("email")}`,
      `Years of Experience: ${values.get("experience")}`,
      `Qualification: ${values.get("qualification")}`,
      `Message: ${values.get("message") || "Not provided"}`,
      `CV selected: ${cv.name}`,
      "",
      "Please attach the selected CV file before sending this application."
    ].join("\n");
    const subject = `Career application - ${values.get("name")}`;
    window.location.href = `mailto:feedback@shplnagpur.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMessage("Your email draft is opening. Attach your selected CV to the draft before sending.");
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <h3 className="h3 mb-4">Application Form</h3>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="career-name">Name</label>
          <input id="career-name" name="name" autoComplete="name" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="career-phone">Phone Number</label>
          <input id="career-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="career-email">Email</label>
          <input id="career-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="career-cv">Upload CV</label>
          <input id="career-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="career-experience">Years of Experience</label>
          <input id="career-experience" name="experience" type="number" min="0" step="1" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="career-qualification">Qualification</label>
          <input id="career-qualification" name="qualification" required />
        </div>
        <div className="col-12">
          <label htmlFor="career-message">Your message (optional)</label>
          <textarea id="career-message" name="message" rows="4" maxLength="2000" />
        </div>
      </div>
      <p className="small mt-3 mb-0">
        Your CV is not uploaded to this website. The email draft will include your details; attach the CV file before sending.
      </p>
      <button className="btn btn-shpl mt-3" type="submit">Prepare application email</button>
      {message ? <p className="form-status mt-3" role="status" aria-live="polite">{message}</p> : null}
    </form>
  );
}
