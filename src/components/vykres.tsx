/* Výkres palety, ohrádky nebo víka ve stylu značky „živý výkres“:
   pohled shora zepředu (izometrie), díly ve skutečných rozměrech v mm,
   světlé dřevo ve třech odstínech podle strany, letokruhy, hřebíky, kovové panty,
   černý obrys a kóty jako na technickém výkresu. Podklad (čtverečkovaný papír) dává rodič.
   Pravidla stylu a postup: skill „vykresy-palet“. */

const INK = "#231F20";

// izometrie: osa x = délka (doprava dolů), osa z = šířka (k divákovi, doleva dolů), y = výška
const UX: [number, number] = [0.86, 0.3];
const UZ: [number, number] = [-0.5, 0.29];
const S = 0.22; // px na mm ve viewBoxu

type Ton = "drevo" | "spalik" | "spodek" | "kov" | "tmave" | "tmaveSpodek" | "nove" | "stin";
const TONY: Record<Ton, [string, string, string]> = {
  //         vršek      předek     bok
  drevo:   ["#f2e6cf", "#dfcba7", "#cbb48c"],
  spalik:  ["#e8d8b8", "#d3bd96", "#bca37a"],
  spodek:  ["#b8a27c", "#dfcba7", "#cbb48c"], // vršek spodních prken je ve stínu palety
  kov:     ["#d9dadb", "#b9bbbd", "#9fa2a5"],
  tmave:   ["#cdbfa9", "#b3a58f", "#9a8c77"],
  tmaveSpodek: ["#9a8d78", "#b3a58f", "#9a8c77"],
  nove:    ["#f8ecd2", "#ead5ac", "#d9bf8f"],
  stin:    ["#6f5d43", "#5f4f38", "#54452f"], // vnitřek palety: mezi špalíky je tma, ne papír
};

type Dil = {
  x: number; y: number; z: number; w: number; h: number; d: number;
  ton: Ton;
  vrstva?: number;   // pořadí kreslení ve stejné výšce (kov až po dřevě)
  vlakna?: "x" | "z"; // směr letokruhů na vršku
  hrebiky?: [number, number][]; // body na vršku (x, z) v mm
  epal?: boolean;   // značka EPAL na předku špalíku
};

/* --- skladby dílů (vše v mm, počátek = zadní levý spodní roh) --- */

/** Bloková paleta (EUR a rozměrné): 3 spodní prkna, 9 špalíků, 3 příčná prkna, horní prkna. */
export function paleta(L: number, W: number, o: { y?: number; tmava?: boolean; nova?: boolean; epal?: boolean; prken?: number; ram?: boolean } = {}): Dil[] {
  const y0 = o.y ?? 0;
  const t = (ton: Ton): Ton => (o.tmava ? (ton === "spodek" ? "tmaveSpodek" : "tmave") : o.nova && ton !== "spodek" ? "nove" : ton);
  const XS = [0, L / 2 - 72.5, L - 145];
  const ZS: [number, number][] = [[0, 100], [W / 2 - 72.5, 145], [W - 100, 100]];
  const d: Dil[] = [];
  ZS.forEach(([z, dd]) => d.push({ x: 0, y: y0, z, w: L, h: 22, d: dd, ton: t("spodek"), vlakna: "x" }));
  // rámová paleta (CP, 1200 × 1000 rámová): spodní prkna i napříč, mezi podélnými
  if (o.ram) XS.forEach((x) => [[100, W / 2 - 72.5], [W / 2 + 72.5, W - 100]].forEach(([za, zb]) =>
    d.push({ x, y: y0, z: za, w: 145, h: 22, d: zb - za, ton: t("spodek"), vlakna: "z" })));
  // tma uvnitř palety: kreslí se před špalíky, takže mezerami je vidět stín, ne papír
  d.push({ x: 2, y: y0 + 22, z: 2, w: L - 4, h: 78, d: W - 4, ton: "stin", vrstva: -1 });
  ZS.forEach(([z, dd], zi) => XS.forEach((x, xi) => d.push({ x, y: y0 + 22, z, w: 145, h: 78, d: dd, ton: t("spalik"), epal: o.epal && zi === 2 && xi !== 1 })));
  XS.forEach((x) => d.push({ x, y: y0 + 100, z: 0, w: 145, h: 22, d: W, ton: t("drevo"), vlakna: "z" }));
  // horní prkna: krajní a prostřední 145 mm, ostatní 100 mm, rovnoměrné mezery
  const n = o.prken ?? Math.max(5, Math.round(W / 160) | 1);
  const sirky = Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 || i === (n - 1) / 2 ? 145 : 100));
  const mezera = (W - sirky.reduce((a, b) => a + b, 0)) / (n - 1);
  let z = 0;
  sirky.forEach((s) => {
    const hreb: [number, number][] = [];
    XS.forEach((x) => { hreb.push([x + 40, z + s / 2]); hreb.push([x + 105, z + s / 2]); });
    d.push({ x: 0, y: y0 + 122, z, w: L, h: 22, d: s, ton: t("drevo"), vlakna: "x", hrebiky: hreb });
    z += s + mezera;
  });
  return d;
}

