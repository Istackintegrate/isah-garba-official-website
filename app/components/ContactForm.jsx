"use client";

import { useState } from "react";

export default function ContactForm({ email }) {
  const [state, setState] = useState({ status: "idle", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setState({ status: "ok", msg: json.message || "Message received. I'll get back to you soon." });
      } else if (res.status === 503) {
        const subject = encodeURIComponent(data.subject || `Hello from ${data.name || "your website"}`);
        const body = encodeURIComponent(`${data.message || ""}\n\n— ${data.name || ""} (${data.email || ""})`);
        setState({
          status: "fallback",
          msg: "The inbox is offline right now. Your message is ready to send by email instead:",
          href: `mailto:${email}?subject=${subject}&body=${body}`,
        });
      } else {
        setState({ status: "error", msg: json.error || "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", msg: "Network error. Please check your connection and try again." });
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field-row">
        <label className="field">
          <span>name</span>
          <input name="name" required maxLength={120} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="field">
          <span>email</span>
          <input name="email" type="email" required maxLength={200} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>
      <label className="field">
        <span>subject</span>
        <input name="subject" maxLength={200} placeholder="Project, role, collaboration…" />
      </label>
      <label className="field">
        <span>message</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell me what you're building." />
      </label>
      {/* Honeypot: real visitors never see or fill this field */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-primary" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "sending…" : "send_message()"}
        <span aria-hidden="true">→</span>
      </button>
      {state.msg && (
        <p className={`form-status ${state.status}`} role="status">
          <span className="mono">{state.status === "ok" ? "[200]" : state.status === "fallback" ? "[503]" : "[err]"}</span>{" "}
          {state.msg}{" "}
          {state.href && (
            <a href={state.href} className="link">
              Open email →
            </a>
          )}
        </p>
      )}
    </form>
  );
}
