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
  skupina?: number; // pořadí při rozložení na díly (0 = spodní prkna … 4 = ohrádka / víko)
};

/* --- skladby dílů (vše v mm, počátek = zadní levý spodní roh) --- */

/** Bloková paleta (EUR a rozměrné): 3 spodní prkna, 9 špalíků, 3 příčná prkna, horní prkna. */
export function paleta(L: number, W: number, o: { y?: number; tmava?: boolean; nova?: boolean; epal?: boolean; prken?: number; ram?: boolean } = {}): Dil[] {
  const y0 = o.y ?? 0;
  const t = (ton: Ton): Ton => (o.tmava ? (ton === "spodek" ? "tmaveSpodek" : "tmave") : o.nova && ton !== "spodek" ? "nove" : ton);
  const XS = [0, L / 2 - 72.5, L - 145];
  const ZS: [number, number][] = [[0, 100], [W / 2 - 72.5, 145], [W - 100, 100]];
  const d: Dil[] = [];
  ZS.forEach(([z, dd]) => d.push({ x: 0, y: y0, z, w: L, h: 22, d: dd, ton: t("spodek"), vlakna: "x", skupina: 0 }));
  // rámová paleta (CP, 1200 × 1000 rámová): spodní prkna i napříč, mezi podélnými
  if (o.ram) XS.forEach((x) => [[100, W / 2 - 72.5], [W / 2 + 72.5, W - 100]].forEach(([za, zb]) =>
    d.push({ x, y: y0, z: za, w: 145, h: 22, d: zb - za, ton: t("spodek"), vlakna: "z", skupina: 0 })));
  // tma uvnitř palety: kreslí se před špalíky, takže mezerami je vidět stín, ne papír
  d.push({ x: 2, y: y0 + 22, z: 2, w: L - 4, h: 78, d: W - 4, ton: "stin", vrstva: -1, skupina: -1 });
  ZS.forEach(([z, dd], zi) => XS.forEach((x, xi) => d.push({ x, y: y0 + 22, z, w: 145, h: 78, d: dd, ton: t("spalik"), epal: o.epal && zi === 2 && xi !== 1, skupina: 1 })));
  XS.forEach((x) => d.push({ x, y: y0 + 100, z: 0, w: 145, h: 22, d: W, ton: t("drevo"), vlakna: "z", skupina: 2 }));
  // horní prkna: krajní a prostřední 145 mm, ostatní 100 mm, rovnoměrné mezery
  const n = o.prken ?? Math.max(5, Math.round(W / 160) | 1);
  const sirky = Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 || i === (n - 1) / 2 ? 145 : 100));
  const mezera = (W - sirky.reduce((a, b) => a + b, 0)) / (n - 1);
  let z = 0;
  sirky.forEach((s) => {
    const hreb: [number, number][] = [];
    XS.forEach((x) => { hreb.push([x + 40, z + s / 2]); hreb.push([x + 105, z + s / 2]); });
    d.push({ x: 0, y: y0 + 122, z, w: L, h: 22, d: s, ton: t("drevo"), vlakna: "x", hrebiky: hreb, skupina: 3 });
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
  return d.map((b) => ({ ...b, skupina: 4 }));
}

/** Víko na paletu: deska z prken a tři lišty zespodu. */
export function viko(L: number, W: number, y0: number): Dil[] {
  const d: Dil[] = [];
  [0.04, 0.5, 0.96].forEach((f) => d.push({ x: L * f - 35, y: y0, z: 0, w: 70, h: 22, d: W, ton: "spalik", vlakna: "z" }));
  const n = 7, s = (W - (n - 1) * 4) / n;
  for (let i = 0; i < n; i++) d.push({ x: 0, y: y0 + 22, z: i * (s + 4), w: L, h: 12, d: s, ton: "drevo", vlakna: "x" });
  return d.map((b) => ({ ...b, skupina: 4 }));
}

/* --- kreslení --- */

const P = (x: number, y: number, z: number): [number, number] => [(x * UX[0] + z * UZ[0]) * S, (x * UX[1] + z * UZ[1] - y) * S];
const pts = (a: [number, number][]) => a.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");

// pseudonáhoda se semínkem: stejný výkres pokaždé stejně
function rnd(seed: number) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

/* styl „tuš“: pérovka jako starý technický výkres (vzor: návrh A z Higgsfieldu, 8. 12. 2026).
   Plochy papír, stín šrafováním, dřevo kresbou: podélná vlákna, suky, na čelech letokruhy. */
type Pero = { cara: string; obrys: number; vlakno: number; hustota: number; papir: string; sraf: number; predek?: string; bok?: string; tma?: string; kresba?: string; kota?: number; stin?: number };
/* tuš: silný černý obrys, krémový papír, výrazné šrafy */
const TUS: Pero = { cara: INK, obrys: 1.25, vlakno: 0.32, hustota: 11, papir: "#f8f2e4", sraf: 1 };
/* sépie: jemná kresba perem (Rotring sépie) + měkké stínování tužkou, bílý papír (piny Lukáše 8. 12. 2026) */
/* tužka: grafit, měkké šedé stínování podle strany, jemná kresba dřeva, bílý papír (pin č. 4, vybral Lukáš 8. 12. 2026) */
const TUZKA: Pero = { cara: "#4a4947", obrys: 0.42, vlakno: 0.14, hustota: 6, papir: "#ffffff", sraf: 0.2, predek: "#f6f5f2", bok: "#e7e5e0", tma: "#d2cfc9", kresba: "#8c8984", kota: 0.4, stin: 0.3 };
const SEPIE: Pero = { cara: "#5a4637", obrys: 0.75, vlakno: 0.22, hustota: 6.5, papir: "#fffdf8", sraf: 0.5 };

function TusVzory({ id, pero }: { id: string; pero: Pero }) {
  const sraf = (n: string, krok: number, uhel: number, sila: number, krizem = false, pozadi = pero.papir) => (
    <pattern id={`${id}-${n}`} width={krok} height={krok} patternUnits="userSpaceOnUse" patternTransform={`rotate(${uhel})`}>
      <rect width={krok} height={krok} fill={pozadi} stroke="none" />
      <line x1={0} y1={0} x2={0} y2={krok} stroke={pero.cara} strokeOpacity={pero.sraf} strokeWidth={sila} />
      {krizem && <line x1={0} y1={0} x2={krok} y2={0} stroke={pero.cara} strokeOpacity={pero.sraf} strokeWidth={sila} />}
    </pattern>
  );
  return (
    <>
      {sraf("p", 3.2, 62, 0.28, false, pero.predek)}        {/* předek: řídké šrafy */}
      {sraf("b", 1.7, 62, 0.32, false, pero.bok)}        {/* bok: hustší šrafy */}
      {sraf("v", 2.2, -28, 0.3, false, pero.predek)}        {/* vršek ve stínu (spodní prkna, tmavé dřevo) */}
      {sraf("t", 1.1, 62, 0.42, true, pero.tma)}  {/* tma uvnitř palety: křížové šrafy */}
    </>
  );
}

type Plocha = (u: number, v: number) => [number, number]; // bod plochy v mm → výkres
type Suk = { u: number; v: number; ru: number; rv: number };

/** Podélná vlákna po ploše U × V (podél u), ohýbají se kolem suků. */
function vlaknaPlochy(F: Plocha, U: number, V: number, r: () => number, suky: Suk[], hustota = 11): string[] {
  const cary: string[] = [];
  const n = Math.max(1, Math.round(V / hustota));
  const krok = Math.max(6, U / 40);
  for (let k = 0; k < n; k++) {
    const v0 = ((k + 0.5 + (r() - 0.5) * 0.6) / n) * V;
    const a = r() * U * 0.15, e = U - r() * U * 0.15;
    const amp = Math.min(2.5, V * 0.05) * (0.5 + r()), fr = 0.004 + r() * 0.01, ph = r() * 6;
    const body: [number, number][] = [];
    for (let u = a; u <= e + 0.01; u += krok) {
      let v = v0 + Math.sin(u * fr + ph) * amp;
      suky.forEach((s) => {
        const dv = v - s.v, sila = Math.exp(-(((u - s.u) / (s.ru * 1.8)) ** 2)) * Math.max(0, 1 - Math.abs(dv) / (s.rv * 4));
        v += Math.sign(dv || 1) * s.rv * 1.5 * sila;
      });
      body.push(F(u, Math.min(V, Math.max(0, v))));
    }
    cary.push(pts(body));
  }
  return cary;
}

/** Suk: tři soustředné elipsy a tečka uprostřed. */
function sukCary(F: Plocha, s: Suk): string[] {
  return [1, 0.62, 0.3].map((m) => {
    const el: [number, number][] = [];
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 10) el.push(F(s.u + Math.cos(a) * s.ru * m, s.v + Math.sin(a) * s.rv * m));
    return pts(el);
  });
}

