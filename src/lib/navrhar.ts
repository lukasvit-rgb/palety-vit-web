/* Orientační návrh nové palety na míru (návrhář na stránce Zakázková výroba).
   Pravidla podle Lukáše 9. 12. 2026:
   - síla prken podle nosnosti: do 500 kg 15 mm, do 1 000 kg 20 mm, víc 22 mm,
   - ližiny (spodní prkna po délce) jsou skoro vždy 3,
   - svlaky (příčná prkna na špalících) přibývají s délkou: velkoformátové palety 1 600 až 2 500 mm mají až 5,
   - čím větší nosnost, tím větší špalík a s ním i širší svlak,
   - nejmenší paleta 400 × 600 (čtvrtpaleta).
   Hranice svlaků a velikosti špalíků jsou návrh AI týmu, Lukáš je má potvrdit. Výsledek je vždy jen orientační. */

export type Nosnost = 500 | 1000 | 1500;

export const LIMITY = { min: 400, maxDelka: 2500, maxSirka: 1600 };

export type Zadani = { delka: number; sirka: number; nosnost: Nosnost };

export type Navrh = {
  L: number; W: number; // L = delší strana (po ní běží horní prkna a ližiny)
  tl: number; // síla horních prken, mm
  tlSlak: number; tlLizina: number; // síla svlaků a ližin, mm
  vlastni?: boolean; // konstrukce podle přesného zadání zákazníka
  horni: number; sirkaPrkna: number; mezera: number;
  slaky: number; lizin: number; spaliku: number;
  spalik: [number, number, number]; // délka × šířka × výška, mm
  vyska: number; hmotnost: number;
};

// rozměr se nezaokrouhluje; mimo rozsah se jen pro výpočet stáhne do mezí (návrhář to zákazníkovi řekne)
const omez = (x: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(x) || a));

export function navrhni(z: Zadani): Navrh {
  const a = omez(z.delka, LIMITY.min, LIMITY.maxDelka), b = omez(z.sirka, LIMITY.min, LIMITY.maxSirka);
  const L = Math.max(a, b), W = Math.min(a, b);
  const tl = z.nosnost <= 500 ? 15 : z.nosnost <= 1000 ? 20 : 22;
  // svlaky: do 1 200 mm 3, do 1 600 mm 4, delší 5
  const slaky = L <= 1200 ? 3 : L <= 1600 ? 4 : 5;
  const lizin = 3;
  // špalík: délka podle nosnosti (svlak je stejně široký), šířka 100, výška 78
  // u malých palet (do 800 mm) zůstává špalík 100 mm, větší by se na ně nevešel
  const spalik: [number, number, number] = [L <= 800 ? 100 : z.nosnost <= 500 ? 100 : z.nosnost <= 1000 ? 120 : 145, 100, 78];
  // horní prkna 100 mm, mezera podle nosnosti (těžší zboží = hustší prkna)
  const sirkaPrkna = 100;
  const maxMezera = z.nosnost <= 500 ? 100 : z.nosnost <= 1000 ? 70 : 45;
  // mezera aspoň 20 mm, ať prkna nejsou natěsno
  const horni = Math.max(3, Math.min(Math.ceil((W + maxMezera) / (sirkaPrkna + maxMezera)), Math.floor((W + 20) / (sirkaPrkna + 20))));
  return dopocti({ L, W, tl, tlSlak: tl, tlLizina: tl, horni, sirkaPrkna, slaky, lizin, spalik });
}

type Zaklad = Pick<Navrh, "L" | "W" | "tl" | "tlSlak" | "tlLizina" | "horni" | "sirkaPrkna" | "slaky" | "lizin" | "spalik" | "vlastni">;
// mezera, počet špalíků, výška a hmotnost ze základních rozměrů
function dopocti(b: Zaklad): Navrh {
  const { L, W, horni, sirkaPrkna, slaky, lizin, spalik } = b;
  const mezera = horni > 1 ? Math.round((W - horni * sirkaPrkna) / (horni - 1)) : 0;
  const vyska = b.tl + b.tlSlak + b.tlLizina + spalik[2];
  // hmotnost: smrk kolem 470 kg/m³, špalíky počítané 550 kg/m³ (materiál špalíků se v návrháři neuvádí, rozhodnutí Lukáše 9. 12.)
  const m3 = (horni * L * sirkaPrkna * b.tl + slaky * W * spalik[0] * b.tlSlak + lizin * L * spalik[1] * b.tlLizina) / 1e9;
  const spalikM3 = slaky * lizin * spalik[0] * spalik[1] * spalik[2] / 1e9;
  const hmotnost = Math.round(m3 * 470 + spalikM3 * 550);
  return { ...b, mezera, spaliku: slaky * lizin, vyska, hmotnost };
}

/* přesné zadání zákazníka (přání Lukáše 9. 12.: kdo zná rozměry každého prkna, zadá je a výkres vznikne podle nich).
   Šířka svlaků = délka špalíku, šířka ližin = šířka špalíku. */
export type Vlastni = { horni: number; sirkaPrkna: number; tl: number; slaky: number; tlSlak: number; lizin: number; tlLizina: number; spalik: [number, number, number] };
export const MEZE: Record<string, [number, number]> = {
  horni: [2, 25], sirkaPrkna: [40, 250], tl: [10, 50], slaky: [2, 7], tlSlak: [10, 50], lizin: [2, 5], tlLizina: [10, 50],
  spalikD: [60, 200], spalikS: [60, 200], spalikV: [50, 150],
};
export const zVlastniho = (n: Navrh, v: Vlastni): Navrh => dopocti({ L: n.L, W: n.W, ...v, vlastni: true });
export const vlastniZ = (n: Navrh): Vlastni => ({ horni: n.horni, sirkaPrkna: n.sirkaPrkna, tl: n.tl, slaky: n.slaky, tlSlak: n.tlSlak, lizin: n.lizin, tlLizina: n.tlLizina, spalik: [...n.spalik] as [number, number, number] });

const cislo = (n: number) => n.toLocaleString("cs-CZ");
export const vRozsahu = (z: Zadani) =>
  z.delka >= LIMITY.min && z.sirka >= LIMITY.min && Math.max(z.delka, z.sirka) <= LIMITY.maxDelka && Math.min(z.delka, z.sirka) <= LIMITY.maxSirka;
// popis pro poptávku: rozměr přesně tak, jak ho zákazník zadal (pořadí i milimetry)
export const popis = (z: Zadani, n: Navrh) =>
  n.vlastni
    ? `Nová paleta na míru ${cislo(z.delka)} × ${cislo(z.sirka)} mm, nosnost do ${cislo(z.nosnost)} kg, konstrukce podle zákazníka: ${n.horni} horních prken ${n.sirkaPrkna} × ${n.tl} mm, ${n.slaky} svlaků ${n.spalik[0]} × ${n.tlSlak} mm, ${n.lizin} ližin ${n.spalik[1]} × ${n.tlLizina} mm, ${n.spaliku} špalíků ${n.spalik.join(" × ")} mm`
    : `Nová paleta na míru ${cislo(z.delka)} × ${cislo(z.sirka)} mm, nosnost do ${cislo(z.nosnost)} kg, ${n.horni} horních prken ${n.tl} mm, ${n.slaky} ${n.slaky < 5 ? "svlaky" : "svlaků"}, ${n.spaliku} špalíků`;
