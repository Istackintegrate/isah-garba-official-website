import { getPrisma } from "@/lib/prisma";
import { emailConfigured } from "@/lib/email";
import { APPROVER_EMAIL, siteUrl } from "@/lib/site";
import { BLOG_MODEL } from "@/lib/ai";
import { generateAction, decideAction, resendAction, deleteAction } from "./actions";
import GenerateButton from "./GenerateButton";

export const dynamic = "force-dynamic";
export const maxDuration = 300;
export const metadata = { title: "Blog writer · Istack admin", robots: { index: false, follow: false } };

const when = (d) => (d ? new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" }) : "");

export default async function AdminBlog({ searchParams }) {
  const sp = await searchParams;
  const prisma = getPrisma();
  const posts = prisma ? await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" }, take: 100 }) : [];
  const pending = posts.filter((p) => p.status === "PENDING");
  const others = posts.filter((p) => p.status !== "PENDING");

  return (
    <main className="admin container">
      <div className="admin-head">
        <h1 className="display">Blog writer</h1>
        <nav className="admin-tabs">
          <a href="/admin">Inbox</a>
          <a href="/admin/blog" className="active">Blog</a>
        </nav>
      </div>

      {!prisma && (
        <p className="admin-warn">No database connected. In Vercel, open the project → Storage → connect a Neon database, then redeploy.</p>
      )}
      {!emailConfigured() && (
        <p className="admin-warn">
          Approval emails are off because RESEND_API_KEY isn&apos;t set. Drafts still appear below, and you can approve them here.
        </p>
      )}
      {sp?.msg && <p className="admin-note">{sp.msg}</p>}

      <section className="writer-card">
        <h2>Write a new draft</h2>
        <p className="muted">
          The writer drafts a post and emails it to {APPROVER_EMAIL}. Nothing goes live until you press Publish. It also
          writes one draft by itself every morning at 8am.
        </p>
        <form action={generateAction} className="writer-form">
          <label className="field">
            <span>Topic (optional)</span>
            <input name="topic" maxLength={300} placeholder="For example: why a school in Katsina needs an online results portal" />
          </label>
          <GenerateButton />
        </form>
        <p className="tiny-note">Writer: Neon AI gateway (fallback: Vercel AI Gateway, {BLOG_MODEL})</p>
      </section>

      <section className="connector-card">
        <h2>Claude connector (MCP)</h2>
        <p className="muted">
          Manage the blog from any Claude chat: ask Claude to write a post, list drafts or edit one. Drafts still come to
          your email for approval; Claude can&apos;t publish.
        </p>
        {process.env.MCP_SECRET ? (
          <>
            <code className="connector-url">{`${siteUrl()}/api/mcp/${process.env.MCP_SECRET}`}</code>
            <ol>
              <li>In Claude, open Settings → Connectors → Add custom connector.</li>
              <li>Name it &ldquo;Istack blog&rdquo; and paste the URL above. Leave the OAuth fields empty.</li>
              <li>Keep this URL private: anyone with it can submit drafts.</li>
            </ol>
          </>
        ) : (
          <p className="admin-warn">MCP_SECRET isn&apos;t set, so the connector is off.</p>
        )}
      </section>

      <h2 className="admin-sub">Waiting for approval ({pending.length})</h2>
      {pending.length === 0 && <p className="muted">No drafts are waiting.</p>}
      <div className="admin-list">
        {pending.map((p) => (
          <PostRow key={p.id} p={p} />
        ))}
      </div>

      <h2 className="admin-sub">Published and rejected</h2>
      {others.length === 0 && <p className="muted">Nothing here yet.</p>}
      <div className="admin-list">
        {others.map((p) => (
          <PostRow key={p.id} p={p} />
        ))}
      </div>
    </main>
  );
}

function PostRow({ p }) {
  return (
    <article className={`admin-msg post-${p.status.toLowerCase()}`}>
      <div className="admin-meta">
        <span className={`status-pill s-${p.status.toLowerCase()}`}>{p.status.toLowerCase()}</span>
        <span className="muted">{when(p.publishedAt || p.createdAt)}</span>
      </div>
      <h3>{p.title}</h3>
      <p className="muted">{p.excerpt}</p>
      {p.status === "PENDING" && (
        <p className="tiny-note">
          {p.emailSent ? "Approval email sent." : `Approval email not sent${p.emailError ? `: ${p.emailError}` : "."}`}
        </p>
      )}
      <div className="admin-actions">
        <a className="btn btn-sm btn-light" href={`/blog/review/${p.reviewToken}`}>Read draft</a>
        {p.status !== "PUBLISHED" && (
          <form action={decideAction}>
            <input type="hidden" name="id" value={p.id} />
            <input type="hidden" name="decision" value="publish" />
            <button className="btn btn-sm btn-dark">Publish</button>
          </form>
        )}
        {p.status === "PUBLISHED" && (
          <>
            <a className="btn btn-sm btn-light" href={`/blog/${p.slug}`}>View live</a>
            <form action={decideAction}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="decision" value="reject" />
              <button className="btn btn-sm btn-light">Unpublish</button>
            </form>
          </>
        )}
        {p.status === "PENDING" && (
          <>
            <form action={decideAction}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="decision" value="reject" />
              <button className="btn btn-sm btn-light">Reject</button>
            </form>
            <form action={resendAction}>
              <input type="hidden" name="id" value={p.id} />
              <button className="btn btn-sm btn-light">Resend email</button>
            </form>
          </>
        )}
        <form action={deleteAction}>
          <input type="hidden" name="id" value={p.id} />
          <button className="btn btn-sm btn-danger">Delete</button>
        </form>
      </div>
    </article>
  );
}
