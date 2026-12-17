// Small celebration burst in the brand colours. Pure DOM, no library; skipped for reduced motion.
export function celebrate(origin) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#18b5c9", "#0e5e8c", "#062a4a", "#7fdce8", "#12a150"];
  const rect = origin && origin.getBoundingClientRect ? origin.getBoundingClientRect() : null;
  const ox = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const oy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden";
  document.body.appendChild(layer);
  for (let i = 0; i < 46; i++) {
    const p = document.createElement("i");
    const size = 6 + Math.random() * 7;
    const angle = (Math.random() * 1.1 - 1.55) * Math.PI + (Math.random() - 0.5) * 0.4; // fan upward
    const dist = 90 + Math.random() * 190;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    p.style.cssText = `position:absolute;left:${ox}px;top:${oy}px;width:${size}px;height:${size * (Math.random() > 0.5 ? 1 : 0.45)}px;background:${colors[i % colors.length]};border-radius:${Math.random() > 0.6 ? "50%" : "2px"};opacity:1;`;
    layer.appendChild(p);
    p.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx * 1.15}px,${dy + 260 + Math.random() * 120}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ],
      { duration: 1500 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" }
    );
  }
  setTimeout(() => layer.remove(), 2400);
}
