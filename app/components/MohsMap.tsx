/** Mohs sample map: 3 rings, 4 quadrants, hatched tumour cells. The .sweep is a marker dot that scans the rim. Classes are animated by the parent. */
const Q = [
  "M120 120 L120 16 A104 104 0 0 1 224 120 Z",
  "M120 120 L224 120 A104 104 0 0 1 120 224 Z",
  "M120 120 L120 224 A104 104 0 0 1 16 120 Z",
  "M120 120 L16 120 A104 104 0 0 1 120 16 Z",
];
export default function MohsMap({ id = "mm" }: { id?: string }) {
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label="Mapa uzorka po kvadrantima">
      <defs>
        <pattern id={`${id}-h`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#C2386A" strokeWidth="1.6" strokeOpacity=".8" />
        </pattern>
      </defs>
      <circle cx="120" cy="120" r="104" fill="#fff" />
      <circle className="clean" cx="120" cy="120" r="104" fill="#E9F1EC" opacity="0" />
      {Q.map((d, i) => (
        <g key={i} className={`q q${i}`} opacity="0">
          <path d={d} fill="#F7E6ED" />
          <path d={d} fill={`url(#${id}-h)`} />
        </g>
      ))}
      <g className="sweep">
        <circle cx="120" cy="16" r="10" fill="#C2386A" opacity=".18" />
        <circle cx="120" cy="16" r="5" fill="#fff" stroke="#C2386A" strokeWidth="2.5" />
      </g>
      {[104, 78, 52].map((r) => <circle key={r} className="rg" cx="120" cy="120" r={r} fill="none" stroke="#203888" strokeOpacity=".55" strokeWidth="1.2" />)}
      <line className="ax" x1="120" y1="2" x2="120" y2="238" stroke="#203888" strokeOpacity=".4" />
      <line className="ax" x1="2" y1="120" x2="238" y2="120" stroke="#203888" strokeOpacity=".4" />
      <circle cx="120" cy="120" r="3.5" fill="#203888" />
      {[["I", 192, 40], ["II", 190, 210], ["III", 34, 210], ["IV", 36, 40]].map(([t, x, y]) => (
        <text key={t as string} x={x as number} y={y as number} fontFamily="var(--font-plex)" fontSize="11" fill="#5A6182">{t}</text>
      ))}
      <g className="ok" opacity="0">
        <circle cx="120" cy="120" r="30" fill="#141E4F" />
        <path className="okp" d="M106 120 l9 9 l19 -20" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
