import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { getPublishedPost, ensureHausa } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";
import { person } from "@/lib/content";
import BlogArt from "../../components/BlogArt";
import PostEngage from "../../components/PostEngage";
import { after } from "next/server";
import PostLanguage from "../../components/PostLanguage";

export const revalidate = 60;
export const maxDuration = 120;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Post not found · Istack" };
  return {
    title: `${post.title} · Istack blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: "/og-istack.png", width: 1200, height: 630, alt: "Istack Integrated Solutions Ltd." }],
    },
    twitter: { card: "summary_large_image", images: ["/og-istack.png"] },
  };
}

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  if (!post.contentHa) after(() => ensureHausa(post.id));

  return (
    <>
      <Nav />
      <main className="article-wrap">
        <article className="article container">
          <a href="/blog" className="back-link">← All guides</a>
          <PostLanguage
            shared={
              <>
                <PostEngage slug={post.slug} views={post.views} likes={post.likes} />
                <BlogArt post={post} />
              </>
            }
            en={{
              title: post.title,
              excerpt: post.excerpt,
              meta: `Istack Integrated Solutions · ${fmt(post.publishedAt)} · ${post.readingMinutes} min read`,
              html: renderMarkdown(post.content),
            }}
            ha={
              post.contentHa
                ? {
                    title: post.titleHa || post.title,
                    excerpt: post.excerptHa || post.excerpt,
                    meta: `Istack Integrated Solutions · ${fmt(post.publishedAt)} · minti ${post.readingMinutes} na karatu`,
                    html: renderMarkdown(post.contentHa),
                  }
                : null
            }
          />
          <PostEngage slug={post.slug} views={post.views} likes={post.likes} variant="card" />
          {post.tags?.length > 0 && (
            <div className="tags article-tags">
              {post.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          )}
          <aside className="article-cta">
            <h2>Need this built for your organisation?</h2>
            <p>Istack designs and builds websites, web apps and data systems. Tell us what you need.</p>
            <div className="cta-row">
              <a href="/#hire" className="btn btn-dark">Start a project</a>
              <a href={person.whatsapp} className="btn btn-light" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
