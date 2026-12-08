import LogoMark from "./Logo";
import { person, company } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="/" className="logo footer-logo">
            <LogoMark />
            <span className="logo-word display">ISTACK</span>
          </a>
          <p className="footer-blurb">{company.blurb}</p>
        </div>
        <div>
          <p className="foot-h">Company</p>
          <a href="/#founder">Founder</a>
          <a href="/#work">Our work</a>
          <a href="/blog">Blog</a>
          <a href="/#hire">Contact</a>
        </div>
        <div>
          <p className="foot-h">What we do</p>
          <a href="/#services">Websites</a>
          <a href="/#services">Web apps & backend</a>
          <a href="/#services">Data & reporting</a>
          <a href="/#services">ICT training</a>
        </div>
        <div>
          <p className="foot-h">Reach us</p>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={person.phoneHref}>{person.phone}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {year} {company.name} · Katsina, Northern Nigeria
        </span>
        <span className="footer-tag">From idea to product</span>
      </div>
    </footer>
  );
}
