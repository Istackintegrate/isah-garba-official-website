import Logo from "./Logo";
import { company, socials } from "@/lib/istack";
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
          <a href="/gasrefil">GasRefil</a>
          <a href="/isah">Founder</a>
        </div>
        <div>
          <p className="foot-h">Connect</p>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.phoneHref}>{person.phone}</a>
          <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={socials.x} target="_blank" rel="noopener noreferrer">X (Twitter)</a>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={socials.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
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
