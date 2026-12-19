import Image from "next/image";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Label from "../components/Label";
import { company, founder, socials } from "@/lib/istack";
import { person } from "@/lib/content";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About us · Istack Integrated Solutions Ltd.",
  description: "Istack Integrated Solutions is a Nigerian technology company in Katsina building websites, software, data systems and digital products.",
};

export default function About() {
  return (
    <>
      <Nav />
      <main className="page">
        <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
        <section className="page-hero">
          <div className="container">
            <p className="crumb">
              <a href="/">Home</a> / About us
            </p>
            <h1>{company.aboutTitle}</h1>
            {company.aboutText.map((t) => (
              <p key={t} className="page-intro">
                {t}
              </p>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="container mv">
            <div className="mv-card">
              <h3>Our mission</h3>
              <p>{company.mission}</p>
            </div>
            <div className="mv-card">
              <h3>Our vision</h3>
              <p>{company.vision}</p>
            </div>
          </div>
        </section>

        <section id="founder" className="section section-soft">
          <div className="container founder-story">
            <div className="founder-photo big">
              <Image src={person.photo} alt={`${founder.name}, ${founder.role}`} width={640} height={640} sizes="(max-width: 900px) 90vw, 420px" />
            </div>
            <div>
              <Label>The founder</Label>
              <h2 className="founder-name">{founder.name}</h2>
              <p className="founder-role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
              <a href={founder.site} className="site-card">
                <span>{founder.name}: personal website</span>
                <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="social-links">
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn</a>
                <a href={socials.x} target="_blank" rel="noopener noreferrer">X (Twitter)</a>
                <a href={socials.facebook} target="_blank" rel="noopener noreferrer me">Facebook</a>
                <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container cta-band">
            <h2>Want to build something with us?</h2>
            <p>We partner with businesses, schools and organisations across Nigeria.</p>
            <a href="/partners#request" className="btn btn-cyan">
              Request a partnership
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
