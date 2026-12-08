import Image from "next/image";
import Nav from "./components/Nav";
import Terminal from "./components/Terminal";
import Reveal from "./components/Reveal";
import ContactForm from "./components/ContactForm";
import {
  person,
  profile,
  facts,
  services,
  experience,
  skills,
  competencies,
  education,
  interests,
} from "@/lib/content";

function SectionHead({ index, path, title, lead }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">
        <span className="accent">{index}</span> <span className="muted">~/</span>
        {path}
      </p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Nav />
      <Reveal />
      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="status-pill">
                <span className="pulse" /> available for projects · {person.location.split(",")[0]}, NG
              </p>
              <p className="eyebrow mono">
                <span className="accent">&gt;</span> {person.company}
              </p>
              <h1 className="hero-title">
                {person.name.split(" ").slice(0, 2).join(" ")}
                <br />
                <span className="grad">{person.name.split(" ").slice(2).join(" ")}</span>
                <span className="cursor-block" aria-hidden="true" />
              </h1>
              <p className="hero-sub">
                {person.title}. I design and build web interfaces, keep data clean and trustworthy, and help
                teams put digital tools to work.
              </p>
              <div className="role-row">
                {person.roles.map((r) => (
                  <span key={r} className="chip">
                    {r}
                  </span>
                ))}
              </div>
              <div className="cta-row">
                <a href="#contact" className="btn btn-primary">
                  start_a_project() <span aria-hidden="true">→</span>
                </a>
                <a href="#experience" className="btn btn-ghost">
                  view_experience
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="photo-frame">
                <span className="corner tl" />
                <span className="corner tr" />
                <span className="corner bl" />
                <span className="corner br" />
                <div className="photo-inner">
                  <Image
                    src={person.photo}
                    alt={`Portrait of ${person.name}`}
                    width={640}
                    height={640}
                    priority
                    sizes="(max-width: 900px) 80vw, 420px"
                  />
                  <div className="scanline" aria-hidden="true" />
                </div>
                <div className="photo-tag mono">
                  <span className="accent">id:</span> {person.handle} <span className="muted">· verified</span>
                </div>
              </div>
              <Terminal />
            </div>
          </div>
        </section>

        {/* ───────── TICKER ───────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...competencies, ...competencies].map((c, i) => (
              <span key={i}>
                <span className="accent">◆</span> {c}
              </span>
            ))}
          </div>
        </div>

        {/* ───────── ABOUT ───────── */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead index="01" path="about" title="Biochemist by training. Builder by practice." />
            <div className="about-grid">
              <div className="about-copy reveal">
                {profile.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="code-card reveal">
                <div className="code-bar mono">
                  <span>profile.json</span>
                  <span className="muted">utf-8</span>
                </div>
                <pre className="code mono">
                  <span className="muted">{"{"}</span>
                  {"\n"}
                  {facts.map((f, i) => (
                    <span key={f.k}>
                      {"  "}
                      <span className="k">&quot;{f.k}&quot;</span>
                      <span className="muted">: </span>
                      <span className="s">&quot;{f.v}&quot;</span>
                      {i < facts.length - 1 ? <span className="muted">,</span> : null}
                      {"\n"}
                    </span>
                  ))}
                  <span className="muted">{"}"}</span>
                </pre>
                <div className="interests">
                  <p className="mono small muted">// interests</p>
                  <ul>
                    {interests.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── ISTACK ───────── */}
        <section id="istack" className="section section-alt">
          <div className="container">
            <SectionHead
              index="02"
              path="istack"
              title={person.company}
              lead="Technology, data and digital services under one stack: from the interface people touch to the data that drives decisions."
            />
            <div className="services">
              {services.map((s) => (
                <article key={s.code} className="service reveal">
                  <div className="service-top mono">
                    <span className="accent">{s.code}</span>
                    <span className="muted">{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="service-line" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="experience" className="section">
          <div className="container">
            <SectionHead index="03" path="experience" title="git log --career" />
            <ol className="log">
              {experience.map((e) => (
                <li key={e.hash} className="log-item reveal">
                  <div className="log-node" aria-hidden="true" />
                  <div className="log-meta mono">
                    <span className="hash">commit {e.hash}</span>
                    {e.current && <span className="head">(HEAD → present)</span>}
                    <span className="muted">{e.period}</span>
                  </div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── STACK ───────── */}
        <section id="stack" className="section section-alt">
          <div className="container">
            <SectionHead index="04" path="stack" title="The toolkit" lead="What I reach for, grouped by the problems it solves." />
            <div className="stack-grid">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="stack-card reveal">
                  <p className="mono stack-title">
                    <span className="accent">import</span> {group}
                  </p>
                  <div className="stack-items">
                    {items.map((i) => (
                      <span key={i} className="chip chip-outline">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="edu reveal">
              <p className="mono eyebrow">
                <span className="accent">$</span> cat education.log
              </p>
              <div className="edu-list">
                {education.map((e) => (
                  <div key={e.school} className="edu-row">
                    <span className="mono muted edu-period">{e.period}</span>
                    <div>
                      <p className="edu-award">{e.award}</p>
                      <p className="muted">{e.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section">
          <div className="container contact-grid">
            <div className="reveal">
              <SectionHead index="05" path="contact" title="Got something to build?" />
              <p className="lead">
                Websites, interfaces, data collection or a digital project that needs an extra pair of hands: send a
                message and I&apos;ll reply.
              </p>
              <ul className="contact-list mono">
                <li>
                  <span className="muted">email</span>
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                </li>
                <li>
                  <span className="muted">phone</span>
                  <a href={person.phoneHref}>{person.phone}</a>
                </li>
                <li>
                  <span className="muted">whatsapp</span>
                  <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
                    chat on WhatsApp ↗
                  </a>
                </li>
                <li>
                  <span className="muted">base</span>
                  <span>{person.location}</span>
                </li>
              </ul>
            </div>
            <div className="reveal">
              <ContactForm email={person.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner mono">
          <span>
            © {year} {person.name} · {person.company}
          </span>
          <span className="muted">
            built with next.js · deployed on vercel <span className="accent">●</span> all systems normal
          </span>
        </div>
      </footer>
    </>
  );
}
