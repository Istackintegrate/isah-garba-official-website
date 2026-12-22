import { listPartnerRequests } from "@/lib/partner";
import { getPrisma } from "@/lib/prisma";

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
            <div className="admin-actions">
              <a className="btn btn-sm btn-dark" href={`/partners/review/${r.reviewToken}`}>{r.status === "PENDING" ? "review and decide" : "open"}</a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
