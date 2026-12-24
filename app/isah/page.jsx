import Image from "next/image";
import { FlowMark } from "../components/Logo";
import NetworkBg from "../components/NetworkBg";
import TechBg from "../components/TechBg";
import { person, experience, stack } from "@/lib/content";
import { products, company, socials } from "@/lib/istack";
import { JsonLd, personJsonLd, profilePageJsonLd, faqJsonLd, isahFaq } from "@/lib/seo";

export const metadata = {
  title: "Isah Garba Isah (Isah Garba) · Full-stack developer, founder of Istack Integrated Solutions",
  alternates: { canonical: "/isah" },
  openGraph: {
    title: "Isah Garba Isah · Full-stack developer and founder",
    description: "Full-stack developer in Katsina, Nigeria. Founder of Istack Integrated Solutions Ltd. and GasRefil, co-founder & COO of Gradepy Technologies Ltd.",
    type: "profile",
    images: [{ url: "/og-istack.png", width: 1200, height: 630, alt: "Istack Integrated Solutions Ltd." }],
  },
  description:
    "Personal website of Isah Garba Isah: full-stack developer, founder of Istack Integrated Solutions Ltd. and co-founder & COO of Gradepy Technologies Ltd., based in Katsina, Nigeria.",
};

const work = [
  { ...products.gasrefil, role: "Product build" },
  { ...products.codelab, role: "Full-stack build" },
  { ...products.qrvault, role: "Full-stack build" },
  { ...products.climasense, role: "Full-stack build" },
  { ...products.hydrocore, role: "Full-stack build" },
  { name: "Istack company website", text: "Istack's company website, with a database-backed enquiry inbox, an AI-assisted blog with email approval, and a Claude connector.", role: "Design and full-stack build" },
];

