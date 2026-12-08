export default function LogoMark({ size = 38 }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 40V16C4 8.3 11.2 2 20 2s16 6.3 16 14v24z" fill="#1c2554" />
      <g fill="#c8962e">
        {angles.map((a) => (
          <path key={a} d="M20 20.5 C23 17 23 13 20 10 C17 13 17 17 20 20.5Z" transform={`rotate(${a} 20 22)`} />
        ))}
      </g>
      <circle cx="20" cy="22" r="2.2" fill="#1c2554" />
    </svg>
  );
}
