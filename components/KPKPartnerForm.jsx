"use client";

import { useEffect, useState } from "react";

const initialValues = {
  name: "",
  mobile: "",
  email: "",
  pincode: "",
  ownsPharmacy: "",
  company: "",
  startedAt: ""
};

export default function KPKPartnerForm() {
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
    if (!/^[+()\d\s-]{7,20}$/.test(values.mobile.trim())) next.mobile = "Please enter a valid mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (!/^[1-9]\d{5}$/.test(values.pincode.trim())) next.pincode = "Enter a valid 6-digit pincode.";
    if (!values.ownsPharmacy) next.ownsPharmacy = "Please select an option.";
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
          name: values.name,
          email: values.email,
          phone: values.mobile,
          subject: "KPK Pharmacy Partnership Request",
          message: `Pincode: ${values.pincode}\nDo you own a Pharmacy?: ${values.ownsPharmacy}`,
          company: values.company,
          startedAt: values.startedAt || Date.now()
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your partnership request could not be submitted.");
      setStatus("success");
      setStatusMessage(result.message || "Thank you. Your partnership request has been submitted.");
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
      <h3 className="h3 mb-4">Partner with us</h3>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="kpk-partner-name">Name</label>
          <input id="kpk-partner-name" name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "kpk-partner-name-error" : undefined} required />
          {errors.name ? <p className="field-error" id="kpk-partner-name-error">{errors.name}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="kpk-partner-mobile">Mobile Number</label>
          <input id="kpk-partner-mobile" name="mobile" type="tel" value={values.mobile} onChange={update} aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? "kpk-partner-mobile-error" : undefined} required />
          {errors.mobile ? <p className="field-error" id="kpk-partner-mobile-error">{errors.mobile}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="kpk-partner-email">Email</label>
          <input id="kpk-partner-email" name="email" type="email" value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "kpk-partner-email-error" : undefined} required />
          {errors.email ? <p className="field-error" id="kpk-partner-email-error">{errors.email}</p> : null}
        </div>
        <div className="col-md-6">
          <label htmlFor="kpk-partner-pincode">Pincode</label>
          <input id="kpk-partner-pincode" name="pincode" inputMode="numeric" maxLength="6" value={values.pincode} onChange={update} aria-invalid={Boolean(errors.pincode)} aria-describedby={errors.pincode ? "kpk-partner-pincode-error" : undefined} required />
          {errors.pincode ? <p className="field-error" id="kpk-partner-pincode-error">{errors.pincode}</p> : null}
        </div>
        <div className="col-12">
          <label htmlFor="kpk-partner-owns-pharmacy">Do you own a Pharmacy?</label>
          <select id="kpk-partner-owns-pharmacy" name="ownsPharmacy" value={values.ownsPharmacy} onChange={update} aria-invalid={Boolean(errors.ownsPharmacy)} aria-describedby={errors.ownsPharmacy ? "kpk-partner-owns-pharmacy-error" : undefined} required>
            <option value="">Select an option</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
          {errors.ownsPharmacy ? <p className="field-error" id="kpk-partner-owns-pharmacy-error">{errors.ownsPharmacy}</p> : null}
        </div>
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="kpk-partner-company">Company</label>
          <input id="kpk-partner-company" name="company" tabIndex="-1" autoComplete="off" value={values.company} onChange={update} />
        </div>
      </div>
      <button className="btn btn-shpl mt-3" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Submit Partnership Request"}
      </button>
      {statusMessage ? <p className={`form-status ${status}`} role="status" aria-live="polite">{statusMessage}</p> : null}
    </form>
  );
}
