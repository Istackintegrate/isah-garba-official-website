// Line-art illustration: database → API → web dashboard → phone.
export default function HeroArt() {
  const s = "#a8a29e";
  return (
    <figure className="hero-art">
      <svg viewBox="0 0 560 400" role="img" aria-label="A database, a web dashboard and a phone app connected together">
        <defs>
          <linearGradient id="hot" x1="0" x2="1">
            <stop offset="0" stopColor="#ff3d2e" />
            <stop offset="1" stopColor="#ffb800" />
          </linearGradient>
        </defs>
        {/* laptop dashboard */}
        <g fill="#fff" stroke={s} strokeWidth="1.6">
          <rect x="118" y="34" width="330" height="214" rx="8" />
          <path d="M96 258h374l-16 16H112z" />
        </g>
        <g fill={s}>
          <circle cx="134" cy="48" r="3" />
          <circle cx="145" cy="48" r="3" />
          <circle cx="156" cy="48" r="3" />
        </g>
        <path d="M118 60h330" stroke={s} strokeWidth="1.2" />
        <g stroke="#d6d3d1" strokeWidth="5" strokeLinecap="round">
          <path d="M138 82h40M138 100h30M138 118h36M138 136h26" />
        </g>
        <g fill="#fff" stroke="#d6d3d1" strokeWidth="1.4">
          <rect x="200" y="74" width="70" height="40" rx="3" />
          <rect x="282" y="74" width="70" height="40" rx="3" />
          <rect x="364" y="74" width="66" height="40" rx="3" />
        </g>
        <rect x="210" y="84" width="34" height="5" fill="url(#hot)" />
        <rect x="292" y="84" width="24" height="5" fill="#ffb800" />
        <rect x="374" y="84" width="30" height="5" fill="#0b0b0c" />
        <g fill="#e7e5e4">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={208 + i * 30} y={224 - (40 + i * 11)} width="18" height={40 + i * 11} />
          ))}
        </g>
        <rect x="418" y="140" width="18" height="84" fill="#ff3d2e" />
        <path d="M200 224h236" stroke="#0b0b0c" strokeWidth="1.4" />
        <path d="M214 200l30-14 30 8 30-22 30 10 30-26 30-12" fill="none" stroke="#0b0b0c" strokeWidth="1.6" />

        {/* phone */}
        <g fill="#fff" stroke={s} strokeWidth="1.6">
          <rect x="430" y="150" width="96" height="176" rx="14" />
        </g>
        <circle cx="478" cy="196" r="20" fill="none" stroke="#d6d3d1" strokeWidth="5" />
        <g>
          {[236, 258, 280].map((y, i) => (
            <g key={y}>
              <circle cx="452" cy={y} r="4" fill={i === 0 ? "#ffb800" : "#d6d3d1"} />
              <rect x="462" y={y - 3} width="44" height="6" rx="3" fill="#e7e5e4" />
            </g>
          ))}
        </g>

        {/* database */}
        <g fill="#fff" stroke={s} strokeWidth="1.6">
          <path d="M28 262v74c0 10 28 18 62 18s62-8 62-18v-74" />
          <ellipse cx="90" cy="262" rx="62" ry="18" />
          <path d="M28 300c0 10 28 18 62 18s62-8 62-18" fill="none" />
        </g>
        <circle cx="132" cy="296" r="3.5" fill="#ff3d2e" />
        <circle cx="132" cy="334" r="3.5" fill="#16a34a" />

        {/* connections */}
        <path d="M152 300h40v-26" fill="none" stroke="#ff3d2e" strokeWidth="1.6" />
        <circle cx="192" cy="274" r="4" fill="#ff3d2e" />
        <path d="M454 274v-30" fill="none" stroke="#ffb800" strokeWidth="1.6" strokeDasharray="3 4" />
        <path d="M300 280v62h130" fill="none" stroke="#ffb800" strokeWidth="1.6" />
        <circle cx="300" cy="312" r="4" fill="#ffb800" />
      </svg>
      <figcaption className="art-labels">
        <span>Web</span>
        <span>Backend</span>
        <span>Data</span>
      </figcaption>
    </figure>
  );
}
