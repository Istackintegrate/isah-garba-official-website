// Motifs inspired by zanen gida, the carved wall art of Hausa houses:
// an eight-petal rosette and a diamond lattice.

export function Rosette({ size = 120, stroke = "currentColor", width = 1.6, className = "" }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round">
        <circle cx="60" cy="60" r="55" />
        <circle cx="60" cy="60" r="48" strokeDasharray="2 5" />
        {angles.map((a) => (
          <path key={a} d="M60 52 C70 40 70 24 60 14 C50 24 50 40 60 52Z" transform={`rotate(${a} 60 60)`} />
        ))}
        {angles.map((a) => (
          <path key={`d${a}`} d="M60 6 L63 10 L60 14 L57 10Z" transform={`rotate(${a + 22.5} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="8" />
      </g>
    </svg>
  );
}

export function LatticeDefs({ id = "lattice", color = "#c8962e", opacity = 0.35 }) {
  return (
    <defs>
      <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="1">
          <path d="M24 0L48 24L24 48L0 24Z" />
          <path d="M24 10L38 24L24 38L10 24Z" />
          <circle cx="24" cy="24" r="2.4" fill={color} fillOpacity={opacity} />
          <circle cx="0" cy="0" r="2" />
          <circle cx="48" cy="0" r="2" />
          <circle cx="0" cy="48" r="2" />
          <circle cx="48" cy="48" r="2" />
        </g>
      </pattern>
    </defs>
  );
}

export function LatticeBand({ height = 28, color = "#c8962e", opacity = 0.55, id = "band" }) {
  return (
    <svg className="lattice-band" width="100%" height={height} aria-hidden="true" preserveAspectRatio="none">
      <LatticeDefs id={id} color={color} opacity={opacity} />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
