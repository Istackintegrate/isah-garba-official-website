import Image from "next/image";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import HireForm from "./components/HireForm";
import { person, ventures, about, pillars, projects, experience, stack, hireOptions } from "@/lib/content";

function Arrow() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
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

export default function Home() {
  const year = new Date().getFullYear();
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
              <p className="kicker grad-text">From idea to production</p>
              <h1 className="display hero-title">
                Full-stack
                <br />
                software
                <br />
                <span className="grad-text">that works.</span>
              </h1>
              <p className="hero-sub">
                I&apos;m <strong>{person.name}</strong>, founder of {person.company} I build web apps end to end:
                interfaces, APIs, databases and deployment.
              </p>
              <p className="hero-sub muted">
                Available for freelance projects, contracts and full-time roles. Tell me what you need and I&apos;ll
                reply within a day.
              </p>
              <div className="cta-row">
                <a href="#hire" className="btn btn-dark">
                  Hire me <Arrow />
                </a>
                <a href="#work" className="btn btn-light">
                  See my work <Arrow />
                </a>
              </div>
              <div className="badges">
                <span className="badge">
                  <span className="live-dot" /> {live} projects live
                </span>
                {ventures.map((v) => (
                  <span key={v.org} className="badge">
                    {v.role} · {v.org}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <div className="device">
                <div className="device-bar">
                  <span />
                  <span />
                  <span />
                  <em>istack · profile</em>
                </div>
                <div className="device-body">
                  <div className="portrait">
                    <Image
                      src={person.photo}
                      alt={`Portrait of ${person.name}`}
                      width={640}
                      height={640}
                      priority
                      sizes="(max-width: 900px) 60vw, 300px"
                    />
                  </div>
                  <div className="device-side">
                    <p className="mono tiny muted">ROLE</p>
                    <p className="side-strong">{person.title}</p>
                    <p className="mono tiny muted">BASED IN</p>
                    <p className="side-strong">{person.location}</p>
                    <div className="bars" aria-hidden="true">
                      {[38, 52, 46, 64, 58, 76, 70, 92].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} className={i === 7 ? "hot" : ""} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="float-card api mono" aria-hidden="true">
                <span className="m">POST</span> /api/projects <span className="ok">201</span>
              </div>
              <div className="float-card db mono" aria-hidden="true">
                <svg width="16" height="18" viewBox="0 0 18 20">
                  <ellipse cx="9" cy="4" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M1 4v12c0 1.7 3.6 3 8 3s8-1.3 8-3V4M1 10c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                postgres · prisma
              </div>

              <div className="layer-line mono">
                <span>Frontend</span>
                <span>Backend</span>
                <span>Data</span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── WHAT I DO ───────── */}
        <section id="services" className="section">
          <div className="container">
            <SectionTitle title="What I do" center />
            <div className="pillars">
              {pillars.map((p) => (
                <article key={p.num} className="pillar reveal" style={{ "--top": p.color }}>
                  <p className="mono tiny pillar-tag" style={{ color: p.color }}>
                    {p.num} · {p.tag.toUpperCase()}
                  </p>
                  <h3 className="display">{p.title}</h3>
                  <p className="muted small">{p.tagline}</p>
                  <ul>
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <a href="#hire" className="pill-btn" style={{ background: p.color }}>
                    Start a project <Arrow />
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
            <SectionTitle kicker="Built & shipped" title="My work" />
            <div className="projects">
              {projects.map((p) => (
                <article key={p.name} className="project reveal">
                  <div className="project-top">
                    <span className="mono tiny muted">{p.kind.toUpperCase()}</span>
                    <span className="live mono tiny">
                      <span className="live-dot" /> LIVE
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
            <p className="center-link reveal">
              <a href="#hire">
                Want something like this? Let&apos;s talk <Arrow />
              </a>
            </p>
          </div>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section id="about" className="section">
          <div className="container about-grid">
            <div className="reveal">
              <SectionTitle kicker="About" title="Engineer. Founder. Operator." />
              {about.map((p, i) => (
                <p key={i} className={i === 0 ? "about-lead" : "about-p"}>
                  {p}
                </p>
              ))}
            </div>
            <div className="stack-box reveal">
              <p className="mono tiny muted">TOOLKIT</p>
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
              <div className="stack-row">
                <p className="stack-group">Languages</p>
                <div className="tags">
                  <span className="tag">English · fluent</span>
                  <span className="tag">Hausa · fluent</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="experience" className="section section-grey">
          <div className="container">
            <SectionTitle kicker="Track record" title="Experience" />
            <div className="timeline">
              {experience.map((e) => (
                <article key={e.role + e.org} className="t-item reveal">
                  <p className="t-period mono tiny">{e.period}</p>
                  <div className="t-body">
                    <h3>{e.role}</h3>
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

        {/* ───────── HIRE ───────── */}
        <section id="hire" className="section hire">
          <div className="container">
            <SectionTitle title="Got something to build?" center />
            <p className="hire-lead reveal">
              A project, a contract or a full-time role: send the details below and they land straight in my inbox. I
              reply within 24 hours.
            </p>
            <div className="hire-grid">
              <div className="reveal">
                <HireForm options={hireOptions} email={person.email} whatsapp={person.whatsappNumber} />
              </div>
              <aside className="direct reveal">
                <p className="mono tiny muted">OR REACH ME DIRECTLY</p>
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
                  <span className="direct-k">Based in</span>
                  <span>{person.location} · works remotely</span>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <p className="logo-word display">
              ISTACK<span className="grad-text">.</span>
            </p>
            <p className="footer-blurb">
              {person.company} builds full-stack web products, data systems and digital services in Katsina, for
              clients anywhere.
            </p>
          </div>
          <div>
            <p className="foot-h">Navigate</p>
            <a href="#services">What I do</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
          </div>
          <div>
            <p className="foot-h">Services</p>
            <a href="#hire">Websites</a>
            <a href="#hire">Web apps & SaaS</a>
            <a href="#hire">Backend & APIs</a>
            <a href="#hire">Data & reporting</a>
          </div>
          <div>
            <p className="foot-h">Contact</p>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={person.phoneHref}>{person.phone}</a>
            <a href="#hire">Start a project</a>
          </div>
        </div>
        <div className="container footer-bottom mono tiny">
          <span>
            © {year} {person.name} · {person.company} · {person.location}
          </span>
          <span className="grad-text">FROM IDEA TO PRODUCTION</span>
        </div>
      </footer>
    </>
  );
}
