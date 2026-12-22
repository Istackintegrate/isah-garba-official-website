// Animated "tech" illustration for a blog post: dark navy panel, glowing cyan lines, glass cards, moving grid.
// Pure SVG + CSS (no image files, no libraries), in the Istack palette. The scene is chosen from the post's
// title and tags, so every post, including future ones, gets artwork that matches what it is about.

const SCENES = [
  ["security", /security|secure|safety|safe\b|fraud|scam|password|protect|hack|phish|theft|privacy|crime|guard|danger/i],
  ["money", /money|saving|savings|budget|invest|income|profit|cash|debt|naira|financ|wealth|pricing|earn/i],
  ["discipline", /disciplin|routine|consisten|goal|productiv|procrastinat|work ethic|commitment|self-control|schedule/i],
  ["mind", /psycholog|mindset|\bmind\b|habit|stress|motivation|behaviou?r|emotion|confidence|focus|mental|thinking|leadership|resilien/i],
  ["web", /website|web site|web app|online|domain|landing|seo|google|hosting/i],
  ["data", /survey|kobo|data|report|excel|sheet|spreadsheet|form|collect|dashboard|backup/i],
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
const GLASS = "rgba(255,255,255,0.07)";
const EDGE = "rgba(24,181,201,0.6)";
const LINE = "rgba(168,214,230,0.38)";
const CY = "#18b5c9";
const ICE = "#7fdce8";

function Check({ x, y, delay }) {
  return <path className="ba-draw ba-glow" style={d(delay)} pathLength="1" d={`M${x} ${y}l5 5 9-11`} fill="none" stroke={ICE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
}

function Web() {
  return (
    <>
      <rect x="86" y="38" width="330" height="224" rx="16" fill={GLASS} stroke={EDGE} />
      <path d="M86 70h330" stroke={EDGE} opacity=".5" />
      <circle cx="108" cy="54" r="5" fill={CY} /><circle cx="126" cy="54" r="5" fill="#0e5e8c" /><circle cx="144" cy="54" r="5" fill={ICE} />
      <rect x="170" y="46" width="226" height="16" rx="8" fill="rgba(255,255,255,0.08)" />
      <rect className="ba-type" style={d(0.1)} x="186" y="51" width="130" height="6" rx="3" fill={ICE} />
      <rect className="ba-type" style={d(0.5)} x="108" y="92" width="170" height="14" rx="7" fill="#fff" opacity=".9" />
      <rect className="ba-type" style={d(0.8)} x="108" y="118" width="230" height="8" rx="4" fill={LINE} />
      <rect className="ba-type" style={d(1.0)} x="108" y="134" width="190" height="8" rx="4" fill={LINE} />
      <rect className="ba-pop ba-glow" style={d(1.3)} x="108" y="160" width="100" height="30" rx="15" fill={CY} />
      <rect className="ba-type" style={d(1.5)} x="108" y="208" width="290" height="32" rx="8" fill="rgba(255,255,255,0.06)" />
      <rect x="440" y="60" width="104" height="190" rx="18" fill={GLASS} stroke={EDGE} className="ba-floatslow" />
      <g className="ba-floatslow">
        <rect x="454" y="84" width="76" height="12" rx="6" fill="#fff" opacity=".85" />
        <rect x="454" y="104" width="60" height="6" rx="3" fill={LINE} />
        <path className="ba-draw ba-glow" style={d(1.8)} pathLength="1" d="M454 180l18-22 14 10 16-30 14-8" fill="none" stroke={CY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="454" y="206" width="76" height="22" rx="11" fill={CY} opacity=".9" />
      </g>
      <g className="ba-cursor"><path d="M0 0l0 20 5-5 4 9 3-1-4-9 7 0z" fill="#fff" stroke="#062a4a" strokeWidth="1.5" /></g>
    </>
  );
}

function Data() {
  const bars = [70, 112, 88, 150];
  return (
    <>
      <rect x="70" y="36" width="220" height="228" rx="16" fill={GLASS} stroke={EDGE} />
      <rect x="120" y="26" width="120" height="22" rx="8" fill={CY} className="ba-glow" />
      {[78, 112, 146, 180, 214].map((y, i) => (
        <g key={y}>
          <rect x="92" y={y} width="20" height="20" rx="6" fill="rgba(24,181,201,0.12)" stroke={EDGE} />
          <Check x={97} y={y + 10} delay={0.5 + i * 0.5} />
          <rect className="ba-type" style={d(0.4 + i * 0.5)} x="128" y={y + 5} width={130 - i * 14} height="9" rx="4.5" fill={LINE} />
        </g>
      ))}
      <rect x="318" y="44" width="250" height="216" rx="16" fill={GLASS} stroke={EDGE} />
      <circle cx="372" cy="104" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="9" />
      <circle className="ba-ring ba-glow" cx="372" cy="104" r="30" fill="none" stroke={CY} strokeWidth="9" strokeLinecap="round" pathLength="1" transform="rotate(-90 372 104)" />
      <rect x="424" y="84" width="110" height="9" rx="4.5" fill="#fff" opacity=".85" /><rect x="424" y="104" width="76" height="7" rx="3.5" fill={LINE} />
      {bars.map((h, i) => (
        <rect key={i} className="ba-grow ba-glow" style={d(1 + i * 0.25)} x={346 + i * 52} y={246 - h * 0.78} width="30" height={h * 0.78} rx="7" fill={i === 3 ? CY : "#0e7aa8"} />
      ))}
      <path d="M346 168h196" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 6" />
    </>
  );
}

function School() {
  return (
    <>
      <rect x="110" y="76" width="380" height="188" rx="16" fill={GLASS} stroke={EDGE} />
      <rect x="110" y="76" width="380" height="38" rx="16" fill="rgba(24,181,201,0.18)" />
      <rect x="132" y="91" width="110" height="9" rx="4.5" fill={ICE} />
      <circle cx="462" cy="95" r="6" fill={CY} className="ba-pulse" />
      {[132, 168, 204].map((y, i) => (
        <g key={y}>
          <circle cx="146" cy={y + 9} r="11" fill="rgba(127,220,232,0.2)" stroke={EDGE} />
          <rect className="ba-type" style={d(0.3 + i * 0.5)} x="170" y={y + 4} width={160 - i * 14} height="10" rx="5" fill={LINE} />
          <rect x="404" y={y - 1} width="58" height="24" rx="12" fill="rgba(24,181,201,0.14)" stroke={EDGE} />
          <Check x={420} y={y + 11} delay={0.8 + i * 0.5} />
        </g>
      ))}
      <g className="ba-float ba-glow">
        <path d="M300 14l-74 28 74 28 74-28z" fill={CY} />
        <path d="M260 56v20c0 9 18 15 40 15s40-6 40-15V56l-40 14z" fill="#0e7aa8" />
        <path d="M372 42v30" stroke={ICE} strokeWidth="3" strokeLinecap="round" /><circle cx="372" cy="76" r="5" fill={ICE} />
      </g>
    </>
  );
}

function Business() {
  return (
    <>
      <path d="M70 134h214v120H70z" fill={GLASS} stroke={EDGE} />
      <path d="M58 134l16-52h206l16 52z" fill="rgba(24,181,201,0.22)" stroke={EDGE} className="ba-glow" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 44} 134c0 16 44 16 44 0`} fill={i % 2 ? CY : "rgba(255,255,255,0.8)"} opacity=".9" />)}
      <rect x="94" y="170" width="54" height="84" rx="6" fill="rgba(127,220,232,0.14)" stroke={EDGE} />
      <rect x="172" y="170" width="86" height="48" rx="6" fill="rgba(127,220,232,0.14)" stroke={EDGE} />
      <circle className="ba-blink ba-glow" cx="215" cy="194" r="5" fill={CY} />
      <circle className="ba-ripple" cx="158" cy="58" r="14" fill="none" stroke={CY} strokeWidth="2" />
      <circle className="ba-ripple" style={d(0.8)} cx="158" cy="58" r="14" fill="none" stroke={CY} strokeWidth="2" />
      <circle cx="158" cy="58" r="8" fill={CY} className="ba-glow" />
      <rect x="318" y="48" width="250" height="200" rx="16" fill={GLASS} stroke={EDGE} />
      <path d="M338 214h210M338 174h210M338 134h210M338 94h210" stroke="rgba(255,255,255,0.08)" />
      <path className="ba-draw ba-glow" style={d(0.4)} pathLength="1" d="M342 206l40-34 36 14 42-56 56-36 30-20" fill="none" stroke={CY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="ba-pulse ba-glow" style={d(1.7)} cx="546" cy="64" r="8" fill={ICE} />
      {[0, 1, 2].map((i) => (
        <g key={i} className="ba-coin" style={d(1.2 + i * 0.7)}>
          <circle cx={290 + i * 14} cy="150" r="11" fill={CY} /><circle cx={290 + i * 14} cy="150" r="6" fill="none" stroke="#062a4a" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

function Code() {
  const lines = [[0, 150, CY], [28, 110, ICE], [28, 190, "#7aa6c4"], [0, 120, CY], [28, 170, ICE], [0, 90, CY], [28, 140, "#7aa6c4"]];
  return (
    <>
      <rect x="96" y="34" width="400" height="232" rx="16" fill="rgba(2,16,30,0.6)" stroke={EDGE} />
      <path d="M96 64h400" stroke={EDGE} opacity=".5" />
      <circle cx="118" cy="49" r="5" fill={CY} /><circle cx="136" cy="49" r="5" fill="#0e7aa8" /><circle cx="154" cy="49" r="5" fill={ICE} />
      {lines.map(([x, w, c], i) => (
        <g key={i}>
          <text x="112" y={96 + i * 24} fontSize="10" fill="rgba(168,214,230,0.4)" fontFamily="monospace">{i + 1}</text>
          <rect className="ba-type ba-glow" style={d(0.3 + i * 0.45)} x={140 + x} y={87 + i * 24} width={w} height="9" rx="4.5" fill={c} />
        </g>
      ))}
      <rect className="ba-blink" x="330" y="231" width="9" height="15" fill="#fff" />
      <g className="ba-float"><text x="506" y="92" fontSize="40" fontWeight="700" fill={CY} fontFamily="monospace" className="ba-glow">{"</>"}</text></g>
      <g className="ba-float" style={d(1)}><text x="62" y="236" fontSize="34" fontWeight="700" fill={ICE} fontFamily="monospace" opacity=".8">{"{ }"}</text></g>
    </>
  );
}

function Network() {
  const pts = [[170, 90], [430, 80], [150, 210], [460, 215], [300, 36], [300, 266]];
  return (
    <>
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1="300" y1="150" x2={x} y2={y} stroke={EDGE} strokeWidth="1.5" />
          <line className="ba-flow" x1="300" y1="150" x2={x} y2={y} stroke={ICE} strokeWidth="2.5" strokeDasharray="4 14" strokeLinecap="round" style={d(i * 0.2)} />
        </g>
      ))}
      {pts.map(([x, y], i) => (
        <g key={i}><circle className="ba-ripple" style={d(i * 0.4)} cx={x} cy={y} r="14" fill="none" stroke={CY} strokeWidth="1.5" /><circle className="ba-pulse ba-glow" style={d(i * 0.3)} cx={x} cy={y} r="13" fill="#0e7aa8" stroke={ICE} strokeWidth="2" /></g>
      ))}
      <circle cx="300" cy="150" r="34" fill="rgba(24,181,201,0.15)" stroke={CY} strokeWidth="2" className="ba-glow" />
      <circle className="ba-spin" cx="300" cy="150" r="46" fill="none" stroke={ICE} strokeWidth="2" strokeDasharray="6 12" />
      <circle cx="300" cy="150" r="16" fill={CY} className="ba-pulse ba-glow" />
    </>
  );
}

function Security() {
  return (
    <>
      <rect x="52" y="104" width="150" height="92" rx="14" fill={GLASS} stroke={EDGE} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} className="ba-pop" style={d(0.3 + i * 0.35)} cx={80 + i * 28} cy="150" r="7" fill={ICE} />)}
      <rect x="70" y="118" width="60" height="6" rx="3" fill={LINE} />
      <circle className="ba-ripple" cx="300" cy="148" r="44" fill="none" stroke={CY} strokeWidth="2" />
      <circle className="ba-ripple" style={d(1)} cx="300" cy="148" r="44" fill="none" stroke={CY} strokeWidth="2" />
      <path className="ba-glow" d="M300 38l84 30v68c0 52-35 88-84 108-49-20-84-56-84-108V68z" fill="rgba(24,181,201,0.14)" stroke={EDGE} strokeWidth="2.5" />
      <path d="M284 146v-14a16 16 0 0 1 32 0v14" fill="none" stroke={ICE} strokeWidth="6" strokeLinecap="round" />
      <rect x="272" y="144" width="56" height="44" rx="9" fill={CY} className="ba-glow" />
      <circle cx="300" cy="162" r="6" fill="#062a4a" /><rect x="297.500" y="164" width="5" height="14" rx="2" fill="#062a4a" />
      <rect x="398" y="104" width="150" height="92" rx="14" fill={GLASS} stroke={EDGE} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Check x={418} y={126 + i * 24} delay={0.5 + i * 0.7} />
          <rect x="444" y={124 + i * 24} width={70 - i * 10} height="7" rx="3.500" fill={LINE} />
        </g>
      ))}
    </>
  );
}

function Money() {
  return (
    <>
      <rect x="60" y="52" width="270" height="200" rx="16" fill={GLASS} stroke={EDGE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="ba-grow" style={d(0.2 + i * 0.3)} x={86 + i * 48} y={226 - (40 + i * 28)} width="30" height={40 + i * 28} rx="6" fill={i === 4 ? CY : "rgba(24,181,201,0.45)"} />
      ))}
      <path className="ba-draw ba-glow" style={d(1.4)} pathLength="1" d="M92 190l48-24 48 8 48-48 48-30" fill="none" stroke={ICE} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      <g className="ba-floatslow">
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx="450" cy={228 - i * 18} rx="52" ry="14" fill="#0e5e8c" stroke={EDGE} strokeWidth="2" />)}
        <ellipse cx="450" cy="156" rx="52" ry="14" fill={CY} className="ba-glow" />
        <text x="450" y="162" textAnchor="middle" fontSize="18" fontWeight="800" fill="#062a4a">₦</text>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className="ba-coin" style={d(i * 0.8)}>
          <circle cx={392 + i * 40} cy="96" r="11" fill={CY} /><circle cx={392 + i * 40} cy="96" r="6" fill="none" stroke="#062a4a" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

function Discipline() {
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) cells.push([r, c]);
  return (
    <>
      <rect x="60" y="52" width="372" height="196" rx="16" fill={GLASS} stroke={EDGE} />
      <rect x="82" y="68" width="120" height="10" rx="5" fill={LINE} />
      {cells.map(([r, c], i) => (
        <g key={i}>
          <rect x={84 + c * 48} y={96 + r * 48} width="38" height="38" rx="9" fill="rgba(127,220,232,0.12)" stroke={EDGE} strokeWidth="1" />
          {i < 15 && <Check x={92 + c * 48} y={108 + r * 48} delay={0.2 + i * 0.28} />}
        </g>
      ))}
      <g className="ba-floatslow">
        <path className="ba-glow" d="M510 56c18 24 40 44 40 82a40 40 0 0 1-80 0c0-18 8-28 16-40 4 12 10 16 16 18-2-26-2-44 8-60z" fill={CY} />
        <path d="M510 112c10 14 16 22 16 34a16 16 0 0 1-32 0c0-8 4-12 8-18 2 6 5 8 8 8-1-8-1-16 0-24z" fill="#d7f5f9" />
      </g>
      <circle cx="510" cy="224" r="26" fill={GLASS} stroke={EDGE} strokeWidth="2" />
      <path d="M510 208v16l11 7" fill="none" stroke={ICE} strokeWidth="3" strokeLinecap="round" />
      <circle className="ba-ring" cx="510" cy="224" r="26" fill="none" stroke={CY} strokeWidth="2" />
    </>
  );
}

function Mind() {
  const nodes = [[260, 100], [320, 84], [372, 120], [300, 150], [356, 180], [250, 168], [404, 160]];
  const links = [[0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [3, 5], [2, 6], [4, 6]];
  return (
    <>
      <path className="ba-glow" d="M230 262v-36c-30-14-46-42-42-76 5-46 42-76 90-76 50 0 88 32 88 80 0 24-8 40-22 54v54z" fill="rgba(24,181,201,0.1)" stroke={EDGE} strokeWidth="2.500" />
      {links.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={LINE} strokeWidth="1.500" />)}
      {nodes.map(([x, y], i) => <circle key={i} className="ba-pulse ba-glow" style={d(i * 0.35)} cx={x} cy={y} r="7" fill={i % 2 ? ICE : CY} />)}
      {[[450, 90, 16], [488, 58, 11], [516, 36, 7]].map(([x, y, r], i) => <circle key={i} className="ba-rise" style={d(i * 0.8)} cx={x} cy={y + 160} r={r} fill="none" stroke={CY} strokeWidth="2" />)}
      <rect x="440" y="120" width="120" height="70" rx="16" fill={GLASS} stroke={EDGE} />
      <circle className="ba-blink" cx="470" cy="155" r="6" fill={ICE} /><circle className="ba-blink" style={d(0.3)} cx="500" cy="155" r="6" fill={ICE} /><circle className="ba-blink" style={d(0.6)} cx="530" cy="155" r="6" fill={ICE} />
      <path d="M452 190l-12 20 28-12z" fill={GLASS} stroke={EDGE} />
    </>
  );
}

const MAP = { security: Security, money: Money, discipline: Discipline, mind: Mind, web: Web, data: Data, school: School, business: Business, code: Code, network: Network };

export default function BlogArt({ post, className = "" }) {
  const scene = pickScene(post);
  const Scene = MAP[scene];
  const dots = [[40, 0.0], [95, 1.2], [150, 2.1], [210, 0.6], [270, 1.8], [330, 2.7], [390, 0.9], [450, 2.4], [510, 1.5], [565, 3.1]];
  return (
    <div className={`blog-art ${className}`} data-scene={scene} role="img" aria-label={`Illustration for: ${post.title}`}>
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="ba-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="rgba(127,220,232,0.12)" strokeWidth="1" /></pattern>
          <radialGradient id="ba-halo" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="rgba(24,181,201,0.35)" /><stop offset="1" stopColor="rgba(24,181,201,0)" /></radialGradient>
          <linearGradient id="ba-scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(127,220,232,0)" /><stop offset=".5" stopColor="rgba(127,220,232,0.16)" /><stop offset="1" stopColor="rgba(127,220,232,0)" /></linearGradient>
        </defs>
        <rect width="600" height="300" fill="url(#ba-halo)" />
        <rect className="ba-gridmove" x="-30" y="-30" width="660" height="360" fill="url(#ba-grid)" />
        {dots.map(([x, delay], i) => <circle key={i} className="ba-rise" style={d(delay)} cx={x} cy="300" r={1.6 + (i % 3) * 0.7} fill="#7fdce8" />)}
        <g className="ba-scene"><Scene /></g>
        <rect className="ba-scanline" x="0" y="-60" width="600" height="60" fill="url(#ba-scan)" />
        <path d="M14 34V14h20M566 14h20v20M586 266v20h-20M34 286H14v-20" fill="none" stroke="rgba(24,181,201,0.7)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
