import Image from "next/image";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import HireForm from "./components/HireForm";
import HeroArt from "./components/HeroArt";
import { person, company, ventures, about, pillars, projects, experience, stack, hireOptions } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 300;

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Bolt() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SectionTitle({ kicker, title, center }) {
  return (
    <div className={`section-title reveal ${center ? "center" : ""}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="display">{title}</h2>
    </div>
  );
}

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function Home() {
  const posts = await getPublishedPosts(3);
  const live = projects.filter((p) => p.url.startsWith("http")).length + 1;

  return (
    <>
      <Nav />
      <Reveal />
      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eb-a">{company.eyebrowA}</span> <span className="eb-b">{company.eyebrowB}</span>
              </p>
              <h1 className="display hero-title">
                {company.headline.map((l) => (
                  <span key={l} className="line">
                    {l}
                  </span>
                ))}
                <span className="line hot">
                  <span className="hot-a">{company.headlineHot[0]}</span> <span className="hot-b">{company.headlineHot[1]}</span>
                </span>
              </h1>
              <p className="hero-sub">{company.intro}</p>
              <p className="hero-sub">{company.intro2}</p>
              <div className="cta-row">
                <a href="#work" className="btn btn-dark btn-hero">
                  See our work <Chevron />
                </a>
                <a href="#hire" className="btn btn-light btn-hero">
                  Start a project <Chevron />
                </a>
              </div>
              <ul className="badges">
                <li>
                  <Bolt /> {live} projects live
                </li>
                <li>
                  <Shield /> Founder-led · Katsina, Nigeria
                </li>
              </ul>
            </div>
            <HeroArt />
          </div>
        </section>

        {/* ───────── WHAT WE DO ───────── */}
        <section id="services" className="section">
          <div className="container">
            <SectionTitle title="What we do" center />
            <div className="pillars">
              {pillars.map((p) => (
                <article key={p.num} className="pillar reveal" style={{ "--top": p.color }}>
                  <p className="pillar-tag" style={{ color: p.color }}>
                    {p.num} · {p.tag}
                  </p>
                  <h3 className="display">{p.title}</h3>
                  <p className="muted small">{p.tagline}</p>
                  <ul>
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <a href="#hire" className="pill-btn" style={{ background: p.color }}>
                    Start a project <Chevron />
                  </a>
                  <span className="pillar-num display" aria-hidden="true">
                    {p.num}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── WORK ───────── */}
        <section id="work" className="section section-grey">
          <div className="container">
            <SectionTitle kicker="Built and shipped" title="Our work" />
            <div className="projects">
              {projects.map((p) => (
                <article key={p.name} className="project reveal">
                  <div className="project-top">
                    <span className="project-kind">{p.kind}</span>
                    <span className="live">
                      <span className="live-dot" /> Live
                    </span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.body}</p>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-foot">
                    {p.url.startsWith("http") ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="host">
                        {p.host} ↗
                      </a>
                    ) : (
                      <span className="host">{p.host}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── FOUNDER ───────── */}
        <section id="founder" className="section">
          <div className="container founder-grid">
            <div className="founder-photo reveal">
              <Image
                src={person.photo}
                alt={`Portrait of ${person.name}`}
                width={640}
                height={640}
                sizes="(max-width: 900px) 90vw, 420px"
              />
            </div>
            <div className="reveal">
              <SectionTitle kicker="Meet the founder" title={person.name} />
              <ul className="founder-roles">
                {ventures.map((v) => (
                  <li key={v.org}>
                    <strong>{v.role}</strong>, {v.org}
                  </li>
                ))}
                <li>
                  <strong>Full-stack developer</strong>: React, Next.js, Node.js, Prisma, PostgreSQL
                </li>
              </ul>
              {about.map((p, i) => (
                <p key={i} className={i === 0 ? "about-lead" : "about-p"}>
                  {p}
                </p>
              ))}
              <div className="stack-box">
                {Object.entries(stack).map(([group, items]) => (
                  <div key={group} className="stack-row">
                    <p className="stack-group">{group}</p>
                    <div className="tags">
                      {items.map((s) => (
                        <span key={s} className="tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="container">
            <h3 className="track-title display reveal">Track record</h3>
            <div className="timeline">
              {experience.map((e) => (
                <article key={e.role + e.org} className="t-item reveal">
                  <p className="t-period">{e.period}</p>
                  <div className="t-body">
                    <h4>{e.role}</h4>
                    <p className="t-org">{e.org}</p>
                    <ul>
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── BLOG ───────── */}
        {posts.length > 0 && (
          <section className="section section-grey">
            <div className="container">
              <div className="blog-head reveal">
                <div>
                  <p className="eyebrow small-eb">
                    <span className="eb-a">From</span> <span className="eb-b">the blog</span>
                  </p>
                  <h2 className="display">Latest guides</h2>
                </div>
                <a href="/blog" className="all-link">
                  All posts <Chevron />
                </a>
              </div>
              <div className="guides">
                {posts.map((p) => (
                  <a key={p.slug} href={`/blog/${p.slug}`} className="guide reveal">
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <span className="guide-meta">
                      {fmt(p.publishedAt)} · {p.readingMinutes} min read
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ───────── HIRE ───────── */}
        <section id="hire" className="section hire">
          <div className="container">
            <SectionTitle title="Got something to build?" center />
            <p className="hire-lead reveal">
              Tell us what it is. We work with businesses, schools and organisations directly, and with agencies that
              need a delivery partner. Isah reads every request and replies within 24 hours.
            </p>
            <div className="hire-grid">
              <div className="reveal">
                <HireForm options={hireOptions} email={person.email} whatsapp={person.whatsappNumber} />
              </div>
              <aside className="direct reveal">
                <p className="direct-h">Or reach us directly</p>
                <a className="direct-row" href={person.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span className="direct-k">WhatsApp</span>
                  <span>{person.phone}</span>
                </a>
                <a className="direct-row" href={`mailto:${person.email}`}>
                  <span className="direct-k">Email</span>
                  <span>{person.email}</span>
                </a>
                <a className="direct-row" href={person.phoneHref}>
                  <span className="direct-k">Call</span>
                  <span>{person.phone}</span>
                </a>
                <div className="direct-row static">
                  <span className="direct-k">Office</span>
                  <span>{person.location} · remote-friendly</span>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
