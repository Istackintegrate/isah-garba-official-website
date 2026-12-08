"use client";

import { useEffect, useState } from "react";
import LogoMark from "./Logo";

const LINKS = [
  ["What we do", "/#services"],
  ["Our work", "/#work"],
  ["Founder", "/#founder"],
  ["Blog", "/blog"],
  ["Contact", "/#hire"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header className="nav">
      <div className="container nav-inner">
        <a href="/" className="logo" onClick={close} aria-label="Istack Integrated Solutions, home">
          <LogoMark />
          <span className="logo-word display">ISTACK</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="/#hire" className="btn btn-dark btn-sm">
            Start a project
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
            <a key={href} href={href} onClick={close} tabIndex={open ? 0 : -1} className="display">
              {label}
            </a>
          ))}
          <a href="/#hire" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-dark btn-block">
            Start a project
          </a>
          <p className="menu-foot">Istack Integrated Solutions Ltd. · Katsina, Nigeria</p>
        </nav>
      </div>
    </>
  );
}
