// Animated illustration for a blog post. Pure SVG + CSS (no image files, no libraries), in the Istack palette.
// The scene is chosen from the post's title and tags, so every post, including future ones, gets artwork
// that matches what it is about.

const SCENES = [
  ["web", /website|web site|web app|online|domain|landing|seo|google|hosting/i],
  ["data", /survey|kobo|data|report|excel|sheet|spreadsheet|form|collect|dashboard/i],
  ["school", /school|student|fee|class|teacher|education|management system|result/i],
  ["business", /business|shop|trade|customer|sale|money|payment|market|grow|local|store/i],
  ["code", /code|developer|coding|python|training|learn|programming|software|api|app/i],
];

export function pickScene(post) {
  const text = `${post.title || ""} ${(post.tags || []).join(" ")}`;
  const hit = SCENES.find(([, re]) => re.test(text));
  return hit ? hit[0] : "network";
}

const d = (n) => ({ "--d": `${n}s` });

function Web() {
  return (
    <>
      <rect x="110" y="40" width="380" height="220" rx="16" fill="#fff" stroke="#dde8ef" />
      <path d="M110 70h380" stroke="#dde8ef" />
      <circle cx="132" cy="55" r="5" fill="#18b5c9" /><circle cx="150" cy="55" r="5" fill="#0e5e8c" /><circle cx="168" cy="55" r="5" fill="#062a4a" />
      <rect x="200" y="47" width="250" height="16" rx="8" fill="#f1f7fa" />
      <rect className="ba-type" style={d(0.2)} x="130" y="92" width="170" height="14" rx="7" fill="#062a4a" />
      <rect className="ba-type" style={d(0.5)} x="130" y="116" width="230" height="8" rx="4" fill="#9db4c4" />
      <rect className="ba-type" style={d(0.7)} x="130" y="132" width="200" height="8" rx="4" fill="#9db4c4" />
      <rect className="ba-pop" style={d(1.1)} x="130" y="158" width="96" height="30" rx="15" fill="#18b5c9" />
      <rect className="ba-pop" style={d(1.3)} x="350" y="90" width="120" height="100" rx="12" fill="#e3f6f9" />
      <path className="ba-draw" style={d(1.5)} pathLength="1" d="M362 170l26-30 22 18 24-40" fill="none" stroke="#0e5e8c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect className="ba-type" style={d(1.6)} x="130" y="210" width="340" height="30" rx="8" fill="#f1f7fa" />
      <g className="ba-cursor"><path d="M0 0l0 20 5-5 4 9 3-1-4-9 7 0z" fill="#062a4a" stroke="#fff" strokeWidth="1.5" /></g>
    </>
  );
}

function Data() {
  const rows = [78, 112, 146, 180];
  return (
    <>
      <rect x="90" y="36" width="230" height="228" rx="16" fill="#fff" stroke="#dde8ef" />
      <rect x="140" y="26" width="130" height="22" rx="8" fill="#062a4a" />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="112" y={y} width="20" height="20" rx="6" fill="#e3f6f9" stroke="#18b5c9" />
          <path className="ba-draw" style={d(0.5 + i * 0.5)} pathLength="1" d="M117 88l5 5 9-11" transform={`translate(0 ${y - 78})`} fill="none" stroke="#0e5e8c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect className="ba-type" style={d(0.4 + i * 0.5)} x="148" y={y + 3} width={130 - i * 14} height="9" rx="4.5" fill="#9db4c4" />
        </g>
      ))}
      <rect x="350" y="60" width="170" height="190" rx="16" fill="#e3f6f9" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="ba-grow" style={d(1 + i * 0.25)} x={372 + i * 38} y={230 - [70, 110, 90, 150][i]} width="24" height={[70, 110, 90, 150][i]} rx="6" fill={i === 3 ? "#18b5c9" : "#0e5e8c"} />
      ))}
      <path d="M340 150h-14" stroke="#18b5c9" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" className="ba-flow" />
    </>
  );
}

