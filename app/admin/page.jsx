import { getPrisma } from "@/lib/prisma";
import { setStatus, deleteMessage } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inbox · Istack admin", robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }) {
  const prisma = getPrisma();
  const params = await searchParams;
  const filter = ["NEW", "READ", "ARCHIVED"].includes(params?.status) ? params.status : undefined;

  if (!prisma) {
    return (
      <main className="admin container">
        <h1>Inbox</h1>
        <p className="muted">No database connected yet. Connect a Neon database to this project in Vercel → Storage, then redeploy.</p>
      </main>
    );
  }

  const subscribers = await prisma.subscriber.findMany({ orderBy: { createdAt: "desc" }, take: 500 }).catch(() => []);
  const [gasTotal, istackTotal] = await Promise.all([
    prisma.subscriber.count({ where: { source: "gasrefil" } }).catch(() => 0),
    prisma.subscriber.count({ where: { source: { not: "gasrefil" } } }).catch(() => 0),
  ]);
  const gasList = subscribers.filter((x) => x.source === "gasrefil");
  const [messages, counts] = await Promise.all([
    prisma.contactMessage.findMany({ where: filter ? { status: filter } : undefined, orderBy: { createdAt: "desc" }, take: 200 }),
    prisma.contactMessage.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const count = (s) => counts.find((c) => c.status === s)?._count._all ?? 0;

  return (
    <main className="admin container">
      <div className="admin-head">
        <h1>
          <span className="accent mono">~/</span>inbox
        </h1>
        <nav className="admin-tabs mono">
          <a href="/admin/visitors">visitors →</a>
          <a href="/admin/partners">partner requests →</a>
          <a href="/admin/blog">blog writer →</a>
          <a href="/admin" className={!filter ? "active" : ""}>all</a>
          <a href="/admin?status=NEW" className={filter === "NEW" ? "active" : ""}>new ({count("NEW")})</a>
          <a href="/admin?status=READ" className={filter === "READ" ? "active" : ""}>read ({count("READ")})</a>
          <a href="/admin?status=ARCHIVED" className={filter === "ARCHIVED" ? "active" : ""}>archived ({count("ARCHIVED")})</a>
        </nav>
      </div>
      <section className="gas-card">
        <div className="gas-top">
          <div>
            <p className="gas-label">GasRefil early access</p>
            <p className="gas-num">{gasTotal}</p>
            <p className="gas-sub">{gasTotal === 1 ? "person is" : "people are"} waiting for the product</p>
          </div>
          <span className="gas-pill">{gasList.filter((x) => Date.now() - new Date(x.createdAt).getTime() < 7 * 864e5).length} this week</span>
        </div>
        {gasList.length === 0 ? (
          <p className="tiny-note">No GasRefil sign-ups yet.</p>
        ) : (
          <ul className="gas-list">
            {gasList.map((x) => (
              <li key={x.id || x.email}>
                <span className="gas-avatar">{x.email.charAt(0).toUpperCase()}</span>
                <span className="gas-email">{x.email}{x.city ? <small className="gas-city">{x.city}</small> : null}</span>
                <span className="gas-date">{new Date(x.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <details className="writer-card">
        <summary>
          <strong>Istack newsletter subscribers ({istackTotal})</strong>
        </summary>
        <p className="tiny-note">{subscribers.filter((x) => x.source !== "gasrefil").map((x) => x.email).join(", ") || "No subscribers yet."}</p>
      </details>
      {messages.length === 0 && <p className="muted">No messages here yet.</p>}
      <div className="admin-list">
        {messages.map((m) => (
          <article key={m.id} className={`admin-msg ${m.status === "NEW" ? "is-new" : ""}`}>
            <div className="admin-meta mono">
              <span className="accent">{m.status}</span>
              <span className="muted">{new Date(m.createdAt).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}</span>
            </div>
            <h3>{m.subject || "(no subject)"}</h3>
            <p className="muted">
              {m.name} · <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || "your message"))}`}>{m.email}</a>
            </p>
            <div className="admin-facts mono">
              {m.service && <span>need: {m.service}</span>}
              {m.budget && <span>budget: {m.budget}</span>}
              {m.timeline && <span>timeline: {m.timeline}</span>}
              {m.company && <span>company: {m.company}</span>}
              {m.phone && (
                <span>
                  phone: <a href={`https://wa.me/${m.phone.replace(/[^0-9]/g, "").replace(/^0/, "234")}`}>{m.phone}</a>
                </span>
              )}
            </div>
            <p className="admin-body">{m.message}</p>
            <div className="admin-actions">
              {m.status !== "READ" && (
                <form action={setStatus}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="status" value="READ" />
                  <button className="btn btn-sm btn-ghost">mark read</button>
                </form>
              )}
              {m.status !== "ARCHIVED" && (
                <form action={setStatus}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="status" value="ARCHIVED" />
                  <button className="btn btn-sm btn-ghost">archive</button>
                </form>
              )}
              <form action={deleteMessage}>
                <input type="hidden" name="id" value={m.id} />
                <button className="btn btn-sm btn-danger">delete</button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
