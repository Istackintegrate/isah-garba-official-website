"use client";

import { useState } from "react";
import { celebrate } from "@/lib/confetti";

export default function NewsletterForm({ source = "istack", button = "Subscribe", placeholder = "Your email address", askCity = false }) {
  const [state, setState] = useState({ status: "idle", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        celebrate(form.querySelector("button"));
        form.reset();
        setState({ status: "ok", msg: json.message || "You're subscribed." });
      } else {
        setState({ status: "error", msg: json.error || "Couldn't subscribe. Please try again." });
      }
    } catch {
      setState({ status: "error", msg: "Network error. Please try again." });
    }
  }

  return (
    <form className="newsletter-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="nl-email">Email address</label>
      <input id="nl-email" name="email" type="email" required placeholder={placeholder} autoComplete="email" />
      {askCity && (
        <>
          <label className="sr-only" htmlFor="nl-city">Your city</label>
          <input id="nl-city" name="city" type="text" required minLength={2} maxLength={80} placeholder="Your city, e.g. Katsina" autoComplete="address-level2" />
        </>
      )}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-primary" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : button}
      </button>
      {state.msg && (
        <p className={`nl-status ${state.status}`} role="status">
          {state.msg}
        </p>
      )}
    </form>
  );
}
