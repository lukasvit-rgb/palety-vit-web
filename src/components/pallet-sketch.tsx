import type { Kind } from "@/content/katalog";

/* Technická kresba (půdorys s kótami) pro palety bez vlastní fotky.
   Stejný jazyk jako výkres z brand kitu, dokreslí se čarou (třídy draw / ln / fi). */
const INK = "#231F20";
const WOOD = "rgba(201,164,110,.30)";

export function PalletSketch({ rozmer, kind, label, className = "" }: { rozmer: [number, number]; kind: Kind; label: string; className?: string }) {
  const [L, W] = rozmer;
  const max = 300;
  const s = max / Math.max(L, W);
  const w = L * s;
  const h = W * s;
  const x0 = 60 + (300 - w) / 2;
  const y0 = 50 + (300 - h) / 2;
  const boards = 5;
  const bh = h / (boards * 2 - 1) * 1.3;
  const gap = (h - boards * bh) / (boards - 1);
  const frame = 14;

  return (
    <svg className={`draw ${className}`} viewBox="0 0 420 400" role="img" aria-label={label}>
      <defs>
        <marker id="ps-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={INK} />
        </marker>
      </defs>
      <g stroke={INK} fill="none">
        {kind === "paleta" &&
          Array.from({ length: boards }, (_, i) => (
            <rect key={i} className="ln" pathLength={1} x={x0} y={y0 + i * (bh + gap)} width={w} height={bh} strokeWidth={2} fill={WOOD} />
          ))}
        {kind === "nastavec" && (
          <>
            <rect className="ln" pathLength={1} x={x0} y={y0} width={w} height={h} strokeWidth={2} fill={WOOD} />
            <rect className="ln" pathLength={1} x={x0 + frame} y={y0 + frame} width={w - 2 * frame} height={h - 2 * frame} strokeWidth={2} fill="#efe9df" />
            {[[x0, y0], [x0 + w - frame, y0], [x0, y0 + h - frame], [x0 + w - frame, y0 + h - frame]].map(([x, y], i) => (
              <rect key={i} className="fi" x={x} y={y} width={frame} height={frame} fill={INK} />
            ))}
          </>
        )}
        {kind === "viko" && (
          <>
            <rect className="ln" pathLength={1} x={x0} y={y0} width={w} height={h} strokeWidth={2} fill={WOOD} />
            <g className="fi" strokeDasharray="6 5" strokeWidth={1.2}>
              {[0.15, 0.5, 0.85].map((f) => (
                <line key={f} x1={x0 + w * f} y1={y0} x2={x0 + w * f} y2={y0 + h} />
              ))}
            </g>
          </>
        )}
        <g className="fi" strokeWidth={1.2}>
          <line x1={x0} y1={y0 - 22} x2={x0 + w} y2={y0 - 22} markerStart="url(#ps-a)" markerEnd="url(#ps-a)" />
          <line x1={x0} y1={y0 - 30} x2={x0} y2={y0 - 4} strokeWidth={0.8} />
          <line x1={x0 + w} y1={y0 - 30} x2={x0 + w} y2={y0 - 4} strokeWidth={0.8} />
          <line x1={x0 + w + 22} y1={y0} x2={x0 + w + 22} y2={y0 + h} markerStart="url(#ps-a)" markerEnd="url(#ps-a)" />
          <line x1={x0 + w + 4} y1={y0} x2={x0 + w + 30} y2={y0} strokeWidth={0.8} />
          <line x1={x0 + w + 4} y1={y0 + h} x2={x0 + w + 30} y2={y0 + h} strokeWidth={0.8} />
        </g>
      </g>
      <g className="fi" fontFamily="IBM Plex Mono, monospace" fill={INK} fontWeight={600} fontSize={16}>
        <text x={x0 + w / 2} y={y0 - 30} textAnchor="middle">{L}</text>
        <text x={x0 + w + 40} y={y0 + h / 2} textAnchor="middle" transform={`rotate(-90 ${x0 + w + 40} ${y0 + h / 2})`}>{W}</text>
      </g>
    </svg>
  );
}
