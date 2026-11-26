/**
 * KCC decorative geometry.
 *
 * DomeMark      – brand mark: the stepped rings of the KCC dome and its mast.
 * DomeRings     – large line drawing of the dome for backgrounds and storytelling.
 * ImigongoBand  – a restrained chevron / lozenge band after imigongo relief panels.
 * BasketRings   – top view of an agaseke basket: concentric woven rings.
 */
import { useId } from "react";

type Svg = { className?: string; title?: string };

export function DomeMark({ className, title }: Svg) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="none" stroke="currentColor" strokeWidth="1.4">
      {title && <title>{title}</title>}
      <path d="M24 4v6" strokeLinecap="round" />
      <path d="M17 13.5c2-2 4.4-3 7-3s5 1 7 3" />
      <path d="M12.4 19c3.2-2.6 7.2-4 11.6-4s8.4 1.4 11.6 4" />
      <path d="M9.4 25c4-2.8 9-4.3 14.6-4.3S34.6 22.2 38.6 25" />
      <path d="M7.6 31c4.6-2.6 10.3-4 16.4-4s11.8 1.4 16.4 4" />
      <path d="M7 37c4.8-2.2 10.8-3.4 17-3.4s12.2 1.2 17 3.4" />
      <path d="M4 43h40" strokeLinecap="round" />
    </svg>
  );
}

/** Line drawing of the dome: overhanging rings that narrow toward the crown. */
export function DomeRings({ className, rings = 9 }: Svg & { rings?: number }) {
  const W = 600;
  const base = 520;
  const arr = Array.from({ length: rings }, (_, i) => i);
  return (
    <svg viewBox={`0 0 ${W} 560`} className={className} aria-hidden fill="none" stroke="currentColor">
      {arr.map((i) => {
        const t = i / (rings - 1); // 0 bottom → 1 top
        const y = base - Math.sin((t * Math.PI) / 2) * 420;
        const half = Math.cos((t * Math.PI) / 2.15) * 270 + 18;
        const sag = 22 - t * 14;
        return (
          <path
            key={i}
            d={`M ${W / 2 - half} ${y} Q ${W / 2} ${y + sag * 2} ${W / 2 + half} ${y}`}
            strokeWidth={1}
            opacity={0.35 + t * 0.5}
          />
        );
      })}
      <path d={`M ${W / 2} ${base - 430} v -46`} strokeWidth={1} />
      <path d={`M 30 ${base + 14} H ${W - 30}`} strokeWidth={1} opacity={0.5} />
    </svg>
  );
}

export function ImigongoBand({ className, height = 22 }: Svg & { height?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height={height} aria-hidden preserveAspectRatio="none">
      <defs>
        <pattern id={`imi-${id}`} width="44" height={height} patternUnits="userSpaceOnUse">
          <path
            d={`M0 ${height} L11 0 L22 ${height} L33 0 L44 ${height}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d={`M22 ${height / 2 - 4} l4 4 -4 4 -4 -4z`} fill="currentColor" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#imi-${id})`} />
    </svg>
  );
}

/** Concentric zig-zag rings — the coiled weave of an agaseke basket seen from above. */
export function BasketRings({ className, rings = 6 }: Svg & { rings?: number }) {
  const cx = 200;
  const cy = 200;
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden fill="none" stroke="currentColor">
      {Array.from({ length: rings }, (_, i) => {
        const r = 30 + i * 28;
        const teeth = 12 + i * 6;
        const amp = 5;
        const pts = Array.from({ length: teeth * 2 + 1 }, (_, k) => {
          const a = (k / (teeth * 2)) * Math.PI * 2;
          const rr = k % 2 ? r + amp : r - amp;
          return `${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`;
        });
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r - 11} strokeWidth="0.75" opacity="0.4" />
            <polyline points={pts.join(" ")} strokeWidth="0.9" opacity={i % 2 ? 0.9 : 0.55} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="8" strokeWidth="0.9" />
    </svg>
  );
}

/** Thin ornamental divider: line · lozenge · line */
export function Lozenge({ className }: Svg) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`} aria-hidden>
      <span className="h-px flex-1 bg-current opacity-30" />
      <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0">
        <path d="M5 0l5 5-5 5-5-5z" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-30" />
    </span>
  );
}
