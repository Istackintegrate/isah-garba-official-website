import Image from "next/image";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import HireForm from "./components/HireForm";
import { Rosette, LatticeDefs } from "./components/Arewa";
import { person, ventures, offer, services, sectors, steps, reasons, projects, hireOptions } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 300;

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Heading({ kicker, title, lead, center, light }) {
  return (
    <div className={`heading reveal ${center ? "center" : ""} ${light ? "light" : ""}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="display">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export default async function Home() {
  const posts = await getPublishedPosts(3);

  return (
    <>
      <Nav />
      <Reveal />
      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <svg className="hero-lattice" width="100%" height="100%" aria-hidden="true">
            <LatticeDefs id="hero-lattice" color="#c8962e" opacity={0.13} />
            <rect width="100%" height="100%" fill="url(#hero-lattice)" />
          </svg>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Istack Integrated Solutions Ltd.</p>
              <h1 className="display hero-title">{offer.headline}</h1>
              <p className="hero-sub">{offer.intro}</p>
              <div className="cta-row">
                <a href="#contact" className="btn btn-gold">
                  Request a proposal
                </a>
                <a href="#services" className="btn btn-outline-light">
                  Explore our services
                </a>
              </div>
              <p className="hero-place">{offer.place}</p>
            </div>

            <div className="hero-gate" aria-hidden="true">
              <div className="gate">
                <div className="gate-inner">
                  <svg className="gate-lattice" width="100%" height="100%">
                    <LatticeDefs id="gate-lattice" color="#c8962e" opacity={0.42} />
                    <rect width="100%" height="100%" fill="url(#gate-lattice)" />
                  </svg>
                  <Rosette size={210} stroke="#e7c77d" width={1.4} className="gate-rosette" />
                </div>
              </div>
              <ul className="gate-points">
                <li>Websites</li>
                <li>Software</li>
                <li>Data</li>
                <li>Training</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── SERVICES ───────── */}
        <section id="services" className="section">
          <div className="container">
            <Heading
              kicker="What we offer"
              title="Services built around your organisation"
              lead="Whether you need a website this month or a complete management system this year, we handle the design, build, training and support."
            />
            <div className="services">
              {services.map((s) => (
                <article key={s.title} className="service reveal">
                  <Rosette size={34} stroke="#c8962e" width={3} className="service-mark" />
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul>
                    {s.gets.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="services-cta reveal">
              Not sure which service fits? <a href="#contact">Tell us what you need</a> and we&apos;ll advise.
            </p>
          </div>
        </section>

        {/* ───────── SECTORS ───────── */}
        <section id="sectors" className="section section-sand">
          <div className="container sectors-grid">
            <Heading
              kicker="Who we serve"
              title="Made for the organisations that keep the North running"
              lead="We understand the realities here: mobile-first users, patchy data, power interruptions and the need for systems that simply work."
            />
            <div className="sectors">
              {sectors.map((s) => (
                <div key={s.name} className="sector reveal">
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── PROCESS ───────── */}
        <section id="process" className="section">
          <div className="container">
            <Heading kicker="How we work" title="A clear process from first call to launch" center />
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className="step reveal">
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── WHY ───────── */}
        <section className="section section-indigo">
          <svg className="indigo-lattice" width="100%" height="100%" aria-hidden="true">
            <LatticeDefs id="why-lattice" color="#c8962e" opacity={0.1} />
            <rect width="100%" height="100%" fill="url(#why-lattice)" />
          </svg>
          <div className="container why-grid">
            <Heading kicker="Why Istack" title="A partner you can reach, and rely on" light />
            <div className="reasons">
              {reasons.map((r) => (
                <div key={r.title} className="reason reveal">
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── WORK ───────── */}
        <section id="work" className="section">
          <div className="container">
            <Heading
              kicker="Our work"
              title="Products we have built and run"
              lead="We build for clients, and we also run our own products, so we know what it takes to keep a system working every day."
            />
            <div className="projects">
              {projects
                .filter((p) => p.url.startsWith("http"))
                .map((p) => (
                  <article key={p.name} className="project reveal">
                    <p className="project-kind">
                      {p.kind} <span className="live">Live</span>
                    </p>
                    <h3>{p.name}</h3>
                    <p className="project-body">{p.body}</p>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      Visit {p.host}
                    </a>
                  </article>
                ))}
            </div>
          </div>
        </section>

        {/* ───────── LEADERSHIP ───────── */}
        <section id="leadership" className="section section-sand">
          <div className="container lead-grid">
            <div className="arch-photo reveal">
              <Image
                src={person.photo}
                alt={`Portrait of ${person.name}, founder of Istack Integrated Solutions`}
                width={640}
                height={640}
                sizes="(max-width: 900px) 80vw, 380px"
              />
            </div>
            <div className="reveal">
              <Heading kicker="Leadership" title={person.name} />
              <p className="lead-role">Founder, Istack Integrated Solutions Ltd.</p>
              <p className="about-p">
                Isah founded Istack to give organisations in Northern Nigeria a dependable local partner for their
                digital work. He is a full-stack developer who builds complete systems, from the screens people use to
                the databases behind them.
              </p>
              <p className="about-p">
                He is also co-founder and Chief Operating Officer of Gradepy Technologies Ltd., and Technology &amp;
                Digital Services Officer at Katsina Digital Innovation Hub. His field work as a data validator on a
                public-health survey shapes Istack&apos;s care for accurate, well-handled information.
              </p>
              <ul className="credentials">
                {ventures.map((v) => (
                  <li key={v.org}>
                    {v.role}, {v.org}
                  </li>
                ))}
                <li>Technology &amp; Digital Services Officer, Katsina Digital Innovation Hub</li>
                <li>B.Sc. Biochemistry, Federal University Dutsin-Ma</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── INSIGHTS ───────── */}
        <section id="insights" className="section">
          <div className="container">
            <div className="insights-head">
              <Heading
                kicker="Insights"
                title="Practical guides from our team"
                lead="Plain-language advice on websites, software, data and going digital, written for organisations in Northern Nigeria."
              />
              <a href="/blog" className="text-link">
                Visit the blog
              </a>
            </div>
            {posts.length > 0 ? (
              <div className="insights">
                {posts.map((p) => (
                  <a key={p.slug} href={`/blog/${p.slug}`} className="insight reveal">
                    <span className="insight-date">{fmt(p.publishedAt)}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                  </a>
                ))}
              </div>
            ) : (
              <div className="insights-empty reveal">
                <Rosette size={56} stroke="#c8962e" width={2} />
                <div>
                  <h3>Our first guides are being prepared</h3>
                  <p>
                    New articles are reviewed by our founder before they go live. Is there a question you&apos;d like us to
                    answer? <a href="#contact">Suggest a topic</a>.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section contact">
          <div className="container contact-grid">
            <div className="reveal">
              <Heading
                kicker="Request a proposal"
                title="Tell us about your project"
                lead="Share a few details and we'll reply within one working day with next steps, and a proposal if it's a good fit."
              />
              <div className="contact-direct">
                <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span>WhatsApp</span>
                  {person.phone}
                </a>
                <a href={`mailto:${person.email}`}>
                  <span>Email</span>
                  {person.email}
                </a>
                <a href={person.phoneHref}>
                  <span>Phone</span>
                  {person.phone}
                </a>
                <p>
                  <span>Office</span>
                  Katsina, Katsina State, Nigeria
                </p>
              </div>
            </div>
            <div className="reveal">
              <HireForm options={hireOptions} email={person.email} whatsapp={person.whatsappNumber} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
