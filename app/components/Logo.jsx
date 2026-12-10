// Istack "Flow" mark: three interlocking layers.
export function FlowMark({ size = 36, light = false, tones }) {
  const [top, mid, low] = tones || ["#18b5c9", light ? "#c3cad4" : "#0e5e8c", light ? "#6c8193" : "#062a4a"];
  return (
    <svg width={size} height={Math.round(size * 0.79)} viewBox="0 0 490 385" aria-hidden="true">
      <rect x="123" y="0" width="367" height="105" rx="52.5" fill={top} />
      <rect x="0" y="140" width="490" height="105" rx="52.5" fill={mid} />
      <rect x="0" y="280" width="367" height="105" rx="52.5" fill={low} />
    </svg>
  );
}

export default function Logo({ light = false, size = 38 }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`}>
      <FlowMark size={size} light={light} />
      <span className="logo-text">
        <span className="logo-word">Istack</span>
        <span className="logo-sub">Integrated Solutions</span>
      </span>
    </span>
  );
}
