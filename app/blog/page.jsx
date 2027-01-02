import PostStats from "../components/PostStats";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { getPublishedPosts } from "@/lib/blog";
import BlogArt from "../components/BlogArt";

export const revalidate = 60;
export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog · Istack Integrated Solutions Ltd.",
  description: "Practical, plain-language writing on business, money, security, psychology, discipline, technology and more, from Istack Integrated Solutions in Katsina, Nigeria.",
};

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogIndex() {
  const posts = await getPublishedPosts(60);
  const [lead, ...rest] = posts;

  return (
    <>
      <Nav />
      <main className="blog-index">
        <header className="container blog-hero">
          <p className="eyebrow">
            <span className="eb-a">From</span> <span className="eb-b">the blog</span>
          </p>
          <h1 className="display">Ideas for building a better business and a better life</h1>
          <p className="blog-intro">
            Plain-language notes on business, money, security, psychology, discipline and technology, written for
            business owners, schools and young professionals in Northern Nigeria.
          </p>
        </header>

        <div className="container">
          {!lead && (
            <div className="blog-empty">
              <h2>The first guide is on its way</h2>
              <p>New posts go up after Isah reviews them. In the meantime, tell us what you&apos;d like us to write about.</p>
              <a href="/#hire" className="btn btn-dark">Suggest a topic</a>
            </div>
          )}

          {lead && (
            <a href={`/blog/${lead.slug}`} className="lead-post">
              <BlogArt post={lead} />
              <span className="post-date">{fmt(lead.publishedAt)}{lead.titleHa && <span className="lang-badge">English · Hausa</span>}</span>
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <PostStats slug={lead.slug} views={lead.views} likes={lead.likes} />
              <span className="read-link">Read the guide · {lead.readingMinutes} min</span>
            </a>
          )}

          {rest.length > 0 && (
            <ol className="post-list">
              {rest.map((p) => (
                <li key={p.slug}>
                  <a href={`/blog/${p.slug}`}>
                    <span className="post-date">{fmt(p.publishedAt)}{p.titleHa && <span className="lang-badge">English · Hausa</span>}</span>
                    <span className="post-title">{p.title}</span>
                    <span className="post-excerpt">{p.excerpt}</span>
                    <PostStats slug={p.slug} views={p.views} likes={p.likes} />
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
