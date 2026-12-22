import PostStats from "./components/PostStats";
import Image from "next/image";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Label from "./components/Label";
import Reveal from "./components/Reveal";
import NetworkBg from "./components/NetworkBg";
import TechBg from "./components/TechBg";
import StackBuild from "./components/StackBuild";
import BlogArt from "./components/BlogArt";
import NewsletterForm from "./components/NewsletterForm";
import { FlowMark } from "./components/Logo";
import { listPublicPartners } from "@/lib/partner";
import { company, badges, coreServices, network, products, founder } from "@/lib/istack";
import { person } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

export const revalidate = 60;

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#e3f6f9" />
      <path d="M5.5 9.2l2.2 2.2 4.8-4.8" fill="none" stroke="#0e5e8c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function Home() {
  const posts = await getPublishedPosts(3);
  const { gasrefil, codelab, qrvault, climasense, hydrocore } = products;
  const approved = await listPublicPartners().catch(() => []);
  // Partners you have switched on in the admin appear beside the fixed network logos.
  const items = [
    ...network.map((n) => ({ name: n.name, logo: n.logo, w: n.w, h: n.h })),
    ...approved.map((a) => ({ name: a.publicName || a.organisation, logo: a.logoType ? `/api/partner/logo/${a.id}` : null, own: true })),
  ];

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Nav />
      <Reveal />
      <main>
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <NetworkBg />
          <TechBg />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="pill">
                <span className="pill-dot" /> Software · Systems · Data · Training
              </p>
              <h1 className="hero-title">{company.heroTitle}</h1>
              <p className="hero-text">{company.heroText}</p>
              <div className="cta-row">
                <a href="#services" className="btn btn-primary">
                  Explore Our Solutions <Arrow />
                </a>
                <a href="/about" className="btn btn-outline">
                  Learn More
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="orbit" aria-hidden="true">
                <span className="orbit-chip oc-1"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg></span>
                <span className="orbit-chip oc-2"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span>
                <span className="orbit-chip oc-3"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 9 10-5 10 5-10 5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/></svg></span>
                <span className="orbit-chip oc-4"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.700.600 1 1.300 1 2.100h5c0-.800.300-1.500 1-2.100A6 6 0 0 0 12 3z"/></svg></span>
                <span className="orbit-chip oc-5"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.500 5-2c.700-.800.700-2.100-.100-2.900a2.100 2.100 0 0 0-2.900-.100zM12 15l-3-3a22 22 0 0 1 2-3.900A12.900 12.900 0 0 1 22 2c0 2.700-.800 7.500-6 11a22 22 0 0 1-4 2zM9 12H4s.600-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.600 4-2c1.100-1.600 0-5 0-5"/></svg></span>
              </div>
              <StackBuild />
            <div className="hero-card">
              <div className="hero-card-top">
                <FlowMark size={54} />
                <div>
                  <p className="hc-count">6 core services</p>
                  <p className="hc-sub">One accountable team</p>
                </div>
              </div>
              <div className="hc-tags">
                {coreServices.map((s) => (
                  <span key={s.cat}>{s.cat}</span>
                ))}
              </div>
              <div className="hc-badges">
                {badges.map((b) => (
                  <div key={b} className="hc-badge">
                    <Check />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* ───────── SERVICES ───────── */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <Label>What we do</Label>
                <h2>Our Services</h2>
              </div>
              <a href="/services" className="link-arrow">
                View All Services <Arrow />
              </a>
            </div>
            <div className="services-grid">
              {coreServices.map((s) => (
                <article key={s.num} className="svc reveal">
                  <div className="svc-top">
                    <span className="svc-num">{s.num}</span>
                    <span className="svc-cat">{s.cat}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section className="section section-soft">
          <div className="container about-grid about-solo">
            <div className="reveal">
              <Label>Who we are</Label>
              <h2>About Istack</h2>
              <p className="lead">{company.aboutText[0]}</p>
              <a href="/about" className="btn btn-outline">
                Our Story
              </a>
            </div>
          </div>
        </section>

        {/* ───────── PARTNERS ───────── */}
        <section className="section section-tight">
          <div className="container">
            <div className="section-head">
              <div>
                <Label>Our network</Label>
                <h2>Partners and connections</h2>
              </div>
              <a href="/partners" className="link-arrow">
                Become a partner <Arrow />
              </a>
            </div>
          </div>
          <div className="marquee" aria-label="Organisations in our network">
            <div className="marquee-track">
              {[...items, ...items, ...items, ...items].map((n, i) => (
                <span key={i} className="partner-chip" aria-hidden={i >= items.length}>
                  {n.logo ? (
                    <img className={n.own ? "partner-own" : undefined} src={n.logo} alt={i < items.length ? `${n.name} logo` : ""} width={n.w} height={n.h} loading="lazy" />
                  ) : (
                    <b className="partner-initials" aria-hidden="true">{n.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}</b>
                  )}
                  {(!n.logo || n.own) && <span className="partner-chip-name">{n.name}</span>}
                  <span className="sr-only">{n.name}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── GASREFIL (product) ───────── */}
        <section className="section">
          <div className="container product product-dark reveal">
            <div className="product-copy">
              <p className="live-badge">
                {gasrefil.badge} <span className="live">Live</span>
              </p>
              <h2>{gasrefil.name}</h2>
              <p>{gasrefil.text}</p>
              <ul className="ticks">
                {gasrefil.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href="https://gasrefil.ng" className="btn btn-cyan">
                Learn about GasRefil <Arrow />
              </a>
            </div>
            <div className="product-visual" aria-hidden="true">
              <div className="phone">
                <p className="ph-label">Cylinder level</p>
                <div className="gauge">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#e6eef3" strokeWidth="12" />
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#18b5c9" strokeWidth="12" strokeDasharray="75 302" strokeLinecap="round" transform="rotate(-90 60 60)" />
                  </svg>
                  <span>25%</span>
                </div>
                <p className="ph-alert">Running low: refill soon</p>
                <span className="ph-btn">Order refill</span>
                <div className="ph-row">
                  <span>Agent on the way</span>
                  <strong>12 min</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── ACADEMY + QRVAULT ───────── */}
        <section className="section section-soft">
          <div className="container duo">
            <article className="product-card reveal">
              <p className="live-badge">
                {codelab.badge} <span className="live">Live</span>
              </p>
              <h3>{codelab.name}</h3>
              <p>{codelab.text}</p>
              <ul className="ticks">
                {codelab.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href={codelab.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Visit {codelab.name} <Arrow />
              </a>
            </article>
            <article className="product-card reveal">
              <p className="live-badge">
                {qrvault.badge} <span className="live">Live</span>
              </p>
              <h3>{qrvault.name}</h3>
              <p>{qrvault.text}</p>
              <ul className="ticks">
                {qrvault.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href={qrvault.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Visit {qrvault.name} <Arrow />
              </a>
            </article>
            <article className="product-card reveal">
              <p className="live-badge">
                {climasense.badge} <span className="live">Live</span>
              </p>
              <h3>{climasense.name}</h3>
              <p>{climasense.text}</p>
              <ul className="ticks">
                {climasense.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href={climasense.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Visit {climasense.name} <Arrow />
              </a>
            </article>
            <article className="product-card reveal">
              <p className="live-badge">
                {hydrocore.badge} <span className="live">Live</span>
              </p>
              <h3>{hydrocore.name}</h3>
              <p>{hydrocore.text}</p>
              <ul className="ticks">
                {hydrocore.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href={hydrocore.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Visit {hydrocore.name} <Arrow />
              </a>
            </article>
          </div>
        </section>

        {/* ───────── FOUNDER ───────── */}
        <section className="section">
          <div className="container founder reveal">
            <div className="founder-photo">
              <Image src={person.photo} alt={`${founder.name}, ${founder.role}`} width={640} height={640} sizes="(max-width: 900px) 70vw, 300px" />
            </div>
            <div>
              <Label>Meet the founder</Label>
              <h2>{founder.name}</h2>
              <p className="founder-role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
              <div className="cta-row">
                <a href="/about#founder" className="btn btn-outline">
                  Read the story
                </a>
                <a href={founder.site} className="btn btn-primary">
                  Visit Isah&apos;s site <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── BLOG ───────── */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <div>
                <Label>Insights</Label>
                <h2>From the blog</h2>
              </div>
              <a href="/blog" className="link-arrow">
                All posts <Arrow />
              </a>
            </div>
            {posts.length > 0 ? (
              <div className="posts">
                {posts.map((p) => (
                  <a key={p.slug} href={`/blog/${p.slug}`} className="post-card reveal">
                    <BlogArt post={p} />
                    <span className="post-date">{fmt(p.publishedAt)}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <PostStats slug={p.slug} views={p.views} likes={p.likes} />
                    <span className="link-arrow small">
                      Read more <Arrow />
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="posts-empty">
                <h3>Our first articles are on the way</h3>
                <p>Practical writing on business, money, security, psychology, discipline and technology for people and organisations in Nigeria. Subscribe below to get it first.</p>
              </div>
            )}
          </div>
        </section>

        {/* ───────── NEWSLETTER ───────── */}
        <section className="section">
          <div className="container newsletter reveal">
            <div>
              <h2>Stay Updated</h2>
              <p>Get updates, insights and product releases from Istack, straight to your inbox. No spam.</p>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