/** Letokruhy na čele (příčný řez) U × V: oblouky kolem dřeně, oříznuté na plochu. */
function letokruhy(F: Plocha, U: number, V: number, cu: number, cv: number, krok: number, ph: number): string[] {
  const rohy = [[0, 0], [U, 0], [0, V], [U, V]].map(([a, b]) => Math.hypot(a - cu, b - cv));
  const uvnitr = cu >= 0 && cu <= U && cv >= 0 && cv <= V;
  const rmin = uvnitr ? krok * 0.6 : Math.max(krok, Math.hypot(Math.max(0, -cu, cu - U), Math.max(0, -cv, cv - V)));
  const cary: string[] = [];
  for (let R = rmin; R <= Math.max(...rohy); R += krok) {
    let usek: [number, number][] = [];
    for (let a = 0; a <= Math.PI * 2 + 0.001; a += Math.min(0.15, 3 / R)) {
      const rr = R * (1 + 0.05 * Math.sin(3 * a + ph + R * 0.05));
      const u = cu + Math.cos(a) * rr, v = cv + Math.sin(a) * rr;
      if (u >= 0 && u <= U && v >= 0 && v <= V) usek.push(F(u, v));
      else { if (usek.length > 1) cary.push(pts(usek)); usek = []; }
    }
    if (usek.length > 1) cary.push(pts(usek));
  }
  return cary;
}

