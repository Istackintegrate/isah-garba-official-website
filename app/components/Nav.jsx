"use client";

import { useEffect, useState } from "react";
import LogoMark from "./Logo";

const LINKS = [
  ["Services", "/#services"],
  ["Who we serve", "/#sectors"],
  ["How we work", "/#process"],
  ["Our work", "/#work"],
  ["About", "/#leadership"],
  ["Insights", "/blog"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <div className="container nav-inner">
          <a href="/" className="brand" onClick={close} aria-label="Istack Integrated Solutions, home">
            <LogoMark />
            <span className="brand-text">
              <span className="brand-name">Istack</span>
              <span className="brand-sub">Integrated Solutions Ltd.</span>
            </span>
          </a>
          <nav className="nav-links" aria-label="Main">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="/#contact" className="btn btn-gold btn-sm">
              Request a proposal
            </a>
          </nav>
          <button
            className={`burger ${open ? "open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`menu-overlay ${open ? "open" : ""}`} aria-hidden={!open}>
        <nav className="container menu-links" aria-label="Mobile">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={close} tabIndex={open ? 0 : -1}>
              {label}
            </a>
          ))}
          <a href="/#contact" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-gold btn-block">
            Request a proposal
          </a>
          <p className="menu-foot">Katsina, Nigeria · English and Hausa</p>
        </nav>
      </div>
    </>
  );
}
