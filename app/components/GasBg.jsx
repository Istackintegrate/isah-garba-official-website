"use client";
import { useEffect, useRef } from "react";

// GasRefil hero layer: soft gas vapour rises and spreads, with tiny molecules drifting through.
// The pointer gently pushes the vapour aside.
export default function GasBg({ rgb = "16,185,129", deep = "5,150,105" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, puffs = [], mols = [], raf = 0, running = true, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const puff = (initial) => ({
      x: Math.random() * w, y: initial ? Math.random() * h : h + 40,
      r: 10 + Math.random() * 22, vy: 0.25 + Math.random() * 0.55, ph: Math.random() * 6.28, life: initial ? Math.random() : 0,
    });
    const mol = (initial) => ({
      x: Math.random() * w, y: initial ? Math.random() * h : h + 20,
      vy: 0.2 + Math.random() * 0.35, ph: Math.random() * 6.28, s: 5 + Math.random() * 4,
    });

    function size() {
      const r = parent.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(12, Math.min(34, Math.round((w * h) / 24000)));
      puffs = Array.from({ length: n }, () => puff(true));
      mols = Array.from({ length: Math.round(n / 2) }, () => mol(true));
    }
    function paint(t, move) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        if (move) {
          p.y -= p.vy; p.life += 0.0016; p.x += Math.sin(t / 1600 + p.ph) * 0.35;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 120 && d > 0) { p.x += (dx / d) * (120 - d) * 0.03; p.y += (dy / d) * (120 - d) * 0.03; }
          if (p.life >= 1 || p.y < -60) puffs[i] = puff(false);
        }
        const k = Math.sin(Math.min(1, p.life) * Math.PI);
        const r = p.r * (1 + p.life * 1.6);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, `rgba(${rgb},${0.26 * k})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      }
      for (let i = 0; i < mols.length; i++) {
        const m = mols[i];
        if (move) { m.y -= m.vy; m.x += Math.sin(t / 1100 + m.ph) * 0.4; if (m.y < -20) mols[i] = mol(false); }
        const a = 0.5 * Math.min(1, m.y / (h * 0.7));
        ctx.strokeStyle = `rgba(${deep},${a})`; ctx.fillStyle = `rgba(${deep},${a})`; ctx.lineWidth = 1.2;
        const ang = t / 2200 + m.ph, ox = Math.cos(ang) * m.s, oy = Math.sin(ang) * m.s;
        ctx.beginPath(); ctx.moveTo(m.x - ox, m.y - oy); ctx.lineTo(m.x + ox, m.y + oy); ctx.stroke();
        ctx.beginPath(); ctx.arc(m.x - ox, m.y - oy, 2.6, 0, 6.2832); ctx.fill();
        ctx.beginPath(); ctx.arc(m.x + ox, m.y + oy, 2.6, 0, 6.2832); ctx.fill();
      }
    }
    function frame(t) { if (!running) return; raf = requestAnimationFrame(frame); if (visible) paint(t, true); }
    const onMove = (e) => { const r = parent.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    const ro = new ResizeObserver(() => { size(); if (reduce) paint(0, false); });
    size(); ro.observe(parent); io.observe(parent);
    if (reduce) paint(0, false);
    else { parent.addEventListener("pointermove", onMove); parent.addEventListener("pointerleave", onLeave); raf = requestAnimationFrame(frame); }
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); parent.removeEventListener("pointermove", onMove); parent.removeEventListener("pointerleave", onLeave); };
  }, [rgb, deep]);

  return <canvas ref={ref} className="net-bg gas-bg" aria-hidden="true" />;
}
