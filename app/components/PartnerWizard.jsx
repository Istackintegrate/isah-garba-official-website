"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { celebrate } from "@/lib/confetti";
import { ORG_TYPES, INTERESTS, BUDGETS, TIMELINES, HEARD, STEP_FIELDS, validatePartner } from "@/lib/partner-rules";

const STEPS = [
  { key: "you", label: "You", title: "Let's start with you", sub: "So we know who we are talking to." },
  { key: "org", label: "Organisation", title: "Tell us about your organisation", sub: "A school, a business, a programme, or just you." },
  { key: "need", label: "Your need", title: "What would you like to do together?", sub: "Choose everything that applies. You can change it later." },
  { key: "story", label: "Your story", title: "Tell us the story", sub: "A few honest sentences are better than a perfect brief." },
];
const DRAFT_KEY = "istack-partner-draft-v1";
const EMPTY = {
  fullName: "", email: "", phone: "", role: "", organisation: "", orgType: "", website: "", location: "",
  interests: [], budget: "", timeline: "", heardFrom: "", message: "", consent: false,
};
const PROMPTS = [
  "What are you trying to achieve?",
  "Who will use it: staff, students, customers?",
  "Is there something in place today that isn't working?",
];

const Check = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function Field({ id, label, hint, error, optional, children }) {
  return (
    <div className={`pw-field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <em>optional</em>}
      </label>
      {children}
      {error ? <p className="pw-err" role="alert">{error}</p> : hint ? <p className="pw-hint">{hint}</p> : null}
    </div>
  );
}

function Chips({ options, value, onChange, multi, label, error }) {
  const isOn = (o) => (multi ? value.includes(o) : value === o);
  const toggle = (o) => (multi ? onChange(isOn(o) ? value.filter((x) => x !== o) : [...value, o]) : onChange(isOn(o) ? "" : o));
  return (
    <div role="group" aria-label={label} className={`pw-chips ${error ? "has-error" : ""}`}>
      {options.map((o) => (
        <button type="button" key={o} className={`pw-chip ${isOn(o) ? "is-on" : ""}`} aria-pressed={isOn(o)} onClick={() => toggle(o)}>
          <span className="pw-tick">{isOn(o) && <Check />}</span>
          {o}
        </button>
      ))}
    </div>
  );
}

// Live "request card": fills in as the visitor types, then gets stamped when sent.
function RequestCard({ d, ref_, sent, pct }) {
  const first = d.fullName.trim().split(" ")[0];
  return (
    <aside className={`pw-card ${sent ? "is-sent" : ""}`} aria-label="Your request, as it looks so far">
      <div className="pw-card-top">
        <span className="pw-card-brand"><i aria-hidden="true" />Istack partner desk</span>
        <span className="pw-card-state">{sent ? "Sent" : "Draft"}</span>
      </div>
      <p className="pw-card-ref">{ref_ || "IST-······"}</p>
      <div className="pw-card-name">
        <small>Request from</small>
        <strong>{d.fullName.trim() || "Your name"}</strong>
        <span>{d.organisation.trim() || "Your organisation"}{d.orgType ? ` · ${d.orgType}` : ""}</span>
      </div>
      <div className="pw-card-needs">
        <small>Looking for</small>
        <div>
          {d.interests.length ? d.interests.map((i) => <span key={i}>{i}</span>) : <span className="is-empty">Nothing chosen yet</span>}
        </div>
      </div>
      <div className="pw-card-meta">
        <div><small>Budget</small><b>{d.budget || "·"}</b></div>
        <div><small>Timeline</small><b>{d.timeline || "·"}</b></div>
      </div>
      <div className="pw-meter" aria-hidden="true"><i style={{ width: `${sent ? 100 : pct}%` }} /></div>
      <p className="pw-card-foot">
        {sent ? "On its way to Isah. Check your email." : pct < 100 ? `${pct}% complete${first ? `, ${first}` : ""}` : "Ready to send"}
      </p>
      {sent && <span className="pw-stamp" aria-hidden="true">Sent</span>}
    </aside>
  );
}

export default function PartnerWizard({ email, whatsapp }) {
  const [d, setD] = useState(EMPTY);
  const [step, setStep] = useState(0); // 0..3, 4 = review
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [state, setState] = useState({ status: "idle", msg: "" });
  const [done, setDone] = useState(null);
  const [restored, setRestored] = useState(false);
  const [copied, setCopied] = useState(false);
  const opened = useRef(Date.now());
  const heading = useRef(null);
  const root = useRef(null);
  const mounted = useRef(false);
  const trap = useRef(null);

  // Restore an unfinished draft so nobody has to start again after a reload.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object" && saved.d) {
          setD({ ...EMPTY, ...saved.d, consent: false });
          setStep(Math.min(Number(saved.step) || 0, 4));
          setRestored(true);
        }
      }
    } catch {}
    mounted.current = true;
  }, []);
  useEffect(() => {
    if (!mounted.current || done) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ d: { ...d, consent: false }, step }));
    } catch {}
  }, [d, step, done]);

  const set = (k) => (v) => {
    setD((p) => ({ ...p, [k]: v }));
    setServerErrors((p) => (p[k] ? { ...p, [k]: undefined } : p));
  };
  const input = (k) => (e) => set(k)(e.target.value);

  const result = useMemo(() => validatePartner(d), [d]);
  const errors = { ...(result.ok ? {} : result.errors), ...Object.fromEntries(Object.entries(serverErrors).filter(([, v]) => v)) };
  const showFor = (field) => (attempted || serverErrors[field] ? errors[field] : undefined);

  const pct = useMemo(() => {
    const checks = [
      d.fullName.trim().split(" ").length > 1 && d.fullName.trim().length >= 3,
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()),
      d.phone.replace(/\D/g, "").length >= 10,
      d.organisation.trim().length >= 2,
      !!d.orgType,
      d.interests.length > 0,
      !!d.budget,
      !!d.timeline,
      d.message.trim().length >= 20,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [d]);

  useEffect(() => {
    if (mounted.current && heading.current && !done) heading.current.focus({ preventScroll: true });
  }, [step, done]);

  const stepHasErrors = (s) => STEP_FIELDS[s].some((f) => errors[f]);
  const go = (n) => {
    setAttempted(false);
    setStep(n);
    root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  function next() {
    if (stepHasErrors(step)) return setAttempted(true);
    go(step + 1);
  }

  async function submit() {
    if (!result.ok) {
      setAttempted(true);
      const bad = STEP_FIELDS.findIndex((_, i) => stepHasErrors(i));
      return go(bad === -1 ? 3 : bad);
    }
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, consent: d.consent === true, elapsedMs: Date.now() - opened.current, company_website: trap.current?.value || "" }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        try { localStorage.removeItem(DRAFT_KEY); } catch {}
        setDone({ ref: json.ref, statusUrl: json.statusUrl, emailed: json.emailed });
        setState({ status: "idle", msg: "" });
        setTimeout(() => celebrate(root.current?.querySelector(".pw-card")), 250);
        return;
      }
      if (res.status === 422 && json.error?.fields) {
        setServerErrors(json.error.fields);
        setAttempted(true);
        const bad = STEP_FIELDS.findIndex((fs) => fs.some((f) => json.error.fields[f]));
        setState({ status: "error", msg: json.error.message });
        return go(bad === -1 ? 0 : bad);
      }
      if (res.status === 503) {
        setState({ status: "fallback", msg: "Our request desk is briefly unavailable. Your request is ready to send another way:" });
        return;
      }
      setState({ status: "error", msg: json.error?.message || "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", msg: "Network error. Check your connection and try again." });
    }
  }

  const summaryText = [
    `Hello Istack, I'd like to partner with you.`, ``,
    `Name: ${d.fullName}`, `Organisation: ${d.organisation} (${d.orgType})`, `Phone: ${d.phone}`, `Email: ${d.email}`,
    `Need: ${d.interests.join(", ")}`, d.budget && `Budget: ${d.budget}`, d.timeline && `Timeline: ${d.timeline}`, ``, d.message,
  ].filter((x) => x !== undefined && x !== false).join("\n");

  async function copyRef() {
    try {
      await navigator.clipboard.writeText(done.ref);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  // ───── Success ─────
  if (done) {
    return (
      <div className="pw" ref={root}>
        <div className="pw-panel pw-done">
          <div className="pw-done-badge" aria-hidden="true"><Check /></div>
          <h3 ref={heading} tabIndex={-1}>Request sent. Thank you, {d.fullName.trim().split(" ")[0]}.</h3>
          <p className="pw-done-lead">
            Isah reads every request himself. {done.emailed ? `We emailed a receipt to ${d.email}.` : "Keep your reference code below."}
          </p>
          {done.ref !== "IST-PENDING" && (
            <button type="button" className="pw-ref-btn" onClick={copyRef} aria-label={`Copy reference ${done.ref}`}>
              <span>Your reference</span>
              <strong>{done.ref}</strong>
              <em>{copied ? "Copied" : "Tap to copy"}</em>
            </button>
          )}
          <ol className="pw-next">
            <li><b>Now</b><span>Your request is with Isah.</span></li>
            <li><b>Within one working day</b><span>He approves it or replies with a question. You get an email either way.</span></li>
            <li><b>After approval</b><span>You get his WhatsApp and email, and the conversation starts.</span></li>
          </ol>
          {done.statusUrl && done.ref !== "IST-PENDING" && (
            <a className="btn btn-primary" href={done.statusUrl}>Track my request</a>
          )}
        </div>
        <RequestCard d={d} ref_={done.ref} sent pct={100} />
      </div>
    );
  }

  const cur = STEPS[step];
  const isReview = step === 4;

  return (
    <div className="pw" ref={root}>
      <div className="pw-panel">
        <ol className="pw-steps" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s.key} className={i < step || isReview ? "is-done" : i === step ? "is-now" : ""}>
              <button type="button" onClick={() => (i < step || isReview) && go(i)} disabled={!(i < step || isReview)} aria-current={i === step ? "step" : undefined}>
                <i>{i < step || isReview ? <Check /> : i + 1}</i>
                <span>{s.label}</span>
              </button>
            </li>
          ))}
          <span className="pw-line" aria-hidden="true"><b style={{ width: `${isReview ? 100 : (step / (STEPS.length - 1)) * 100}%` }} /></span>
        </ol>

        {restored && (d.fullName || d.organisation || d.message) && (
          <p className="pw-restored">
            Welcome back. We kept your draft.{" "}
            <button type="button" onClick={() => { setD(EMPTY); setStep(0); setRestored(false); try { localStorage.removeItem(DRAFT_KEY); } catch {} }}>Start fresh</button>
          </p>
        )}

        <div key={step} className="pw-step">
          <h3 ref={heading} tabIndex={-1}>{isReview ? "Check it over, then send" : cur.title}</h3>
          <p className="pw-sub">{isReview ? "Everything look right? You can jump back to change any part." : cur.sub}</p>

          {step === 0 && (
            <div className="pw-grid">
              <Field id="pw-name" label="Full name" error={showFor("fullName")}>
                <input id="pw-name" autoComplete="name" value={d.fullName} onChange={input("fullName")} placeholder="Amina Bello" />
              </Field>
              <Field id="pw-role" label="Your role" optional>
                <input id="pw-role" autoComplete="organization-title" value={d.role} onChange={input("role")} placeholder="Head teacher, Director, Founder" />
              </Field>
              <Field id="pw-email" label="Email" error={showFor("email")} hint="We send your reference and our reply here.">
                <input id="pw-email" type="email" inputMode="email" autoComplete="email" value={d.email} onChange={input("email")} placeholder="you@organisation.org" />
              </Field>
              <Field id="pw-phone" label="Phone or WhatsApp" error={showFor("phone")} hint="Used only after your request is approved.">
                <input id="pw-phone" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={input("phone")} placeholder="0803 123 4567" />
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="pw-grid">
              <Field id="pw-org" label="Organisation name" error={showFor("organisation")} hint="Personal project? Use your own name.">
                <input id="pw-org" autoComplete="organization" value={d.organisation} onChange={input("organisation")} placeholder="Katsina Girls Academy" />
              </Field>
              <Field id="pw-loc" label="City or state" optional>
                <input id="pw-loc" value={d.location} onChange={input("location")} placeholder="Katsina" />
              </Field>
              <div className="pw-wide">
                <Field id="pw-type" label="What kind of organisation is it?" error={showFor("orgType")}>
                  <Chips label="Organisation type" options={ORG_TYPES} value={d.orgType} onChange={set("orgType")} error={showFor("orgType")} />
                </Field>
              </div>
              <div className="pw-wide">
                <Field id="pw-web" label="Website" optional error={showFor("website")} hint="If you have one, we'll take a look before we talk.">
                  <input id="pw-web" inputMode="url" autoComplete="url" value={d.website} onChange={input("website")} placeholder="yourorganisation.org" />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <Field id="pw-int" label="I'm looking for" error={showFor("interests")}>
                <Chips multi label="What you need" options={INTERESTS} value={d.interests} onChange={set("interests")} error={showFor("interests")} />
              </Field>
              <div className="pw-grid">
                <Field id="pw-bud" label="Rough budget" optional>
                  <Chips label="Budget" options={BUDGETS} value={d.budget} onChange={set("budget")} />
                </Field>
                <Field id="pw-time" label="When would you like to start?" optional>
                  <Chips label="Timeline" options={TIMELINES} value={d.timeline} onChange={set("timeline")} />
                </Field>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <Field id="pw-msg" label="Your story" error={showFor("message")}>
                <textarea id="pw-msg" rows={7} maxLength={4000} value={d.message} onChange={input("message")} placeholder="Tell us what you are trying to achieve and why now." />
                <div className="pw-count" aria-live="polite">{d.message.trim().length < 20 ? `${20 - d.message.trim().length} more characters to go` : `${d.message.trim().length} characters`}</div>
              </Field>
              <ul className="pw-prompts" aria-label="Ideas for what to write">
                {PROMPTS.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Field id="pw-heard" label="How did you hear about us?" optional>
                <Chips label="How you found us" options={HEARD} value={d.heardFrom} onChange={set("heardFrom")} />
              </Field>
              <label className={`pw-consent ${showFor("consent") ? "has-error" : ""}`}>
                <input type="checkbox" checked={d.consent} onChange={(e) => set("consent")(e.target.checked)} />
                <span>
                  I agree that Istack Integrated Solutions may contact me about this request. I have read the <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy notice</a>.
                </span>
              </label>
              {showFor("consent") && <p className="pw-err" role="alert">{errors.consent}</p>}
            </div>
          )}

          {isReview && (
            <dl className="pw-review">
              {[
                [0, "Name", `${d.fullName}${d.role ? `, ${d.role}` : ""}`],
                [0, "Contact", `${d.email} · ${d.phone}`],
                [1, "Organisation", `${d.organisation} · ${d.orgType}${d.location ? ` · ${d.location}` : ""}`],
                [1, "Website", d.website],
                [2, "Looking for", d.interests.join(", ")],
                [2, "Budget and timing", [d.budget, d.timeline].filter(Boolean).join(" · ")],
                [3, "Your story", d.message],
              ].filter(([, , v]) => v).map(([s, k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                  <button type="button" onClick={() => go(s)}>Edit</button>
                </div>
              ))}
            </dl>
          )}

          {state.msg && <p className={`pw-banner is-${state.status}`} role="alert">{state.msg}</p>}
          {state.status === "fallback" && (
            <div className="pw-fallback">
              <a className="btn btn-primary" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(summaryText)}`} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
              <a className="btn btn-outline" href={`mailto:${email}?subject=${encodeURIComponent("Partnership request")}&body=${encodeURIComponent(summaryText)}`}>Send by email</a>
            </div>
          )}

          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" ref={trap} />

          <div className="pw-nav">
            {step > 0 ? <button type="button" className="btn btn-outline" onClick={() => go(isReview ? 3 : step - 1)}>Back</button> : <span />}
            {!isReview ? (
              <button type="button" className="btn btn-primary" onClick={next}>{step === 3 ? "Review my request" : "Continue"}</button>
            ) : (
              <button type="button" className="btn btn-cyan" disabled={state.status === "sending"} onClick={submit}>
                {state.status === "sending" ? "Sending…" : "Send my request"}
              </button>
            )}
          </div>
        </div>
      </div>
      <RequestCard d={d} pct={pct} />
    </div>
  );
}
