"use client";
import { useEffect, useRef } from "react";

/* Výkresy pro rozcestník na úvodu: europaleta ve 3D pohledu shora zepředu, ve skutečných rozměrech
   (EPAL 1200 × 800 × 144 mm: 3 spodní prkna, 9 špalíků, 3 příčná prkna, 5 horních prken).
   Stejný „živý výkres“ jako paletový cyklus: světlé dřevo, tři odstíny podle strany, černý obrys.
   Každý výkres sehraje krátkou scénku: jednou po dorolování a znovu při najetí myší. Pohyb: .rk v globals.css. */

const INK = "#231F20";
const PINK = "#FF4FA3";
const S = 0.185;                          // px na mm
const UX = [0.86, 0.3], UZ = [-0.5, 0.29]; // osa délky (1200) a osa šířky (800, k divákovi)

type Tone = "wood" | "block" | "inner" | "old" | "oldInner" | "new";
const TONES: Record<Tone, [string, string, string]> = {
  //       vršek     předek    bok
  wood:  ["#f4ead8", "#e3d3b6", "#cfbc9a"],
  block: ["#e9dcc2", "#d5c3a2", "#bca885"],
  inner: ["#b9a685", "#e3d3b6", "#cfbc9a"],      // spodní prkna: vršek je uvnitř palety ve stínu
  old:   ["#d9cfc0", "#c4b6a2", "#ab9c87"],
  oldInner: ["#9f927f", "#c4b6a2", "#ab9c87"],
  new:   ["#ffe7b0", "#f3cd85", "#e0b56a"],
};

type Box = { x: number; y: number; z: number; w: number; h: number; d: number; tone: Tone; mark?: boolean };

// skutečná skladba EUR palety v mm
function eurParts(opt: { gap?: boolean; old?: boolean; noFront?: boolean } = {}): Box[] {
  const t = (tone: Tone): Tone => (opt.old ? (tone === "inner" ? "oldInner" : tone === "new" ? "new" : "old") : tone);
  const XS = [0, 527.5, 1055], ZS: [number, number][] = [[0, 100], [327.5, 145], [700, 100]];
  const b: Box[] = [];
  ZS.forEach(([z, d]) => b.push({ x: 0, y: 0, z, w: 1200, h: 22, d, tone: t("inner") }));
  ZS.forEach(([z, d], zi) => XS.forEach((x, xi) => b.push({ x, y: 22, z, w: 145, h: 78, d, tone: t("block"), mark: zi === 2 && xi !== 1 })));
  XS.forEach((x) => b.push({ x, y: 100, z: 0, w: 145, h: 22, d: 800, tone: t("wood") }));
  const TOP: [number, number][] = [[0, 145], [186, 100], [327.5, 145], [514, 100], [655, 145]];
  TOP.forEach(([z, d], i) => { if (!(opt.gap && i === 3) && !(opt.noFront && i === 4)) b.push({ x: 0, y: 122, z, w: 1200, h: 22, d, tone: t("wood") }); });
  return b;
}

const P = (ox: number, oy: number, x: number, y: number, z: number) =>
  [ox + (x * UX[0] + z * UZ[0]) * S, oy + (x * UX[1] + z * UZ[1] - y) * S] as const;
const pts = (a: (readonly [number, number])[]) => a.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");