export default function IsahSite() {
  return (
    <div className="me">
      <JsonLd data={personJsonLd()} />
      <JsonLd data={profilePageJsonLd()} />
      <JsonLd data={faqJsonLd(isahFaq)} />
      <header className="me-nav">
        <div className="container me-nav-inner">
          <a href="/isah" className="me-brand">
            Isah Garba Isah
          </a>
          <nav className="me-links" aria-label="Personal site">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <a href="/" className="me-istack">
              <FlowMark size={18} light /> Istack ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="me-hero">
          <NetworkBg dot="255,255,255" line="24,181,201" dotAlpha={0.5} lineAlpha={0.35} />
          <TechBg ink="127,220,232" bars={["24,181,201","127,220,232","255,255,255"]} glyphAlpha={0.28} barAlpha={0.12} />
          <div className="container me-hero-grid">
            <div>
              <p className="me-hello">Hello, I&apos;m</p>
              <h1>Isah Garba Isah</h1>
              <p className="me-aka">Also known as Isah Garba · Katsina, Nigeria</p>
              <p className="me-roles">Full-stack developer · Founder, Istack Integrated Solutions &amp; GasRefil · Co-founder &amp; COO, Gradepy Technologies</p>
              <p className="me-intro">
                I build complete web products, from the interface people use to the APIs, databases and deployment behind
                it. I&apos;m based in Katsina, Nigeria, and I work with businesses, schools and organisations that want
                technology that simply works.
              </p>
              <div className="cta-row">
                <a href="/partners#request" className="btn btn-cyan">Work with me</a>
                <a href="#work" className="btn btn-ghost">See my work</a>
              </div>
            </div>
            <div className="me-photo">
              <Image src={person.photo} alt="Portrait of Isah Garba Isah" width={640} height={640} priority sizes="(max-width: 900px) 70vw, 380px" />
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container me-about">
            <h2>About me</h2>
            <div>
              <p>
                I trained as a biochemist at Federal University Dutsin-Ma, and that habit of careful, evidence-first work
                shapes how I build software. Today I run Istack Integrated Solutions, co-lead operations at Gradepy
                Technologies, and support digital services and training at Katsina Digital Innovation Hub.
              </p>
              <p>
                My work spans full-stack development with React, Next.js, Node.js, Prisma and PostgreSQL, UI/UX design,
                field data collection and validation, and ICT training in English and Hausa.
              </p>
            </div>
          </div>
        </section>

        <section id="work" className="section section-soft">
          <div className="container">
            <h2 className="me-h2">Selected work</h2>
            <div className="me-work">
              {work.map((w) => {
                const inner = (
                  <>
                    <p className="me-card-role">{w.role}</p>
                    <h3>{w.name}</h3>
                    <p>{w.text}</p>
                    <span className="me-card-go" aria-hidden="true">Open project &rarr;</span>
                  </>
                );
                const ext = w.url && w.url.startsWith("http");
                return (
                  <a
                    key={w.name}
                    className="me-card me-card-click"
                    href={w.url || "/"}
                    aria-label={`Open ${w.name}`}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <h2 className="me-h2">Experience</h2>
            <ol className="me-timeline">
              {experience.map((e) => (
                <li key={e.role + e.org}>
                  <span className="me-period">{e.period}</span>
                  <div>
                    <h3>{e.role}</h3>
                    <p className="me-org">{e.org}</p>
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <h2 className="me-h2">Skills and tools</h2>
            <div className="me-skills">
              {Object.entries(stack).map(([group, items]) => (
                <div key={group}>
                  <h3>{group}</h3>
                  <p>{items.join(" · ")}</p>
                </div>
              ))}
              <div>
                <h3>Education</h3>
                <p>B.Sc. Biochemistry, Federal University Dutsin-Ma (2020 – 2024) · NYSC (2026)</p>
              </div>
            </div>
          </div>
        </section>

        <section id="who" className="section section-soft">
          <div className="container">
            <h2 className="me-h2">Who is Isah Garba Isah?</h2>
            <div className="me-faq">
              {isahFaq.map((f) => (
                <div key={f.q} className="me-faq-item">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="find-me" className="section">
          <div className="container">
            <h2 className="me-h2">Find me online</h2>
            <div className="me-find">
              <img className="me-find-photo" src="/isah-garba.webp" alt="Isah Garba Isah, full-stack developer and founder of Istack Integrated Solutions, Katsina" width="160" height="160" loading="lazy" />
              <div>
                <p className="me-find-name">Isah Garba Isah</p>
                <p className="me-find-sub">Full-stack developer · Founder, Istack Integrated Solutions Ltd. · Katsina, Nigeria</p>
                <ul className="me-find-list">
                  <li><span>LinkedIn</span><a href={socials.linkedin} target="_blank" rel="noopener noreferrer me">linkedin.com/in/isah-garba-9a5b12324</a></li>
                  <li><span>Instagram</span><a href={socials.instagram} target="_blank" rel="noopener noreferrer me">@istackintegrate</a></li>
                  <li><span>X</span><a href={socials.x} target="_blank" rel="noopener noreferrer me">@istackintegrate</a></li>
                  <li><span>TikTok</span><a href={socials.tiktok} target="_blank" rel="noopener noreferrer me">@theistack</a></li>
                  <li><span>Facebook</span><a href={socials.facebook} target="_blank" rel="noopener noreferrer me">Isah Garba</a></li>
                  <li><span>GitHub</span><a href={socials.github} target="_blank" rel="noopener noreferrer me">github.com/Istackintegrate</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="me-contact">
          <div className="container">
            <h2>Let&apos;s build something useful</h2>
            <p>For projects, collaborations or speaking, reach me directly. For company work, you can also go through Istack.</p>
            <div className="me-contact-links">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {person.phone}</a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn</a>
              <a href={socials.facebook} target="_blank" rel="noopener noreferrer me">Facebook</a>
              <a href={socials.x} target="_blank" rel="noopener noreferrer">X (Twitter)</a>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="/partners#request">Request a project via Istack</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="me-foot">
        <div className="container me-foot-inner">
          <span>© {new Date().getFullYear()} Isah Garba Isah</span>
          <a href="/">Istack Integrated Solutions Ltd. ↗</a>
        </div>
      </footer>
    </div>
  );
}
