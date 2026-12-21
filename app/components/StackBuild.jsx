// Small "idea becomes a stack" animation above the hero card: a bulb glows, three layers slide in
// one by one and a growth arrow rises. Pure SVG + CSS.
export default function StackBuild() {
  return (
    <div className="stack-build" aria-hidden="true">
      <svg viewBox="0 0 110 100">
        <g className="sb-bulb">
          <circle cx="55" cy="16" r="11" fill="rgba(24,181,201,0.18)" className="sb-glow" />
          <path d="M55 7a7 7 0 0 0-4 12.700c.800.600 1.100 1.400 1.100 2.300h5.800c0-.900.300-1.700 1.100-2.300A7 7 0 0 0 55 7z" fill="#18b5c9" />
          <rect x="51.500" y="24" width="7" height="2.500" rx="1.200" fill="#0e5e8c" />
        </g>
        <rect className="sb-l sb-l1" x="22" y="40" width="66" height="14" rx="7" fill="#18b5c9" />
        <rect className="sb-l sb-l2" x="14" y="58" width="82" height="14" rx="7" fill="#0e5e8c" />
        <rect className="sb-l sb-l3" x="22" y="76" width="66" height="14" rx="7" fill="#062a4a" />
        <path className="sb-up" d="M96 36l6-8 6 8M102 28v14" fill="none" stroke="#18b5c9" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
