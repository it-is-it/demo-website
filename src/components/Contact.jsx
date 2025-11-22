import React, { useState } from "react";
import "./Contact.css";

/**
 * Props:
 *  - onSubmit: async function(formData) => { ... }  // optional, receives {name,email,subject,message}
 *  - className: string (optional)
 */
export default function Contact({ onSubmit, className = "" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus({ loading: true, ok: null, msg: "" });

    try {
      if (onSubmit && typeof onSubmit === "function") {
        await onSubmit(form);
      } else {
        // Simulated submit — replace with fetch() to your API
        await new Promise((r) => setTimeout(r, 700));
      }
      setStatus({
        loading: false,
        ok: true,
        msg: "Thank you — your message has been sent.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err) {
      setStatus({
        loading: false,
        ok: false,
        msg: "Failed to send message. Try again later.",
      });
      console.error(err);
    }
  }

  function onChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  return (
    <section className={`contact-component ${className}`}>
      <div className="contact-grid">
        <div className="contact-form-wrap">
          <h3>Send us a message</h3>
          <form onSubmit={handleSubmit} noValidate>
            <div className="row">
              <div className="col">
                <label htmlFor="name">
                  Name <span className="req">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                />
                {errors.name && (
                  <div className="field-error">{errors.name}</div>
                )}
              </div>
              <div className="col">
                <label htmlFor="email">
                  Email <span className="req">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                />
                {errors.email && (
                  <div className="field-error">{errors.email}</div>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">
                Subject <span className="req">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={onChange}
              />
              {errors.subject && (
                <div className="field-error">{errors.subject}</div>
              )}
            </div>

            <div className="field">
              <label htmlFor="message">
                Message <span className="req">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={onChange}
                rows="6"
              />
              {errors.message && (
                <div className="field-error">{errors.message}</div>
              )}
            </div>

            <div className="actions">
              <button
                type="submit"
                className="btn submit"
                disabled={status.loading}
              >
                {status.loading ? "Sending…" : "Submit"}
              </button>
            </div>

            {status.ok === true && (
              <div className="form-feedback success" role="status">
                {status.msg}
              </div>
            )}
            {status.ok === false && (
              <div className="form-feedback error" role="alert">
                {status.msg}
              </div>
            )}
          </form>
        </div>

        <aside className="contact-info">
          <h3>Get in touch</h3>
          <div className="info-list">
            <div>
              <strong>Address :</strong>
              <span> Janapath Tole, Biratnagar, Nepal</span>
            </div>
            <div>
              <strong>E-Mail :</strong>
              <span className="accent"> krishnaganga@gmail.com</span>
            </div>
            <div>
              <strong>Tel :</strong>
              <span> 021-471609</span>
            </div>
            <div>
              <strong>Fax :</strong>
              <span> 021-471609</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
