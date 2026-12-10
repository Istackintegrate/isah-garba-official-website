"use client";

import { useEffect, useState } from "react";
import { GasMark } from "./GasLogo";

const LINKS = [
  ["How it works", "#how"],
  ["Features", "#features"],
  ["For business", "#business"],
  ["Founder", "#founder"],
  ["Built by Istack", "#istack"],
];

export default function GasNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className="g-nav">
        <div className="container g-nav-inner">
          <a href="#top" className="g-brand" onClick={close} aria-label="GasRefil home">
            <GasMark size={38} />
            <span>
              Gas<span className="g-em">Refil</span>
            </span>
          </a>
          <nav className="g-links" aria-label="Main">
            {LINKS.map(([l, h]) => (
              <a key={h} href={h}>{l}</a>
            ))}
            <a href="#waitlist" className="g-btn g-btn-sm">Get early access</a>
          </nav>
          <button className={`burger ${open ? "open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`menu-overlay ${open ? "open" : ""}`} aria-hidden={!open}>
        <nav className="container menu-links" aria-label="Mobile">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} onClick={close} tabIndex={open ? 0 : -1}>{l}</a>
          ))}
          <a href="#waitlist" onClick={close} tabIndex={open ? 0 : -1} className="g-btn g-btn-block">Get early access</a>
        </nav>
      </div>
    </>
  );
}