function DilSvg({ b, i, tus, id, pero }: { b: Dil; i: number; tus: boolean; id: string; pero: Pero }) {
  const { x, y, z, w, h, d } = b;
  const [top, front, side] = TONY[b.ton];
  const xr = x + w, yt = y + h, zf = z + d;
  const r = rnd(i + 7);
  const VRSEK = pts([P(x, yt, z), P(xr, yt, z), P(xr, yt, zf), P(x, yt, zf)]);
  const PREDEK = pts([P(x, y, zf), P(xr, y, zf), P(xr, yt, zf), P(x, yt, zf)]);
  const BOK = pts([P(xr, y, z), P(xr, y, zf), P(xr, yt, zf), P(xr, yt, z)]);

  const hrebiky = b.hrebiky?.map(([hx, hz], k) => { const p = P(hx, yt, hz); return <circle key={k} cx={p[0]} cy={p[1]} r={tus ? (pero.kota ? 0.5 : 0.8) : 0.9} fill={tus ? pero.cara : "#5b4a33"} stroke="none" />; });
  const nyty = b.ton === "kov" && [0.3, 0.7].map((f, k) => {
    const p = w > d ? P(x + w * 0.5, y + h * f, zf) : P(xr, y + h * f, z + d * 0.5);
    return <circle key={k} cx={p[0]} cy={p[1]} r={0.9} fill={tus ? pero.cara : "#6d7073"} stroke="none" />;
  });
  const epal = b.epal && (() => {
    const o = P(x, y, zf);
    return (
      <g transform={`matrix(${UX[0] * S} ${UX[1] * S} 0 ${-S} ${o[0]} ${o[1]})`} stroke="none">
        <ellipse cx={72.5} cy={39} rx={50} ry={21} fill={tus ? pero.papir : "none"} stroke={tus ? pero.cara : INK} strokeWidth={pero.kota && tus ? 2.2 : 4} />
        <text x={72.5} y={-30} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK} fontFamily="Archivo, sans-serif" transform="scale(1,-1)">EPAL</text>
      </g>
    );
  })();

  if (tus) {
    if (b.ton === "stin") return <g stroke="none"><polygon points={PREDEK} fill={`url(#${id}-t)`} /><polygon points={BOK} fill={`url(#${id}-t)`} /><polygon points={VRSEK} fill={`url(#${id}-t)`} /></g>;
    const kov = b.ton === "kov";
    const vrsekVeStinu = b.ton === "spodek" || b.ton === "tmave" || b.ton === "tmaveSpodek";
    const osa = b.vlakna ?? (b.ton === "spalik" ? "x" : undefined); // směr vláken dílu
    const cary: string[] = [];
    if (osa && !kov) {
      // vršek: podélná vlákna a suky
      const [U, V] = osa === "x" ? [w, d] : [d, w];
      const F: Plocha = osa === "x" ? (u, v) => P(x + u, yt, z + v) : (u, v) => P(x + v, yt, z + u);
      const suky: Suk[] = [];
      const nSuku = U > 300 ? (r() > 0.3 ? 1 : 0) + (U > 900 && r() > 0.5 ? 1 : 0) : r() > 0.6 ? 1 : 0;
      for (let k = 0; k < nSuku; k++) suky.push({ u: U * (0.15 + r() * 0.7), v: V * (0.3 + r() * 0.4), ru: Math.min(34, U * 0.16), rv: Math.min(11, V * 0.14) });
      cary.push(...vlaknaPlochy(F, U, V, r, suky, pero.hustota), ...suky.flatMap((s) => sukCary(F, s)));
      // čela a boky: podél vláken čáry, napříč letokruhy
      const predek: Plocha = (u, v) => P(x + u, y + v, zf);
      const bok: Plocha = (u, v) => P(xr, y + v, z + u);
      const cv = () => (h > 40 ? h * (r() * 0.6 - 0.3) : -(h * 1.5 + r() * 60));
      if (osa === "x") {
        cary.push(...vlaknaPlochy(predek, w, h, r, [], ((h > 40 ? 13 : 10) * pero.hustota) / 11));
        cary.push(...letokruhy(bok, d, h, d * (0.2 + r() * 0.6), cv(), h > 40 ? 7 : 4.5, r() * 6));
      } else {
        cary.push(...vlaknaPlochy(bok, d, h, r, [], ((h > 40 ? 13 : 10) * pero.hustota) / 11));
        cary.push(...letokruhy(predek, w, h, w * (0.2 + r() * 0.6), cv(), h > 40 ? 7 : 4.5, r() * 6));
      }
    }
    return (
      <g>
        <polygon points={VRSEK} fill={kov ? "#efede7" : vrsekVeStinu ? `url(#${id}-v)` : pero.papir} />
        <polygon points={PREDEK} fill={`url(#${id}-p)`} />
        <polygon points={BOK} fill={`url(#${id}-b)`} />
        <g stroke={pero.kresba ?? pero.cara} strokeWidth={pero.vlakno} fill="none" strokeLinecap="round">{cary.map((c, k) => <polyline key={k} points={c} />)}</g>
        <g fill="none" stroke={pero.cara} strokeWidth={pero.obrys}><polygon points={VRSEK} /><polygon points={PREDEK} /><polygon points={BOK} /></g>
        {hrebiky}{nyty}{epal}
      </g>
    );
  }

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
      <polygon points={PREDEK} fill={front} />
      <polygon points={BOK} fill={side} />
      <polygon points={VRSEK} fill={top} />
    </g>
  );
  return (
    <g>
      <polygon points={VRSEK} fill={top} />
      <polygon points={PREDEK} fill={front} />
      <polygon points={BOK} fill={side} />
      {b.ton !== "kov" && <polygon points={VRSEK} fill={r() > 0.5 ? "#000" : "#fff"} fillOpacity={r() * 0.07} stroke="none" />}
      <g stroke="none">{vlakna}</g>
      {hrebiky}{nyty}{epal}
    </g>
  );
}

