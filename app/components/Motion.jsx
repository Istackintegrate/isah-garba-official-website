"use client";

import { useEffect } from "react";

// Scroll-driven polish for every page: a thin progress bar and a soft reveal for cards and headings
// that start below the fold. Nothing is hidden unless this script runs, and reduced-motion is respected.
const TARGETS = [
  ".svc", ".svc-row", ".post-card", ".product-card", ".partner-tile", ".me-card", ".stat", ".mv > *",
  ".g-step", ".g-feature", ".g-site-card", ".site-card", ".founder", ".founder-story", ".g-founder",
  ".me-timeline li", ".me-skills > *", ".g-istack-grid > *", ".g-wait", ".request-grid > *", "main h2",
].join(",");

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Count-up for numbers like "3" or "6+" once they scroll into view.
    const counters = [];
    document.querySelectorAll(".stat-value").forEach((el) => {
      const match = /^(\d+)(\D*)$/.exec(el.textContent.trim());
      if (!match || reduce) return;
      const target = Number(match[1]);
      const suffix = match[2];
      const co = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          co.disconnect();
          const start = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - start) / 1100);
            el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          el.textContent = `0${suffix}`;
          requestAnimationFrame(step);
        });
      }, { threshold: 0.6 });
      co.observe(el);
      counters.push(co);
    });

    // Soft cyan spotlight that follows the pointer across cards.
    const SPOT = ".svc, .svc-row, .product-card, .post-card, .me-card, .partner-tile, .g-feature, .g-step";
    const onPointer = (e) => {
      const card = e.target.closest && e.target.closest(SPOT);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (!reduce) document.addEventListener("pointermove", onPointer, { passive: true });

    let io;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              const el = e.target;
              setTimeout(() => { el.style.transitionDelay = ""; }, 1200); // keep hover snappy afterwards
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (el.classList.contains("reveal")) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave alone
        const i = Array.prototype.indexOf.call(el.parentElement ? el.parentElement.children : [], el);
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
        el.classList.add("reveal");
        io.observe(el);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onPointer);
      if (io) io.disconnect();
      counters.forEach((c) => c.disconnect());
      bar.remove();
    };
  }, []);
  return null;
}
