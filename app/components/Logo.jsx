export default function LogoMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="istack-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff3d2e" />
          <stop offset="1" stopColor="#ffb800" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="6" height="26" fill="url(#istack-g)" />
      <rect x="13" y="3" width="16" height="6" fill="currentColor" />
      <rect x="13" y="13" width="16" height="6" fill="currentColor" />
      <rect x="13" y="23" width="16" height="6" fill="currentColor" />
    </svg>
  );
}