type Kota = { a: [number, number, number]; b: [number, number, number]; posun: [number, number, number]; text: string };

function KotaSvg({ k, id, pero }: { k: Kota; id: string; pero?: Pero }) {
  const barva = pero?.kota ? pero.cara : INK, sila = pero?.kota ?? 0.8;
  const A = P(...k.a), B = P(...k.b);
  const A2 = P(k.a[0] + k.posun[0], k.a[1] + k.posun[1], k.a[2] + k.posun[2]);
  const B2 = P(k.b[0] + k.posun[0], k.b[1] + k.posun[1], k.b[2] + k.posun[2]);
  const ux = (A2[0] - A[0]), uy = (A2[1] - A[1]); const ul = Math.hypot(ux, uy) || 1;
  const ex = (ux / ul) * 5, ey = (uy / ul) * 5; // přesah pomocné čáry
  let uhel = (Math.atan2(B2[1] - A2[1], B2[0] - A2[0]) * 180) / Math.PI;
  if (uhel > 90) uhel -= 180; if (uhel < -90) uhel += 180;
  const od = Math.hypot(B2[0] - A2[0], B2[1] - A2[1]) < 45 ? 16 : 9; // krátká kóta: text dál od čáry
  const m: [number, number] = [(A2[0] + B2[0]) / 2 + (ux / ul) * od, (A2[1] + B2[1]) / 2 + (uy / ul) * od];
  return (
    <g stroke={barva} strokeWidth={sila} fill="none">
      <line x1={A[0]} y1={A[1]} x2={A2[0] + ex} y2={A2[1] + ey} strokeWidth={0.5} />
      <line x1={B[0]} y1={B[1]} x2={B2[0] + ex} y2={B2[1] + ey} strokeWidth={0.5} />
      <line x1={A2[0]} y1={A2[1]} x2={B2[0]} y2={B2[1]} markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`} />
      <text x={m[0]} y={m[1]} transform={`rotate(${uhel} ${m[0]} ${m[1]})`} textAnchor="middle" dominantBaseline="middle" stroke="none" fill={barva} fontFamily="IBM Plex Mono, monospace" fontWeight={pero?.kota ? 400 : 600} fontSize={pero?.kota ? 9.5 : 11}>{k.text}</text>
    </g>
  );
}

export type Model =
  | { typ: "paleta"; rozmer: [number, number]; kusu?: number; epal?: boolean; tmava?: boolean; nova?: boolean; ram?: boolean }
  | { typ: "ohradka"; rozmer: [number, number]; ohradek?: number; tmava?: boolean; nova?: boolean }
  | { typ: "viko"; rozmer: [number, number] };

const GAP = 270;     // mezera mezi vrstvami rozložené palety v mm
const GAP_NAD = 300; // o kolik je zvednutá ohrádka nebo víko nad paletou

export function Vykres({ model, label, koty = true, className = "", styl = "barva", rozlozit = false }:
  { model: Model; label: string; koty?: boolean; className?: string; styl?: "barva" | "tus" | "sepie" | "tuzka"; rozlozit?: boolean }) {
  const tus = styl !== "barva";
  const pero = styl === "sepie" ? SEPIE : styl === "tuzka" ? TUZKA : TUS;
  const id = "vk" + Array.from(label + JSON.stringify(model) + styl + rozlozit).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const [L, W] = model.rozmer;
  let dily: Dil[] = [];
  let vyska = 0;
  const jednaPaleta = model.typ === "paleta" && (model.kusu ?? 1) === 1;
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

  // rozložení na díly: paleta po vrstvách, ohrádka / víko zvednuté nad paletou
  const posun = (b: Dil) => !rozlozit ? 0 : jednaPaleta ? (b.skupina ?? 0) * GAP : (b.skupina ?? 0) >= 4 ? GAP_NAD : 0;
  if (rozlozit) dily = dily.filter((b) => !(jednaPaleta && b.skupina === -1)).map((b) => ({ ...b, y: b.y + posun(b) }));

  // pořadí kreslení: odspodu nahoru po vrstvách, odzadu dopředu, zleva doprava, kov naposled
  const patro = (b: Dil) => Math.floor(b.y / 10);
  dily = dily.map((b, i) => ({ ...b, _i: i } as Dil & { _i: number })).sort((a, b) => patro(a) - patro(b) || (a.vrstva ?? 0) - (b.vrstva ?? 0) || a.z - b.z || a.x - b.x);

  const K: Kota[] = koty ? [
    { a: [0, 0, W], b: [L, 0, W], posun: [0, 0, 260], text: String(L) },
    { a: [L, 0, 0], b: [L, 0, W], posun: [260, 0, 0], text: String(W) },
  ] : [];
  if (koty && !(rozlozit && jednaPaleta)) {
    if (model.typ === "ohradka") { if (!rozlozit) K.push({ a: [L, 144, W], b: [L, vyska, W], posun: [330, 0, 0], text: String(vyska - 144) }); }
    else K.push({ a: [L, 0, W], b: [L, vyska, W], posun: [330, 0, 0], text: String(vyska) });
  }

  // vodicí čáry a čísla kroků u rozloženého výkresu
  const vodici: [number, number, number, number][] = []; // x, z, y od, y do
  const kroky: { y: number; text: string }[] = [];
  if (rozlozit && jednaPaleta) {
    [72.5, L - 72.5].forEach((x) => [50, W - 50].forEach((z) => vodici.push([x, z, 22, 3 * GAP + 122])));
    const p = model as Extract<Model, { typ: "paleta" }>;
    const prken = dily.filter((b) => b.skupina === 3).length;
    kroky.push(
      { y: 11, text: `1  spodní prkna · ${p.ram ? 9 : 3} ks` },
      { y: GAP + 61, text: "2  špalíky · 9 ks" },
      { y: 2 * GAP + 111, text: "3  příčná prkna · 3 ks" },
      { y: 3 * GAP + 133, text: `4  horní prkna · ${prken} ks` },
    );
  } else if (rozlozit) {
    [[0, 0], [L, 0], [0, W], [L, W]].forEach(([x, z]) => vodici.push([x, z, 144, 144 + GAP_NAD]));
    kroky.push({ y: 72, text: "1  europaleta" }, { y: 144 + GAP_NAD + 100, text: model.typ === "ohradka" ? "2  ohrádka · panty v rozích" : "2  víko" });
  }

  // ohraničení: všechny rohy dílů, kót a popisků kroků + okraj
  const body: [number, number][] = [];
  dily.forEach((b) => [b.x, b.x + b.w].forEach((x) => [b.y, b.y + b.h].forEach((y) => [b.z, b.z + b.d].forEach((z) => body.push(P(x, y, z))))));
  K.forEach((k) => [k.a, k.b].forEach((q) => body.push(P(q[0] + k.posun[0] * 1.5, q[1] + k.posun[1], q[2] + k.posun[2] * 1.5))));
  kroky.forEach((k) => { const p = P(0, k.y, W); body.push([p[0] - 16 - k.text.length * 6.2, p[1] - 8]); });
  const xs = body.map((p) => p[0]), ys = body.map((p) => p[1]);
  const pad = 14, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, vw = Math.max(...xs) - x0 + pad, vh = Math.max(...ys) - y0 + pad;
  // stín pod předmětem
  const stin = pts([P(-40, 0, -40), P(L + 60, 0, -40), P(L + 60, 0, W + 60), P(-40, 0, W + 60)].map(([a, b]) => [a + 6, b + 4]));

  return (
    <svg className={className} viewBox={`${x0.toFixed(1)} ${y0.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`} role="img" aria-label={label}>
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth={tus && pero.kota ? 7 : 5} markerHeight={tus && pero.kota ? 7 : 5} orient="auto-start-reverse">
          {tus && pero.kota ? <path d="M0 1.5 L10 5 L0 8.5" fill="none" stroke={pero.cara} strokeWidth={1.3} /> : <path d="M0 1 L10 5 L0 9 z" fill={INK} />}
        </marker>
        {tus && <TusVzory id={id} pero={pero} />}
      </defs>
      {tus
        ? <polygon points={stin} fill={`url(#${id}-v)`} opacity={pero.stin ?? 0.55} />
        : <polygon points={stin} fill={INK} opacity={0.07} />}
      <g stroke={INK} strokeWidth={0.55} strokeDasharray="3 2.2" fill="none">
        {vodici.map(([x, z, a, b], i) => { const A = P(x, a, z), B = P(x, b, z); return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} />; })}
      </g>
      <g stroke={tus ? pero.cara : INK} strokeWidth={tus ? pero.obrys : 0.9} strokeLinejoin="round">
        {dily.map((b) => <DilSvg key={(b as Dil & { _i: number })._i} b={b} i={(b as Dil & { _i: number })._i} tus={tus} id={id} pero={pero} />)}
      </g>
      {kroky.map((k, i) => {
        const p = P(0, k.y, W);
        const [cislo, ...zbytek] = k.text.split("  ");
        return (
          <g key={i} fontFamily="IBM Plex Mono, monospace" fill={INK}>
            <line x1={p[0] - 4} y1={p[1]} x2={p[0] - 14} y2={p[1]} stroke={INK} strokeWidth={0.5} />
            <text x={p[0] - 18} y={p[1]} textAnchor="end" dominantBaseline="middle" fontSize={10}>{zbytek.join("  ")}</text>
            <circle cx={p[0] - 26 - zbytek.join("  ").length * 6.05} cy={p[1]} r={6} fill={tus ? pero.papir : "#fff"} stroke={INK} strokeWidth={0.8} />
            <text x={p[0] - 26 - zbytek.join("  ").length * 6.05} y={p[1] + 0.5} textAnchor="middle" dominantBaseline="middle" fontSize={8.5} fontWeight={600}>{cislo}</text>
          </g>
        );
      })}
      {K.map((k, i) => <KotaSvg key={i} k={k} id={id} pero={tus ? pero : undefined} />)}
    </svg>
  );
}
