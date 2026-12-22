import { findByReviewToken } from "@/lib/partner";
import { validToken, whatsappLink, isPartnership } from "@/lib/partner-rules";
import { decideAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Review partnership request · Istack", robots: { index: false, follow: false } };

const when = (d) => new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" });

// Opened from the email. Opening the link changes nothing; only the buttons do,
// so email scanners that preview links can't approve or decline anything.
export default async function ReviewRequest({ params, searchParams }) {
  const { token } = await params;
  const sp = await searchParams;
  const r = validToken(token) ? await findByReviewToken(token).catch(() => null) : null;

  if (!r) {
    return (
      <main className="pr-wrap container">
        <h1 className="pr-h">This review link isn&apos;t valid</h1>
        <p className="muted">The request may have been removed. Open the admin inbox to see all requests.</p>
        <a className="btn btn-dark" href="/admin/partners">Open partner requests</a>
      </main>
    );
  }

  const leaning = sp?.decision === "decline" ? "decline" : "approve";
  const facts = [
    ["Organisation", `${r.organisation} · ${r.orgType}`],
    ["Location", r.location],
    ["Website", r.website],
    ["Needs", r.interests.join(", ")],
    ["Budget", r.budget],
    ["Timeline", r.timeline],
    ["Found us via", r.heardFrom],
  ].filter(([, v]) => v);

  return (
    <main className="pr-wrap container">
      <div className={`pr-banner is-${r.status.toLowerCase()}`}>
        <div>
          <span className="pr-ref">{r.ref}</span>
          <strong>
            {r.status === "PENDING" && "Waiting for your decision"}
            {r.status === "APPROVED" && "Approved"}
            {r.status === "DECLINED" && "Declined"}
          </strong>
          <span className="muted"> · received {when(r.createdAt)}{r.decidedAt ? ` · decided ${when(r.decidedAt)}` : ""}</span>
        </div>
        {sp?.done && sp.done !== "missing" && <p className="pr-flash">Saved. {sp.done === "approved" ? "They have been emailed with your contact details." : "They have been emailed politely."}</p>}
      </div>

      <h1 className="pr-h">{r.fullName}</h1>
      <p className="pr-sub">{r.role ? `${r.role}, ` : ""}{r.organisation}</p>

      <div className="pr-contact">
        <a className="btn btn-light btn-sm" href={`mailto:${r.email}`}>{r.email}</a>
        <a className="btn btn-light btn-sm" href={`tel:${r.phone}`}>{r.phone}</a>
        <a className="btn btn-light btn-sm" href={whatsappLink(r.phone, `Hello ${r.fullName.split(" ")[0]}, this is Isah from Istack.`)} target="_blank" rel="noopener noreferrer">WhatsApp them</a>
      </div>

      <dl className="pr-facts">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className="pr-h2">Their message</h2>
      <p className="pr-msg">{r.message}</p>

      <form action={decideAction} className="pr-decide">
        <input type="hidden" name="token" value={token} />
        <label htmlFor="note">Note to {r.fullName.split(" ")[0]} (optional, included in their email)</label>
        <textarea id="note" name="note" rows={4} maxLength={1000} defaultValue={r.ownerNote || ""} placeholder={leaning === "decline" ? "A kind word or a suggestion for where else to look." : "For example: Thursday afternoon works for a call. Please send any documents you already have."} />
        {isPartnership(r.interests) ? (
          <label className="pr-public">
          <input type="checkbox" name="showPublic" defaultChecked={r.showPublic} />
          <span>Also show them on the public Partners page. Leave this unticked unless you want them listed. You can switch it on or off later from the partner requests list.</span>
        </label>
        ) : (
          <p className="tiny-note">This is a client request, not a partnership, so it can never appear on the Partners page.</p>
        )}
        <div className="pr-buttons">
          <button className="btn btn-light" name="decision" value="decline">Decline politely</button>
          <button className="btn btn-dark" name="decision" value="approve">Approve and start the conversation</button>
        </div>
        <p className="tiny-note">Approving emails them your WhatsApp and email. Declining sends a polite no. Neither happens until you press a button.</p>
      </form>
    </main>
  );
}
