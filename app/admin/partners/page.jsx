import { listPartnerRequests } from "@/lib/partner";
import { getPrisma } from "@/lib/prisma";
import { setListing, deletePartner } from "./actions";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Partner requests · Istack admin", robots: { index: false, follow: false } };

const FILTERS = ["PENDING", "APPROVED", "DECLINED"];

export default async function AdminPartners({ searchParams }) {
  const sp = await searchParams;
  const filter = FILTERS.includes(sp?.status) ? sp.status : undefined;
  const rows = getPrisma() ? await listPartnerRequests(filter).catch(() => []) : [];
  return (
    <main className="admin container">
      <div className="admin-head">
        <h1><span className="accent mono">~/</span>partner requests</h1>
        <nav className="admin-tabs mono">
          <a href="/admin">inbox →</a>
          <a href="/admin/partners" className={!filter ? "active" : ""}>all</a>
          {FILTERS.map((f) => (
            <a key={f} href={`/admin/partners?status=${f}`} className={filter === f ? "active" : ""}>{f.toLowerCase()}</a>
          ))}
        </nav>
      </div>
      {rows.length === 0 && <p className="muted">No requests here yet.</p>}
      <div className="admin-list">
        {rows.map((r) => (
          <article key={r.id} className={`admin-msg ${r.status === "PENDING" ? "is-new" : ""}`}>
            <div className="admin-meta mono">
              <span className="accent">{r.status}</span>
              <span className="muted">{r.ref} · {new Date(r.createdAt).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}</span>
            </div>
            <h3>{r.organisation}</h3>
            <p className="muted">{r.fullName} · <a href={`mailto:${r.email}`}>{r.email}</a> · {r.phone}</p>
            <div className="admin-facts mono">
              <span>needs: {r.interests.join(", ")}</span>
              {r.budget && <span>budget: {r.budget}</span>}
              {r.timeline && <span>timeline: {r.timeline}</span>}
            </div>
            <p className="admin-body">{r.message}</p>
            <div className="pa-foot">
              <div className="pa-status">
                {r.status === "APPROVED" && r.interests.includes("Partnership") && (
                  <span className={`pa-chip ${r.showPublic ? "is-live" : "is-off"}`}>
                    <i aria-hidden="true" />
                    {r.showPublic ? "Showing on Partners page" : "Not on Partners page"}
                  </span>
                )}
                {r.status === "APPROVED" && !r.interests.includes("Partnership") && (
                  <span className="pa-chip is-off">Client request, not listed publicly</span>
                )}
                {r.logoType && (
                  <span className="pa-logo">
                    <img src={`/admin/partners/logo/${r.id}`} alt={`${r.publicName || r.organisation} logo`} />
                    <span>
                      <b>Logo received</b>
                      {r.publicName && <small>Shown as {r.publicName}</small>}
                    </span>
                  </span>
                )}
              </div>
              <div className="admin-actions">
                {r.status === "APPROVED" && r.interests.includes("Partnership") && (
                  <form action={setListing}>
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="show" value={r.showPublic ? "0" : "1"} />
                    <button className={`btn btn-sm ${r.showPublic ? "btn-outline" : "btn-cyan"}`}>
                      {r.showPublic ? "Hide from Partners page" : "Show on Partners page"}
                    </button>
                  </form>
                )}
                <a className="btn btn-sm btn-dark" href={`/partners/review/${r.reviewToken}`}>{r.status === "PENDING" ? "Review and decide" : "Open"}</a>
                <DeleteButton id={r.id} name={r.organisation} action={deletePartner} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
