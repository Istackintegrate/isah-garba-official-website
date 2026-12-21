"use client";
import { useEffect, useRef } from "react";

// Istack hero layer: streams of code and business tokens fall softly, and logo-style layer bars
// float upward and stack as they go. Colours come from props so each page keeps its theme.
const GLYPHS = ["0", "1", "{ }", "</>", "API", "$", "↑", "DB", "fn()", "=>", "AI", "UI", "%", "+", "ROI", "01"];
const BARS = ["24,181,201", "14,94,140", "6,42,74"];

export default function TechBg({ ink = "14,94,140", bars = BARS, glyphAlpha = 0.32, barAlpha = 0.16 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, cols = [], floaters = [], raf = 0, running = true, visible = true;
    const pick = (a) => a[Math.floor(Math.random() * a.length)];

    function size() {
      const r = parent.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 600 ? 54 : 70;
      const n = Math.floor(w / gap);
      cols = Array.from({ length: n }, (_, i) => ({
        x: gap / 2 + i * gap + (Math.random() - 0.5) * 14,
        y: Math.random() * h,
        v: 0.5 + Math.random() * 0.9,
        len: 5 + Math.floor(Math.random() * 5),
        g: Array.from({ length: 12 }, () => pick(GLYPHS)),
      }));
      const fc = w < 600 ? 5 : 9;
      floaters = Array.from({ length: fc }, () => spawn(true));
    }
    function spawn(initial) {
      const bw = 56 + Math.random() * 80;
      return { x: Math.random() * w, y: initial ? Math.random() * h : h + 30, w: bw, h: 12 + Math.random() * 8, v: 0.18 + Math.random() * 0.3, c: pick(bars), ph: Math.random() * 6.28 };
    }
    function rr(x, y, bw, bh, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + bw, y, x + bw, y + bh, r); ctx.arcTo(x + bw, y + bh, x, y + bh, r);
      ctx.arcTo(x, y + bh, x, y, r); ctx.arcTo(x, y, x + bw, y, r); ctx.closePath();
    }
    function paint(t, move) {
      ctx.clearRect(0, 0, w, h);
      ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      ctx.textAlign = "center";
      for (const c of cols) {
        if (move) { c.y += c.v; if (c.y - c.len * 18 > h) { c.y = -10; c.g[Math.floor(Math.random() * c.g.length)] = pick(GLYPHS); } }
        for (let k = 0; k < c.len; k++) {
          const a = glyphAlpha * (1 - k / c.len);
          ctx.fillStyle = `rgba(${ink},${k === 0 ? Math.min(0.7, a * 1.9) : a})`;
          ctx.fillText(c.g[k % c.g.length], c.x, c.y - k * 18);
        }
      }
      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i];
        if (move) { f.y -= f.v; f.x += Math.sin(t / 1800 + f.ph) * 0.12; if (f.y < -40) floaters[i] = spawn(false); }
        const fade = Math.max(0, Math.min(1, f.y / (h * 0.8)));
        ctx.fillStyle = `rgba(${f.c},${barAlpha * (0.5 + fade)})`;
        rr(f.x - f.w / 2, f.y, f.w, f.h, f.h / 2); ctx.fill();
      }
    }
    function frame(t) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (visible) paint(t, true);
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    const ro = new ResizeObserver(() => { size(); if (reduce) paint(0, false); });
    size(); ro.observe(parent); io.observe(parent);
    if (reduce) paint(0, false); else raf = requestAnimationFrame(frame);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [ink, bars, glyphAlpha, barAlpha]);

  return <canvas ref={ref} className="net-bg tech-bg" aria-hidden="true" />;
}
