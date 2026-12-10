"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const LINKS = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["Partners", "/partners"],
  ["Academy", "https://codelab-academy.vercel.app"],
  ["GasRefil", "https://gasrefil.vercel.app"],
  ["Founder", "/isah"],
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const ext = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

  return (
    <>
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="/" onClick={close} aria-label="Istack Integrated Solutions, home">
            <Logo />
          </a>
          <nav className="nav-links" aria-label="Main">
            {LINKS.map(([label, href]) => (
              <a key={label} href={href} {...ext(href)}>
                {label}
              </a>
            ))}
          </nav>
          <a href="/partners#request" className="btn btn-primary btn-sm nav-cta">
            Partner With Us
          </a>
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
            <a key={label} href={href} onClick={close} tabIndex={open ? 0 : -1} {...ext(href)}>
              {label}
              {href.startsWith("http") && <span aria-hidden="true">↗</span>}
            </a>
          ))}
          <a href="/partners#request" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-primary btn-block">
            Partner With Us
          </a>
        </nav>
      </div>
    </>
  );
}
