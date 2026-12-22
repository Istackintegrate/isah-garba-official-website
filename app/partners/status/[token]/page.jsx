import { findByStatusToken } from "@/lib/partner";
import { validToken, whatsappLink, isPartnership } from "@/lib/partner-rules";
import { person } from "@/lib/content";
import { logoAction } from "./actions";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your partnership request · Istack", robots: { index: false, follow: false } };

const when = (d) => new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" });

export default async function StatusPage({ params, searchParams }) {
  const { token } = await params;
  const sp = await searchParams;
  const r = validToken(token) ? await findByStatusToken(token).catch(() => null) : null;

  if (!r) {
    return (
      <>
        <Nav />
        <main className="page pst">
          <div className="container pst-box">
            <h1>We couldn&apos;t find that request</h1>
            <p className="muted">Check the link in your email, or send a new request.</p>
            <a className="btn btn-primary" href="/partners#request">Send a request</a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const first = r.fullName.split(" ")[0];
  const decided = r.status !== "PENDING";
  const steps = [
    { label: "Request received", note: when(r.createdAt), state: "done" },
    { label: "Isah is reading it", note: decided ? "Reviewed" : "Usually within one working day", state: decided ? "done" : "now" },
    { label: r.status === "DECLINED" ? "Decision made" : "Approved, let's talk", note: decided ? when(r.decidedAt) : "Waiting", state: decided ? "done" : "todo" },
  ];

  return (
    <>
      <Nav />
      <main className="page pst">
        <div className="container pst-box">
          <p className="pst-ref">{r.ref}</p>
          <h1>
            {r.status === "PENDING" && `Thank you, ${first}. Your request is in.`}
            {r.status === "APPROVED" && `Good news, ${first}. You're approved.`}
            {r.status === "DECLINED" && `Thank you, ${first}.`}
          </h1>
          <p className="pst-lead">
            {r.status === "PENDING" && "We'll email you the moment Isah decides. This page updates too, so you can come back to it any time."}
            {r.status === "APPROVED" && "The conversation can start now. Message Isah directly using the buttons below."}
            {r.status === "DECLINED" && "We aren't able to take this request forward at the moment. You are welcome to send a new one whenever your plans change."}
          </p>

          <ol className="pst-steps">
            {steps.map((s) => (
              <li key={s.label} className={`is-${s.state}`}>
                <i aria-hidden="true" />
                <div>
                  <strong>{s.label}</strong>
                  <span>{s.note}</span>
                </div>
              </li>
            ))}
          </ol>

          {r.ownerNote && r.status !== "PENDING" && (
            <blockquote className="pst-note">
              <span>A note from Isah</span>
              {r.ownerNote}
            </blockquote>
          )}

          {r.status === "APPROVED" && (
            <div className="pst-actions">
              <a className="btn btn-primary" href={whatsappLink(person.whatsappNumber, `Hello Isah, this is ${r.fullName}. My Istack request ${r.ref} was approved.`)} target="_blank" rel="noopener noreferrer">Message Isah on WhatsApp</a>
              <a className="btn btn-outline" href={`mailto:${person.email}?subject=${encodeURIComponent(`Request ${r.ref}`)}`}>Email Isah</a>
            </div>
          )}

          {r.status === "APPROVED" && isPartnership(r.interests) && (
            <form action={logoAction} className="pst-logo" encType="multipart/form-data">
              <h2>Send us your logo and name</h2>
              <p>If Isah chooses to feature you on the Partners page, this is what will be shown. Sending it does not list you automatically.</p>
              <input type="hidden" name="token" value={token} />
              <label htmlFor="pn">Name to show</label>
              <input id="pn" name="publicName" maxLength={120} defaultValue={r.publicName || r.organisation} />
              <label htmlFor="lg">Logo (PNG, JPG or WebP, up to 400 KB)</label>
              <input id="lg" name="logo" type="file" accept="image/png,image/jpeg,image/webp" />
              {r.logoType && <img className="pst-logo-img" src={`/api/partner/logo/${r.id}`} alt="Your current logo" />}
              {sp?.logo === "saved" && <p className="pst-ok">Saved. Thank you.</p>}
              {sp?.logo === "big" && <p className="pw-err">That file is too large. Please use one under 400 KB.</p>}
              {sp?.logo === "type" && <p className="pw-err">Please upload a PNG, JPG or WebP image.</p>}
              {sp?.logo === "empty" && <p className="pw-err">Choose a logo or enter a name first.</p>}
              <button className="btn btn-primary" type="submit">Send logo and name</button>
            </form>
          )}

          <div className="pst-summary">
            <h2>What you sent</h2>
            <dl>
              <div><dt>Organisation</dt><dd>{r.organisation}</dd></div>
              <div><dt>You need</dt><dd>{r.interests.join(", ")}</dd></div>
              {r.budget && <div><dt>Budget</dt><dd>{r.budget}</dd></div>}
              {r.timeline && <div><dt>Timeline</dt><dd>{r.timeline}</dd></div>}
            </dl>
            <p className="pst-msg">{r.message}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