/** Skládací ohrádka (nástavec): 4 prkna 200 mm vysoká, 20 mm silná, kovové panty v rozích. */
export function ohradka(L: number, W: number, y0: number, o: { tmava?: boolean; nova?: boolean } = {}): Dil[] {
  const H = 200, T = 20;
  const ton: Ton = o.tmava ? "tmave" : o.nova ? "nove" : "drevo";
  const d: Dil[] = [
    { x: 0, y: y0, z: 0, w: L, h: H, d: T, ton, vlakna: "x" },          // zadní
    { x: 0, y: y0, z: T, w: T, h: H, d: W - 2 * T, ton, vlakna: "z" },  // levá
    { x: L - T, y: y0, z: T, w: T, h: H, d: W - 2 * T, ton, vlakna: "z" }, // pravá
    { x: 0, y: y0, z: W - T, w: L, h: H, d: T, ton, vlakna: "x" },      // přední
  ];
  // panty: plech 70 × 60 mm, dva na každém viditelném rohu (nahoře a dole)
  const pant = (x: number, z: number, w: number, dd: number) =>
    [y0 + 18, y0 + H - 78].forEach((y) => d.push({ x, y, z, w, h: 60, d: dd, ton: "kov", vrstva: 1 }));
  pant(-3, W - 3, 70, 6);         // přední levý roh, čelo
  pant(L - 70, W, 73, 3);         // přední pravý roh, čelo
  pant(L, W - 70, 3, 70);         // přední pravý roh, bok
  pant(L, 0, 3, 70);              // zadní pravý roh, bok
  return d;
}

/** Víko na paletu: deska z prken a tři lišty zespodu. */
export function viko(L: number, W: number, y0: number): Dil[] {
  const d: Dil[] = [];
  [0.04, 0.5, 0.96].forEach((f) => d.push({ x: L * f - 35, y: y0, z: 0, w: 70, h: 22, d: W, ton: "spalik", vlakna: "z" }));
  const n = 7, s = (W - (n - 1) * 4) / n;
  for (let i = 0; i < n; i++) d.push({ x: 0, y: y0 + 22, z: i * (s + 4), w: L, h: 12, d: s, ton: "drevo", vlakna: "x" });
  return d;
}

/* --- kreslení --- */

const P = (x: number, y: number, z: number): [number, number] => [(x * UX[0] + z * UZ[0]) * S, (x * UX[1] + z * UZ[1] - y) * S];
const pts = (a: [number, number][]) => a.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");

// pseudonáhoda se semínkem: stejný výkres pokaždé stejně
function rnd(seed: number) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

