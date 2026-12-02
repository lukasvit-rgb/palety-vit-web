/* Výkres palety EUR 1 z brand kitu, vložený přímo do stránky, aby se mohl dokreslit čarou.
   .ln = obrysy prken (dokreslí se), .fi = kóty, osy a skryté hrany (naskočí po nich). */
const WOOD = "rgba(201,164,110,.30)";
const INK = "#231F20";

export function PalletDrawing({ label }: { label: string }) {
  const board = (x: number, y: number, w: number, h: number, sw = 2.4, fill = WOOD) => (
    <rect className="ln" pathLength={1} x={x} y={y} width={w} height={h} strokeWidth={sw} fill={fill} />
  );
  return (
    <svg className="draw mt-4 w-full" viewBox="0 0 760 640" role="img" aria-label={label}>
      <defs>
        <marker id="pd-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={INK} />
        </marker>
      </defs>
      <g transform="translate(60,70)" stroke={INK} fill="none">
        <g className="fi" strokeDasharray="6 5" strokeWidth={1.2}>
          <rect x="0" y="0" width="72.5" height="400" /><rect x="263.5" y="0" width="72.5" height="400" /><rect x="527.5" y="0" width="72.5" height="400" />
          <rect x="0" y="163.75" width="72.5" height="72.5" /><rect x="263.5" y="163.75" width="72.5" height="72.5" /><rect x="527.5" y="163.75" width="72.5" height="72.5" />
        </g>
        {board(0, 0, 600, 72.5)}{board(0, 93, 600, 50)}{board(0, 163.75, 600, 72.5)}{board(0, 257, 600, 50)}{board(0, 327.5, 600, 72.5)}
        <g className="fi">
          <line x1="-30" y1="200" x2="630" y2="200" strokeWidth={1} strokeDasharray="22 5 3 5" />
          <line x1="300" y1="-30" x2="300" y2="430" strokeWidth={1} strokeDasharray="22 5 3 5" />
          <line x1="0" y1="-40" x2="600" y2="-40" strokeWidth={1.3} markerStart="url(#pd-a)" markerEnd="url(#pd-a)" />
          <line x1="0" y1="-50" x2="0" y2="-6" strokeWidth={0.8} /><line x1="600" y1="-50" x2="600" y2="-6" strokeWidth={0.8} />
          <line x1="650" y1="0" x2="650" y2="400" strokeWidth={1.3} markerStart="url(#pd-a)" markerEnd="url(#pd-a)" />
          <line x1="606" y1="0" x2="662" y2="0" strokeWidth={0.8} /><line x1="606" y1="400" x2="662" y2="400" strokeWidth={0.8} />
        </g>
        <g transform="translate(0,450)">
          {board(0, 0, 600, 11, 2)}{board(0, 11, 600, 11, 1.6, "none")}
          {board(0, 22, 72.5, 39, 2)}{board(263.5, 22, 72.5, 39, 2)}{board(527.5, 22, 72.5, 39, 2)}
          {board(0, 61, 600, 11, 2)}
          <g className="fi">
            <line x1="650" y1="0" x2="650" y2="72" strokeWidth={1.3} markerStart="url(#pd-a)" markerEnd="url(#pd-a)" />
            <line x1="606" y1="0" x2="662" y2="0" strokeWidth={0.8} /><line x1="606" y1="72" x2="662" y2="72" strokeWidth={0.8} />
          </g>
        </g>
      </g>
      <g className="fi" fontFamily="IBM Plex Mono, monospace" fill={INK} fontWeight={600} fontSize={20}>
        <text x="360" y="22" textAnchor="middle">1200</text>
        <text x="738" y="270" textAnchor="middle" transform="rotate(-90 738 270)">800</text>
        <text x="738" y="556" textAnchor="middle" transform="rotate(-90 738 556)">144</text>
        <text x="60" y="620" fontSize={14} fontWeight={500} letterSpacing={2}>PALETA EUR 1 · PŮDORYS / BOKORYS · MM</text>
      </g>
    </svg>
  );
}