function BoxShape({ b, ox, oy }: { b: Box; ox: number; oy: number }) {
  const { x, y, z, w, h, d } = b, [top, front, side] = TONES[b.tone];
  const p = (X: number, Y: number, Z: number) => P(ox, oy, X, Y, Z);
  const zf = z + d, xr = x + w, yt = y + h;
  // matice pro značku EPAL na předku špalíku (lokálně: u podél délky, v nahoru)
  const o = p(x, y, zf);
  return (
    <g>
      <polygon points={pts([p(x, yt, z), p(xr, yt, z), p(xr, yt, zf), p(x, yt, zf)])} fill={top} />
      <polygon points={pts([p(x, y, zf), p(xr, y, zf), p(xr, yt, zf), p(x, yt, zf)])} fill={front} />
      <polygon points={pts([p(xr, y, z), p(xr, y, zf), p(xr, yt, zf), p(xr, yt, z)])} fill={side} />
      {b.mark && (
        <g transform={`matrix(${UX[0] * S} ${UX[1] * S} 0 ${-S} ${o[0]} ${o[1]})`} stroke="none">
          <ellipse cx={72.5} cy={39} rx={52} ry={22} fill="none" stroke={INK} strokeWidth={5} />
          <text x={72.5} y={57} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK} fontFamily="Archivo, sans-serif" transform="scale(1,-1) translate(0,-87)">EPAL</text>
        </g>
      )}
    </g>
  );
}

function Pallet({ ox, oy, gap, old, noFront }: { ox: number; oy: number; gap?: boolean; old?: boolean; noFront?: boolean }) {
  const parts = eurParts({ gap, old, noFront }).sort((a, b) => a.y - b.y || a.z - b.z || a.x - b.x);
  return (
    <g stroke={INK} strokeWidth={1.3} strokeLinejoin="round">
      {parts.map((b, i) => <BoxShape key={i} b={b} ox={ox} oy={oy} />)}
    </g>
  );
}

type Typ = "koupit" | "prodat" | "opravit";

export function RozcestnikKresba({ typ, label }: { typ: Typ; label: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("play"); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ox, oy = obrazovková poloha zadního levého spodního rohu palety
  const OX = 118, H = 144 * S;
  return (
    <svg ref={ref} className={`rk rk-${typ} h-[200px] w-full`} viewBox="0 0 340 240" role="img" aria-label={label}>
      {typ === "koupit" && (
        <>
          <Pallet ox={OX} oy={92 + 2 * H} />
          <Pallet ox={OX} oy={92 + H} />
          <g className="rk-drop"><Pallet ox={OX} oy={92} /></g>
          <g className="rk-stamp">
            <rect x="206" y="16" width="112" height="34" rx="5" stroke={PINK} strokeWidth={3} fill="rgba(255,255,255,.92)" />
            <text x="262" y="39" textAnchor="middle" fill={PINK} fontFamily="IBM Plex Mono, monospace" fontSize={16} fontWeight={600} letterSpacing={1}>SKLADEM</text>
          </g>
        </>
      )}
      {typ === "prodat" && (
        <>
          <g className="rk-slide"><g transform="rotate(-5 150 150)"><Pallet ox={96} oy={96} gap old /></g></g>
          <g className="rk-arrow" stroke={INK} strokeWidth={1.6}>
            <line x1="270" y1="196" x2="318" y2="196" />
            <path d="M318 196 l-9 -5 v10 z" fill={INK} />
          </g>
          <text x="294" y="186" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize={12} fontWeight={500} fill={INK}>VÝKUP</text>
        </>
      )}
      {typ === "opravit" && (
        <>
          <Pallet ox={OX} oy={98} gap noFront old />
          <g className="rk-board">
            <g stroke={INK} strokeWidth={1.3} strokeLinejoin="round">
              <BoxShape b={{ x: 0, y: 122, z: 514, w: 1200, h: 22, d: 100, tone: "new" }} ox={OX} oy={98} />
            </g>
          </g>
          <g stroke={INK} strokeWidth={1.3} strokeLinejoin="round">
            <BoxShape b={{ x: 0, y: 122, z: 655, w: 1200, h: 22, d: 145, tone: "old" }} ox={OX} oy={98} />
          </g>
          <g className="rk-hint" stroke={INK} strokeWidth={1.4}>
            <line x1="176" y1="30" x2="176" y2="74" />
            <path d="M176 80 l-5 -9 h10 z" fill={INK} />
          </g>
          <text x="188" y="44" fontFamily="IBM Plex Mono, monospace" fontSize={12} fontWeight={500} fill={INK}>NOVÉ PRKNO</text>
        </>
      )}
    </svg>
  );
}
