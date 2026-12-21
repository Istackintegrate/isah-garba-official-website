// Animated gas-station strip at the bottom of the GasRefil hero: a delivery truck drives past a
// station with a flickering flame sign, a pump and filling cylinders. Pure SVG + CSS (server component).
export default function GasScene() {
  const cyl = (x, d) => (
    <g key={x} transform={`translate(${x} 70)`}>
      <rect x="-1" y="-6" width="12" height="7" rx="2" fill="#065f46" />
      <rect x="-9" y="0" width="28" height="48" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <clipPath id={`gc${x}`}><rect x="-7" y="2" width="24" height="44" rx="10" /></clipPath>
      <g clipPath={`url(#gc${x})`}><rect className="gs-fill" style={{ "--d": `${d}s` }} x="-9" y="2" width="28" height="44" fill="#10b981" opacity=".75" /></g>
      <circle className="gs-puff" style={{ "--d": `${d}s` }} cx="5" cy="-8" r="4" fill="#10b981" />
    </g>
  );
  return (
    <div className="gas-scene" aria-hidden="true">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice">
        <rect x="0" y="122" width="1200" height="28" fill="rgba(6,95,70,0.12)" />
        <line className="gs-road" x1="0" y1="136" x2="1200" y2="136" stroke="#059669" strokeWidth="3" strokeDasharray="26 22" opacity=".55" />
        <line x1="0" y1="122" x2="1200" y2="122" stroke="#059669" strokeWidth="2" opacity=".5" />

        {/* station */}
        <g transform="translate(70 0)">
          <rect x="0" y="34" width="190" height="12" rx="6" fill="#059669" />
          <rect x="14" y="46" width="8" height="76" fill="#065f46" opacity=".8" />
          <rect x="168" y="46" width="8" height="76" fill="#065f46" opacity=".8" />
          <text x="95" y="44" textAnchor="middle" fontSize="9" fontWeight="800" fill="#ecfdf5" letterSpacing="1.5">GASREFIL</text>
          <g transform="translate(70 64)">
            <rect x="0" y="0" width="38" height="58" rx="7" fill="#fff" stroke="#059669" strokeWidth="2" />
            <rect x="6" y="7" width="26" height="14" rx="3" fill="#065f46" />
            <text className="gs-digits" x="19" y="18" textAnchor="middle" fontSize="9" fontWeight="800" fill="#34d399">12.5</text>
            <path d="M38 30h8c8 0 8 12 8 22" fill="none" stroke="#065f46" strokeWidth="3" strokeLinecap="round" />
            <rect x="48" y="50" width="12" height="8" rx="2" fill="#065f46" />
          </g>
          <g transform="translate(205 70)">
            <rect x="-2" y="26" width="4" height="26" fill="#065f46" opacity=".8" />
            <g className="gs-flame"><path d="M0 0c8 10 12 16 12 24a12 12 0 0 1-24 0c0-6 4-9 6-14 1 4 3 5 4 6 0-6 0-10 2-16z" fill="#10b981" />
            <path d="M0 10c4 6 6 9 6 13a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3 0-6 0-9z" fill="#d1fae5" /></g>
          </g>
        </g>

        {/* cylinders being filled */}
        {cyl(470, 0)}
        {cyl(520, 1.2)}
        {cyl(570, 2.4)}

        {/* gas level meter */}
        <g transform="translate(700 70)">
          <rect x="0" y="0" width="120" height="52" rx="10" fill="#fff" stroke="#059669" strokeWidth="2" />
          <path className="gs-pulse" d="M10 34l16-14 14 10 16-18 16 12 16-10 22 6" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </g>

        {/* delivery truck */}
        <g className="gs-truck">
          <g transform="translate(0 78)">
            <rect x="0" y="0" width="110" height="42" rx="6" fill="#059669" />
            {[14, 38, 62, 86].map((x) => <rect key={x} x={x - 8} y="-14" width="18" height="16" rx="7" fill="#ecfdf5" stroke="#065f46" strokeWidth="2" />)}
            <path d="M110 10h28l14 16v16h-42z" fill="#065f46" />
            <path d="M118 14h16l8 12h-24z" fill="#a7f3d0" />
            <text x="55" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ecfdf5" letterSpacing="1">GASREFIL</text>
            <g className="gs-wheel"><circle cx="26" cy="44" r="9" fill="#0f1f1a" /><path d="M26 38v12M20 44h12" stroke="#6ee7b7" strokeWidth="2" /></g>
            <g className="gs-wheel"><circle cx="128" cy="44" r="9" fill="#0f1f1a" /><path d="M128 38v12M122 44h12" stroke="#6ee7b7" strokeWidth="2" /></g>
          </g>
        </g>
      </svg>
    </div>
  );
}