function DilSvg({ b, i }: { b: Dil; i: number }) {
  const { x, y, z, w, h, d } = b;
  const [top, front, side] = TONY[b.ton];
  const xr = x + w, yt = y + h, zf = z + d;
  const r = rnd(i + 7);
  const vlakna: JSX.Element[] = [];
  if (b.vlakna && b.ton !== "kov" && b.ton !== "stin") {
    const pocet = 2 + Math.floor(r() * 2);
    for (let k = 0; k < pocet; k++) {
      const f = 0.2 + r() * 0.6, a = 0.08 + r() * 0.25, e = 0.65 + r() * 0.3;
      const [p1, p2] = b.vlakna === "x"
        ? [P(x + w * a, yt, z + d * f), P(x + w * e, yt, z + d * (f + (r() - 0.5) * 0.15))]
        : [P(x + w * f, yt, z + d * a), P(x + w * (f + (r() - 0.5) * 0.15), yt, z + d * e)];
      vlakna.push(<line key={k} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke="#8a6f45" strokeOpacity={0.35} strokeWidth={0.6} strokeLinecap="round" />);
    }
  }
  if (b.ton === "stin") return (
    <g stroke="none">
      <polygon points={pts([P(x, y, zf), P(xr, y, zf), P(xr, yt, zf), P(x, yt, zf)])} fill={front} />
      <polygon points={pts([P(xr, y, z), P(xr, y, zf), P(xr, yt, zf), P(xr, yt, z)])} fill={side} />
      <polygon points={pts([P(x, yt, z), P(xr, yt, z), P(xr, yt, zf), P(x, yt, zf)])} fill={top} />
    </g>
  );
  return (
    <g>
      <polygon points={pts([P(x, yt, z), P(xr, yt, z), P(xr, yt, zf), P(x, yt, zf)])} fill={top} />
      <polygon points={pts([P(x, y, zf), P(xr, y, zf), P(xr, yt, zf), P(x, yt, zf)])} fill={front} />
      <polygon points={pts([P(xr, y, z), P(xr, y, zf), P(xr, yt, zf), P(xr, yt, z)])} fill={side} />
      {b.ton !== "kov" && (
        <polygon points={pts([P(x, yt, z), P(xr, yt, z), P(xr, yt, zf), P(x, yt, zf)])} fill={r() > 0.5 ? "#000" : "#fff"} fillOpacity={r() * 0.07} stroke="none" />
      )}
      <g stroke="none">{vlakna}</g>
      {b.hrebiky?.map(([hx, hz], k) => { const p = P(hx, yt, hz); return <circle key={k} cx={p[0]} cy={p[1]} r={0.9} fill="#5b4a33" stroke="none" />; })}
      {b.ton === "kov" && [0.3, 0.7].map((f, k) => {
        const p = w > d ? P(x + w * 0.5, y + h * f, zf) : P(xr, y + h * f, z + d * 0.5);
        return <circle key={k} cx={p[0]} cy={p[1]} r={0.9} fill="#6d7073" stroke="none" />;
      })}
      {b.epal && (() => {
        const o = P(x, y, zf);
        return (
          <g transform={`matrix(${UX[0] * S} ${UX[1] * S} 0 ${-S} ${o[0]} ${o[1]})`} stroke="none">
            <ellipse cx={72.5} cy={39} rx={50} ry={21} fill="none" stroke={INK} strokeWidth={4} />
            <text x={72.5} y={-30} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK} fontFamily="Archivo, sans-serif" transform="scale(1,-1)">EPAL</text>
          </g>
        );
      })()}
    </g>
  );
}

type Kota = { a: [number, number, number]; b: [number, number, number]; posun: [number, number, number]; text: string };

function KotaSvg({ k }: { k: Kota }) {
  const A = P(...k.a), B = P(...k.b);
  const A2 = P(k.a[0] + k.posun[0], k.a[1] + k.posun[1], k.a[2] + k.posun[2]);
  const B2 = P(k.b[0] + k.posun[0], k.b[1] + k.posun[1], k.b[2] + k.posun[2]);
  const ux = (A2[0] - A[0]), uy = (A2[1] - A[1]); const ul = Math.hypot(ux, uy) || 1;
  const ex = (ux / ul) * 5, ey = (uy / ul) * 5; // přesah pomocné čáry
  let uhel = (Math.atan2(B2[1] - A2[1], B2[0] - A2[0]) * 180) / Math.PI;
  if (uhel > 90) uhel -= 180; if (uhel < -90) uhel += 180;
  const m: [number, number] = [(A2[0] + B2[0]) / 2 + (ux / ul) * 9, (A2[1] + B2[1]) / 2 + (uy / ul) * 9];
  return (
    <g stroke={INK} strokeWidth={0.8} fill="none">
      <line x1={A[0]} y1={A[1]} x2={A2[0] + ex} y2={A2[1] + ey} strokeWidth={0.5} />
      <line x1={B[0]} y1={B[1]} x2={B2[0] + ex} y2={B2[1] + ey} strokeWidth={0.5} />
      <line x1={A2[0]} y1={A2[1]} x2={B2[0]} y2={B2[1]} markerStart="url(#vk-a)" markerEnd="url(#vk-a)" />
      <text x={m[0]} y={m[1]} transform={`rotate(${uhel} ${m[0]} ${m[1]})`} textAnchor="middle" dominantBaseline="middle" stroke="none" fill={INK} fontFamily="IBM Plex Mono, monospace" fontWeight={600} fontSize={11}>{k.text}</text>
    </g>
  );
}

