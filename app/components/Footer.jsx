import Logo from "./Logo";
import { company } from "@/lib/istack";
import { person } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-tag">{company.tagline}</p>
          <p className="footer-addr">Katsina, Katsina State, Nigeria</p>
        </div>
        <div>
          <p className="foot-h">Navigation</p>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/blog">Blog</a>
          <a href="/partners">Partners</a>
          <a href="https://codelab-academy.vercel.app" target="_blank" rel="noopener noreferrer">Academy</a>
          <a href="https://gasrefil.vercel.app" target="_blank" rel="noopener noreferrer">GasRefil</a>
          <a href="/isah">Founder</a>
        </div>
        <div>
          <p className="foot-h">Connect</p>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.phoneHref}>{person.phone}</a>
          <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={company.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Istack Integrated Solutions Ltd. All rights reserved.</span>
        <span className="footer-legal">
          <a href="/privacy">Privacy Policy</a>
          <a href="/privacy#terms">Terms of Service</a>
        </span>
      </div>
    </footer>
  );
}
