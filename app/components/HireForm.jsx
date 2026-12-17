"use client";

import { useState } from "react";
import { celebrate } from "@/lib/confetti";

function summary(d) {
  return [
    `Hello Istack, I'd like to discuss a project.`,
    ``,
    `Name: ${d.name || ""}`,
    `Email: ${d.email || ""}`,
    d.phone ? `Phone: ${d.phone}` : null,
    d.company ? `Company: ${d.company}` : null,
    `Need: ${d.service || ""}`,
    d.budget ? `Budget: ${d.budget}` : null,
    d.timeline ? `Timeline: ${d.timeline}` : null,
    ``,
    d.message || "",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export default function HireForm({ options, email, whatsapp }) {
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
        celebrate(form.querySelector("button[type=submit]"));
        form.reset();
        setState({ status: "ok", msg: json.message || "Request received. We'll reply within one working day." });
      } else if (res.status === 503) {
        const text = summary(data);
        setState({
          status: "fallback",
          msg: "The online inbox is briefly unavailable. Your request is ready to send instead:",
          wa: `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
          mail: `mailto:${email}?subject=${encodeURIComponent(`Project enquiry: ${data.service || "new project"}`)}&body=${encodeURIComponent(text)}`,
        });
      } else {
        setState({ status: "error", msg: json.error || "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", msg: "Network error. Check your connection and try again." });
    }
  }

  return (
    <form className="hire-form" onSubmit={onSubmit}>
      <div className="row2">
        <label className="field">
          <span>Full name *</span>
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
      </div>
      <div className="row2">
        <label className="field">
          <span>Phone / WhatsApp</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </label>
        <label className="field">
          <span>Organisation</span>
          <input name="company" maxLength={160} autoComplete="organization" />
        </label>
      </div>

      <fieldset className="field">
        <legend>What do you need? *</legend>
        <div className="choices">
          {options.services.map((s, i) => (
            <label key={s} className="choice">
              <input type="radio" name="service" value={s} required defaultChecked={i === 0} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="row2">
        <label className="field">
          <span>Budget</span>
          <select name="budget" defaultValue="">
            <option value="">Select…</option>
            {options.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Timeline</span>
          <select name="timeline" defaultValue="">
            <option value="">Select…</option>
            {options.timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Project details *</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="What do you need, who is it for, and when do you need it?"
        />
      </label>

      {/* Honeypot: real visitors never see or fill this field */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="btn btn-dark btn-wide" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : "Send request"}
      </button>

      {state.msg && (
        <div className={`form-status ${state.status}`} role="status">
          <p>{state.msg}</p>
          {state.status === "fallback" && (
            <div className="fallback-btns">
              <a href={state.wa} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">
                Send on WhatsApp
              </a>
              <a href={state.mail} className="btn btn-light btn-sm">
                Send by email
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