export type Model =
  | { typ: "paleta"; rozmer: [number, number]; kusu?: number; epal?: boolean; tmava?: boolean; nova?: boolean; ram?: boolean }
  | { typ: "ohradka"; rozmer: [number, number]; ohradek?: number; tmava?: boolean; nova?: boolean }
  | { typ: "viko"; rozmer: [number, number] };

export function Vykres({ model, label, koty = true, className = "" }: { model: Model; label: string; koty?: boolean; className?: string }) {
  const [L, W] = model.rozmer;
  let dily: Dil[] = [];
  let vyska = 0;
  if (model.typ === "paleta") {
    const n = model.kusu ?? 1;
    for (let i = 0; i < n; i++) dily.push(...paleta(L, W, { y: i * 144, epal: model.epal, tmava: model.tmava, nova: model.nova, ram: model.ram }));
    vyska = n * 144;
  } else if (model.typ === "ohradka") {
    dily = paleta(L, W, {});
    const n = model.ohradek ?? 1;
    for (let i = 0; i < n; i++) dily.push(...ohradka(L, W, 144 + i * 200, { tmava: model.tmava, nova: model.nova }));
    vyska = 144 + n * 200;
  } else {
    dily = paleta(L, W, {});
    dily.push(...viko(L, W, 144 + 60));
    vyska = 144 + 60 + 34;
  }
  // pořadí kreslení: odspodu nahoru po vrstvách, odzadu dopředu, zleva doprava, kov naposled
  const patro = (b: Dil) => Math.floor(b.y / 10);
  dily = dily.map((b, i) => ({ ...b, _i: i } as Dil & { _i: number })).sort((a, b) => patro(a) - patro(b) || (a.vrstva ?? 0) - (b.vrstva ?? 0) || a.z - b.z || a.x - b.x);

  const K: Kota[] = koty ? [
    { a: [0, 0, W], b: [L, 0, W], posun: [0, 0, 260], text: String(L) },
    { a: [L, 0, 0], b: [L, 0, W], posun: [260, 0, 0], text: String(W) },
    { a: [L, 0, W], b: [L, vyska, W], posun: [330, 0, 0], text: String(model.typ === "ohradka" ? 200 * (model.ohradek ?? 1) : vyska) },
  ] : [];
  if (koty && model.typ === "ohradka") K[2] = { a: [L, 144, W], b: [L, vyska, W], posun: [330, 0, 0], text: String(vyska - 144) };

  // ohraničení: všechny rohy dílů a kót + okraj
  const body: [number, number][] = [];
  dily.forEach((b) => [b.x, b.x + b.w].forEach((x) => [b.y, b.y + b.h].forEach((y) => [b.z, b.z + b.d].forEach((z) => body.push(P(x, y, z))))));
  K.forEach((k) => [k.a, k.b].forEach((q) => body.push(P(q[0] + k.posun[0] * 1.5, q[1] + k.posun[1], q[2] + k.posun[2] * 1.5))));
  const xs = body.map((p) => p[0]), ys = body.map((p) => p[1]);
  const pad = 14, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, vw = Math.max(...xs) - x0 + pad, vh = Math.max(...ys) - y0 + pad;
  // stín pod předmětem
  const stin = pts([P(-40, 0, -40), P(L + 60, 0, -40), P(L + 60, 0, W + 60), P(-40, 0, W + 60)].map(([a, b]) => [a + 6, b + 4]));

  return (
    <svg className={className} viewBox={`${x0.toFixed(1)} ${y0.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`} role="img" aria-label={label}>
      <defs>
        <marker id="vk-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={INK} />
        </marker>
      </defs>
      <polygon points={stin} fill={INK} opacity={0.07} />
      <g stroke={INK} strokeWidth={0.9} strokeLinejoin="round">
        {dily.map((b) => <DilSvg key={(b as Dil & { _i: number })._i} b={b} i={(b as Dil & { _i: number })._i} />)}
      </g>
      {K.map((k, i) => <KotaSvg key={i} k={k} />)}
    </svg>
  );
}