function School() {
  return (
    <>
      <rect x="120" y="70" width="360" height="190" rx="16" fill="#fff" stroke="#dde8ef" />
      <rect x="120" y="70" width="360" height="38" rx="16" fill="#062a4a" />
      <rect x="140" y="84" width="100" height="9" rx="4.5" fill="#7fdce8" />
      {[128, 164, 200].map((y, i) => (
        <g key={y}>
          <circle cx="152" cy={y + 8} r="11" fill="#e3f6f9" />
          <rect className="ba-type" style={d(0.3 + i * 0.5)} x="176" y={y + 3} width={150 - i * 12} height="10" rx="5" fill="#9db4c4" />
          <rect x="400" y={y - 2} width="54" height="22" rx="11" fill="#f1f7fa" />
          <path className="ba-draw" style={d(0.8 + i * 0.5)} pathLength="1" d={`M416 ${y + 9}l7 7 14-14`} fill="none" stroke="#0e5e8c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <g className="ba-float" style={d(0)}>
        <path d="M300 18l-70 26 70 26 70-26z" fill="#18b5c9" />
        <path d="M262 58v18c0 8 17 14 38 14s38-6 38-14V58l-38 14z" fill="#0e5e8c" />
        <path d="M368 46v28" stroke="#062a4a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="368" cy="78" r="5" fill="#062a4a" />
      </g>
    </>
  );
}

function Business() {
  return (
    <>
      <path d="M80 130h200v120H80z" fill="#fff" stroke="#dde8ef" />
      <path d="M70 130l14-48h192l14 48z" fill="#062a4a" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${72 + i * 42} 130l${i % 2 ? 4 : 0}-0c0 14 42 14 42 0z`} fill={i % 2 ? "#18b5c9" : "#fff"} opacity="0.9" />
      ))}
      <rect x="104" y="164" width="52" height="86" rx="6" fill="#e3f6f9" />
      <rect x="180" y="164" width="76" height="46" rx="6" fill="#e3f6f9" />
      <circle className="ba-blink" cx="218" cy="187" r="5" fill="#18b5c9" />
      <rect x="320" y="50" width="220" height="190" rx="16" fill="#fff" stroke="#dde8ef" />
      <path d="M340 215h180M340 175h180M340 135h180" stroke="#eef4f8" />
      <path className="ba-draw" style={d(0.4)} pathLength="1" d="M344 205l38-32 34 14 40-52 50-34" fill="none" stroke="#0e5e8c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="ba-pulse" style={d(1.7)} cx="506" cy="101" r="8" fill="#18b5c9" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="ba-coin" style={d(1.2 + i * 0.7)}>
          <circle cx={296 + i * 16} cy="120" r="11" fill="#18b5c9" /><circle cx={296 + i * 16} cy="120" r="6" fill="none" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

function Code() {
  const lines = [[40, 150], [70, 110], [70, 190], [40, 120], [70, 170], [40, 90]];
  return (
    <>
      <rect x="110" y="36" width="380" height="228" rx="16" fill="#062a4a" />
      <circle cx="134" cy="56" r="5" fill="#18b5c9" /><circle cx="152" cy="56" r="5" fill="#0e5e8c" /><circle cx="170" cy="56" r="5" fill="#7fdce8" />
      {lines.map(([x, w], i) => (
        <rect key={i} className="ba-type" style={d(0.3 + i * 0.45)} x={130 + x} y={86 + i * 26} width={w} height="10" rx="5" fill={i % 3 === 0 ? "#18b5c9" : i % 3 === 1 ? "#7fdce8" : "#5b86a6"} />
      ))}
      <rect className="ba-blink" x="330" y="216" width="10" height="16" fill="#fff" />
      <g className="ba-float" style={d(0.3)}><text x="470" y="80" fontSize="38" fontWeight="700" fill="#18b5c9" fontFamily="monospace">{"</>"}</text></g>
    </>
  );
}

function Network() {
  const pts = [[300, 150], [170, 90], [430, 80], [150, 210], [460, 215], [300, 40], [300, 262]];
  return (
    <>
      {pts.slice(1).map(([x, y], i) => (
        <line key={i} className="ba-flow" x1="300" y1="150" x2={x} y2={y} stroke="#18b5c9" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} className={i ? "ba-pulse" : ""} style={d(i * 0.3)} cx={x} cy={y} r={i ? 14 : 28} fill={i ? "#0e5e8c" : "#062a4a"} />
      ))}
    </>
  );
}

const MAP = { web: Web, data: Data, school: School, business: Business, code: Code, network: Network };

export default function BlogArt({ post, className = "" }) {
  const scene = pickScene(post);
  const Scene = MAP[scene];
  return (
    <div className={`blog-art ${className}`} data-scene={scene} role="img" aria-label={`Illustration for: ${post.title}`}>
      <span className="ba-blob ba-b1" /><span className="ba-blob ba-b2" />
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><Scene /></svg>
    </div>
  );
}
