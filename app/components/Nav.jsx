"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["about", "#about"],
  ["istack", "#istack"],
  ["experience", "#experience"],
  ["stack", "#stack"],
  ["contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">i/</span>
          <span className="logo-text">
            istack<span className="accent">://</span>isah
          </span>
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <span className="nav-num">0{i + 1}.</span>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-sm btn-primary nav-cta" onClick={() => setOpen(false)}>
            hire_me()
          </a>
        </nav>
        <button
          className={`burger ${open ? "open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
