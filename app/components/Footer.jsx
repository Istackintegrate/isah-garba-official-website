import LogoMark from "./Logo";
import { LatticeBand } from "./Arewa";
import { person } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <LatticeBand id="foot-band" height={30} color="#c8962e" opacity={0.5} />
      <div className="container footer-grid">
        <div>
          <a href="/" className="brand brand-light">
            <LogoMark />
            <span className="brand-text">
              <span className="brand-name">Istack</span>
              <span className="brand-sub">Integrated Solutions Ltd.</span>
            </span>
          </a>
          <p className="footer-blurb">
            Websites, software, data systems and ICT training for businesses, schools and institutions. Rooted in
            Katsina, working across Nigeria.
          </p>
        </div>
        <div>
          <p className="foot-h">Services</p>
          <a href="/#services">Websites</a>
          <a href="/#services">Custom software</a>
          <a href="/#services">Management systems</a>
          <a href="/#services">Data and reporting</a>
          <a href="/#services">ICT training</a>
        </div>
        <div>
          <p className="foot-h">Company</p>
          <a href="/#leadership">About Istack</a>
          <a href="/#work">Our work</a>
          <a href="/#process">How we work</a>
          <a href="/blog">Insights</a>
        </div>
        <div>
          <p className="foot-h">Contact</p>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.phoneHref}>{person.phone}</a>
          <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <span className="foot-addr">Katsina, Katsina State, Nigeria</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Istack Integrated Solutions Ltd. All rights reserved.</span>
        <span>Founded by {person.name}</span>
      </div>
    </footer>
  );
}
