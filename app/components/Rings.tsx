/** Concentric "layer" rings with a crosshair — the Mohs map / emblem motif. Pure SVG, no client code. */
export default function Rings({ className, stroke = "currentColor", count = 5, cross = true }: { className?: string; stroke?: string; count?: number; cross?: boolean }) {
  const rs = Array.from({ length: count }, (_, i) => 48 - i * (40 / count));
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="none">
      {rs.map((r, i) => <circle key={r} className="ring" cx="50" cy="50" r={r} stroke={stroke} strokeOpacity={0.18 + i * 0.1} strokeWidth="0.25" />)}
      {cross && <><line className="ring" x1="50" y1="-4" x2="50" y2="104" stroke={stroke} strokeOpacity=".2" strokeWidth=".2" /><line className="ring" x1="-4" y1="50" x2="104" y2="50" stroke={stroke} strokeOpacity=".2" strokeWidth=".2" /></>}
    </svg>
  );
}
