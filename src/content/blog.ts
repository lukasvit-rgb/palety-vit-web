/* Články blogu. Položka s koncept: true slouží jako vzor rozvržení: není v seznamu
   a vyhledávače ji neindexují. Nový článek = nová položka bez koncept. */
export type Clanek = {
  slug: string;
  nazev: string;
  perex: string;
  datum: string; // RRRR-MM-DD
  tema: string;
  bloky: ({ h2: string } | { p: string } | { li: string[] })[];
  koncept?: boolean;
};

export const CLANKY: Clanek[] = [
  {
    slug: "eur-paleta-trida-a-a-b",
    nazev: "EUR paleta třídy A a B: v čem se liší",
    perex: "Obě unesou stejně a obě se dají dál měnit. Rozdíl je hlavně ve vzhledu a v tom, kolikrát už paleta jela.",
    datum: "2026-12-02",
    tema: "EUR palety",
    koncept: true,
    bloky: [
      { p: "Použité EUR palety se prodávají ve třídách. Nejčastěji uslyšíte třídu A a třídu B. Obě mají rozměr 1200 × 800 mm a značku EPAL nebo EUR/UIC." },
      { h2: "Třída A, světlá" },
      { p: "Převážně světlé dřevo a menší známky použití. Hodí se tam, kde paleta jde ke koncovému zákazníkovi a záleží na vzhledu." },
      { h2: "Třída B, tmavá" },
      { p: "Tmavší dřevo, paleta už víckrát jela. Je plně funkční a vyjde levněji." },
      { h2: "Co mají společné" },
      { li: ["Rozměr 1200 × 800 × 144 mm", "Aspoň jedno čitelné označení na každé straně", "Dají se dál měnit kus za kus"] },
    ],
  },
];

export const verejne = () => CLANKY.filter((c) => !c.koncept).sort((a, b) => b.datum.localeCompare(a.datum));
export const clanek = (slug: string) => CLANKY.find((c) => c.slug === slug);
export const datumCZ = (d: string) => new Date(d).toLocaleDateString("cs-CZ", { day: "numeric", month: "long", year: "numeric" });
