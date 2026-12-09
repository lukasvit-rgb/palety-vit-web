/* Čtyři typy palet, které prodáváme: rozcestník Prodej palet, menu a odkazy mezi stránkami.
   Rozhodnutí Lukáše 8. 12. 2026: zákazník vybírá nejdřív typ, pod každým typem jsou tři podprodukty
   s vlastní kartou (fotky, popis, parametry). Stránka typu je jen lehký rozcestník.
   Atypy jsou na objednávku podle zásob z výkupu: nikdy nepsat „skladem“. */
import { produkt } from "./katalog";

/* podprodukt na dlaždici: t = název, s = krátký údaj pod ním, m = obrázek 3D (foto/3d/<m>.webp) */
export type Pod = { t: string; s: string; m: string; href: string };
export type Typ = { id: string; t: string; rozmer: string; d: string; kvalita: string; dostupnost: string; m: string; href: string; vse: string; pod: Pod[] };

const pod = (slug: string, t?: string, s?: string): Pod => {
  const p = produkt(slug)!;
  return { t: t ?? p.k ?? p.nazev, s: s ?? p.stav ?? "", m: slug, href: `/katalog/${slug}/` };
};

export const TYPY: Typ[] = [
  {
    id: "eur", t: "EUR palety", rozmer: "1200 × 800 × 144 mm", d: "Vratné palety se značkou EPAL nebo EUR/UIC, které si firmy mění kus za kus.",
    kvalita: "Nová, světlá (třída A), tmavá (třída B)", dostupnost: "Skladem", m: "eur-paleta", href: "/katalog/eur-paleta/", vse: "Všechny EUR palety",
    pod: [pod("eur-paleta-nova"), pod("eur-paleta-trida-a"), pod("eur-paleta-trida-b")],
  },
  {
    id: "1200x800", t: "Jednorázové palety", rozmer: "1200 × 800 mm", d: "Bez značky EUR, pro zboží, které se vám nevrací.",
    kvalita: "Použité, nosnost do 500, 1 000 a 1 300 kg", dostupnost: "Skladem", m: "paleta-1200x800-jednorazova", href: "/katalog/paleta-1200x800-jednorazova/", vse: "Všechny jednorázové palety",
    pod: [pod("paleta-1200x800-latova", undefined, "do 500 kg"), pod("paleta-1200x800-tunovka", undefined, "do 1 000 kg"), pod("paleta-1200x800-silna", undefined, "do 1 300 kg")],
  },
  {
    id: "1200x1000", t: "Palety 1200 × 1000", rozmer: "1200 × 1000 mm", d: "Větší plocha pro pytlované a sypké zboží, nápoje a chemii.",
    kvalita: "Použité, CP1, rámová nebo klasická", dostupnost: "Skladem", m: "dlazdice-1200x1000", href: "/katalog/paleta-1200x1000/", vse: "Všechny palety 1200 × 1000",
    pod: [pod("paleta-1200x1000-cp1"), pod("paleta-1200x1000-ramova", undefined, "Spodní rám"), pod("paleta-1200x1000-klasicka", undefined, "Tři ližiny")],
  },
  {
    id: "rozmery", t: "Atypické palety", rozmer: "CP, čtvercové, 800 × 600", d: "Chemické palety CP, čtvercové 1000 až 1150 mm a půlpalety pro big bagy a sudy.",
    kvalita: "Použité, z našeho výkupu", dostupnost: "Na objednávku", m: "dlazdice-atypy", href: "/atypicke-palety/", vse: "Všechny atypické palety",
    pod: [pod("paleta-cp3-1140x1140", "CP3", "1140 × 1140"), pod("paleta-1100x1100", "Čtvercová", "1100 × 1100"), pod("pulpaleta-800x600", "Půlpaleta", "800 × 600")],
  },
];
