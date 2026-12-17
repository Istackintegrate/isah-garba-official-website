import { getPrisma } from "@/lib/prisma";
import BlogArt from "../../../components/BlogArt";
import { renderMarkdown } from "@/lib/markdown";
import { reviewAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Review draft · Istack", robots: { index: false, follow: false } };

// Opened from the approval email. Following the link changes nothing; only the
// buttons do, so email scanners that preview links can't publish a post.
export default async function ReviewPage({ params, searchParams }) {
  const { token } = await params;
  const sp = await searchParams;
  const prisma = getPrisma();
  const post = prisma ? await prisma.blogPost.findUnique({ where: { reviewToken: token } }) : null;

  if (!post) {
    return (
      <main className="review container">
        <h1 className="review-h">This review link isn&apos;t valid</h1>
        <p className="muted">The draft may have been deleted. Open the blog admin to see all drafts.</p>
        <a className="btn btn-light" href="/admin/blog">Open blog admin</a>
      </main>
    );
  }

  const wantsReject = sp?.decision === "reject";

  return (
    <main className="review">
      <div className={`review-bar status-${post.status.toLowerCase()}`}>
        <div className="container review-bar-inner">
          {post.status === "PENDING" && (
            <>
              <p>
                {wantsReject ? "Reject this draft? It won't be published." : "This draft is waiting for your approval. Read it, then publish or reject."}
              </p>
              <div className="review-actions">
                <form action={reviewAction}>
                  <input type="hidden" name="token" value={token} />
                  <input type="hidden" name="decision" value="reject" />
                  <button className={`btn ${wantsReject ? "btn-danger-solid" : "btn-light"}`}>Reject draft</button>
                </form>
                <form action={reviewAction}>
                  <input type="hidden" name="token" value={token} />
                  <input type="hidden" name="decision" value="publish" />
                  <button className="btn btn-dark">Publish now</button>
                </form>
              </div>
            </>
          )}
          {post.status === "PUBLISHED" && (
            <>
              <p>Published. It&apos;s live on the blog now.</p>
              <a className="btn btn-dark" href={`/blog/${post.slug}`}>View live post</a>
            </>
          )}
          {post.status === "REJECTED" && (
            <>
              <p>Rejected. This draft stays private.</p>
              <form action={reviewAction}>
                <input type="hidden" name="token" value={token} />
                <input type="hidden" name="decision" value="publish" />
                <button className="btn btn-light">Publish it anyway</button>
              </form>
            </>
          )}
        </div>
      </div>

      <article className="article container">
        <p className="article-meta">
          Draft written {new Date(post.createdAt).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}
          {post.topic ? ` · topic: ${post.topic}` : " · topic chosen by the writer"}
        </p>
        <h1 className="article-title">{post.title}</h1>
        <p className="article-dek">{post.excerpt}</p>
        <BlogArt post={post} />
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
      </article>
    </main>
  );
}
