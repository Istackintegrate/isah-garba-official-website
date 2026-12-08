"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["What I do", "#services"],
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo" onClick={close} aria-label="Isah Garba Isah, home">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff3d2e" />
                <stop offset="1" stopColor="#ffb800" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="6" height="26" fill="url(#lg)" />
            <rect x="13" y="3" width="16" height="6" fill="#0b0b0c" />
            <rect x="13" y="13" width="16" height="6" fill="#0b0b0c" />
            <rect x="13" y="23" width="16" height="6" fill="#0b0b0c" />
          </svg>
          <span className="logo-word display">ISAH GARBA</span>
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
          <a href="#hire" className="btn btn-dark btn-sm" onClick={close}>
            Hire me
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
