/* Čtyři typy palet, které prodáváme: rozcestník Prodej palet, menu a odkazy mezi stránkami.
   Rozhodnutí Lukáše 8. 12. 2026: zákazník vybírá nejdřív typ, kvalitu až na stránce typu.
   Atypy jsou na objednávku podle zásob z výkupu: nikdy nepsat „skladem“. */
export type Typ = { id: string; t: string; rozmer: string; d: string; kvalita: string; dostupnost: string; m: string; href: string };

export const TYPY: Typ[] = [
  { id: "eur", t: "EUR palety", rozmer: "1200 × 800 × 144 mm", d: "Vratné palety se značkou EPAL nebo EUR/UIC, které si firmy mění kus za kus.", kvalita: "Nová, světlá (třída A), tmavá (třída B)", dostupnost: "Skladem", m: "eur-paleta", href: "/katalog/eur-paleta/" },
  { id: "1200x800", t: "Jednorázové palety", rozmer: "1200 × 800 mm", d: "Bez značky EUR, pro zboží, které se vám nevrací.", kvalita: "Použité, nosnost do 500, 1 000 a 1 300 kg", dostupnost: "Skladem", m: "paleta-1200x800-jednorazova", href: "/katalog/paleta-1200x800-jednorazova/" },
  { id: "1200x1000", t: "Palety 1200 × 1000", rozmer: "1200 × 1000 mm", d: "Větší plocha pro pytlované a sypké zboží, nápoje a chemii.", kvalita: "Použité, klasická, CP1 nebo rámová", dostupnost: "Skladem", m: "dlazdice-1200x1000", href: "/katalog/paleta-1200x1000/" },
  { id: "rozmery", t: "Atypické palety", rozmer: "CP, čtvercové, 800 × 600", d: "Chemické palety CP, čtvercové 1000 až 1150 mm a půlpalety pro big bagy a sudy.", kvalita: "Použité, z našeho výkupu", dostupnost: "Na objednávku", m: "dlazdice-atypy", href: "/atypicke-palety/" },
];
