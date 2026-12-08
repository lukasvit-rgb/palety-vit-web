/* Katalog palet. Fakta převzatá z paletyvit.cz, texty jsou pracovní a doladí se v kurzu.
   Položky s `overit` mají otevřenou otázku pro Lukáše (neukazuje se na webu). */
import { B } from "@/lib/base";
import type { Predmet } from "@/components/predmet-3d";

export type Kind = "paleta" | "nastavec" | "viko";
export type Produkt = {
  slug: string;
  kat: "eur" | "1200x800" | "1200x1000" | "rozmery" | "prislusenstvi";
  nazev: string;
  /* titulek stránky pro vyhledávače, když se má lišit od názvu */
  titulek?: string;
  kratce: string;
  rozmer: [number, number]; // délka × šířka v mm
  vyska?: number;
  kind: Kind;
  foto?: { src: string; alt: string };
  /* 3D předmět: živě v úvodu detailu, jako obrázek (foto/3d/<slug>.jpg) na kartách */
  model?: Predmet;
  /* sklad (výchozí) | objednavka = atypy podle zásob z výkupu, nikdy nepsat „skladem“ | zasoby = podle aktuálních zásob */
  dostupnost?: "sklad" | "objednavka" | "zasoby";
  parametry: [string, string][];
  /* varianty: stav = krátký štítek nad názvem, m = obrázek 3D (foto/3d/<m>.jpg), foto = skutečná fotka */
  varianty?: { t: string; d: string; stav?: string; m?: string; foto?: { src: string; alt: string } }[];
  variantyNadpis?: string;
  variantyText?: string;
  popis: string[];
  faq?: [string, string][];
  overit?: string;
};

export const KATEGORIE: { id: Produkt["kat"]; nazev: string; text: string }[] = [
  { id: "eur", nazev: "EUR palety", text: "Vratné palety 1200 × 800 se značkou EPAL nebo EUR/UIC" },
  { id: "1200x800", nazev: "Jednorázové palety", text: "Palety 1200 × 800 bez značky pro zboží, které se nevrací" },
  { id: "1200x1000", nazev: "Palety 1200 × 1000", text: "Klasická, CP1 nebo rámová" },
  { id: "rozmery", nazev: "Atypické palety", text: "Chemické palety CP, čtvercové palety a půlpalety" },
  { id: "prislusenstvi", nazev: "Nástavce a víka", text: "Dřevěné ohrádky na palety a víka" },
];

const FAQ_CENA: [string, string] = [
  "Kolik paleta stojí?",
  "Cenu počítáme podle počtu kusů, třídy a dopravy. Napište nám, co potřebujete, a nabídku pošleme nejpozději další pracovní den.",
];
const FAQ_DOPRAVA: [string, string] = [
  "Jak se palety dovezou?",
  "Vozíme kamionem po celé ČR, nejvýhodněji plný kamion. Menší množství si můžete vyzvednout v Lomničce u Tišnova, Po–Pá 7:00–15:00.",
];

export const PRODUKTY: Produkt[] = [
  {
    slug: "eur-paleta",
    model: { typ: "paleta", rozmer: [1200, 800], ton: "svetla" },
    kat: "eur",
    nazev: "EUR paleta 1200 × 800",
    titulek: "EUR palety 1200 × 800 nové a použité, třída A a B",
    kratce: "Nová, světlá (třída A) a tmavá (třída B)",
    rozmer: [1200, 800],
    vyska: 144,
    kind: "paleta",
    foto: { src: B + "/foto/lv-87.jpg", alt: "Stoh světlých EUR palet v areálu Palety Vít" },
    parametry: [
      ["Rozměr", "1200 × 800 × 144 mm"],
      ["Nosnost", "až 1500 kg při rovnoměrném zatížení"],
      ["Značení", "EPAL nebo EUR/UIC, čitelné"],
      ["Norma", "UIC 435-2"],
      ["Ošetření", "ISPM 15, tepelně"],
    ],
    variantyNadpis: "Vyberte kvalitu",
    variantyText: "Každou paletu projdeme ručně a zařadíme do třídy. Dostanete tu, kterou jste objednali, a platíte jen za kvalitu, kterou potřebujete.",
    varianty: [
      { t: "Nová", stav: "Nepoužitá", d: "Z čistého světlého dřeva, se značkou EPAL nebo EUR/UIC.", m: "eur-nova", foto: { src: B + "/foto/produkty/eur-nova.jpg", alt: "Nová EUR paleta" } },
      { t: "Světlá (třída A)", stav: "Menší známky použití", d: "Převážně světlé dřevo. Dřevo smí být lehce naštípnuté.", m: "eur-a", foto: { src: B + "/foto/produkty/eur-a-svetla.jpg", alt: "Použitá EUR paleta třídy A, světlá" } },
      { t: "Tmavá (třída B)", stav: "Víc cyklů", d: "Tmavší dřevo, plně funkční. Unese stejně jako áčko a dá se dál měnit.", m: "eur-b", foto: { src: B + "/foto/produkty/eur-b-tmava.jpg", alt: "Použitá EUR paleta třídy B, tmavší" } },
    ],
    popis: [
      "EUR paleta je vratná paleta, kterou si firmy po Evropě vyměňují kus za kus. Každá má na špalících značku EPAL nebo EUR/UIC.",
      "Třídíme je u nás v areálu. Do třídy A a B jde jen paleta, která má aspoň jedno čitelné označení na každé straně. Kvalitu třídění každý měsíc kontroluje nezávislý inspektor.",
      "Ve třídách A a B jsou i palety, které jsme opravili s licencí EPAL a UIC.",
    ],
    faq: [
      ["Jaký je rozdíl mezi třídou A a B?", "Áčko je světlejší a méně použité, béčko tmavší. Obě unesou stejně a obě se dají dál měnit."],
      FAQ_CENA,
      FAQ_DOPRAVA,
    ],
  },
  {
    slug: "paleta-1200x800-jednorazova",
    model: { typ: "paleta", rozmer: [1200, 800], jednorazova: true, ton: "mix", vyskaKota: false },
    kat: "1200x800",
    nazev: "Paleta 1200 × 800 jednorázová",
    kratce: "Ve třech nosnostech, do 500, 1000 a 1300 kg",
    rozmer: [1200, 800],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1200x800.jpg", alt: "Jednorázová paleta 1200 × 800 bez značky" },
    parametry: [
      ["Rozměr", "1200 × 800 mm"],
      ["Stav", "použitá, může být opravená"],
      ["Barva", "mix světlé a tmavé"],
    ],
    varianty: [
      { t: "Nosnost do 1300 kg", d: "Pro těžké zboží. Prkna silná 20 až 23 mm." },
      { t: "Nosnost do 1000 kg", d: "Pro středně těžké zboží. Prkna silná 17 až 20 mm." },
      { t: "Nosnost do 500 kg", d: "Laťová paleta pro lehké zboží. Prkna silná do 15 mm.", foto: { src: B + "/foto/produkty/1200x800-slaba.jpg", alt: "Lehká jednorázová paleta 1200 × 800" } },
    ],
    popis: [
      "Paleta bez značky EUR. Hodí se tam, kde vám odběratel paletu nevrací a nechcete platit za vratnou.",
      "Rozměrem sedí na EUR, takže projde stejnými regály i vozíky.",
    ],
    faq: [
      ["Kdy se vyplatí jednorázová paleta místo EUR?", "Když zboží odjíždí a paleta se vám nevrátí. Ušetříte rozdíl v ceně."],
      FAQ_CENA,
      FAQ_DOPRAVA,
    ],
  },
  {
    slug: "paleta-1200x1000",
    model: { typ: "paleta", rozmer: [1200, 1000], jednorazova: true, horni: 7, ton: "pouzita", vyskaKota: false },
    kat: "1200x1000",
    nazev: "Paleta 1200 × 1000",
    kratce: "Rámová, CP1 nebo klasická, nosnost přes 1000 kg",
    rozmer: [1200, 1000],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1200x1000.jpg", alt: "Použitá paleta 1200 × 1000" },
    parametry: [
      ["Rozměr", "1200 × 1000 mm"],
      ["Stav", "použitá, světlá i tmavá"],
      ["Nosnost", "1000 kg a víc"],
    ],
    varianty: [
      { t: "Rámová", d: "Spodní prkna tvoří rám kolem celé palety." },
      { t: "CP1", d: "S přesahy, chemický průmysl." },
      { t: "Klasická", d: "Devět prken na horní ploše." },
    ],
    popis: ["Větší plocha než EUR paleta. Používá se hlavně pro pytlované a sypké zboží, nápoje a chemii."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
    overit: "Fotka palety 1200 × 1000 chybí, zatím kresba.",
  },
  {
    slug: "paleta-cp3-1140x1140",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1140, 1140], ram: true, jednorazova: true, horni: 9, ton: "svetla", vyskaKota: false },
    kat: "rozmery",
    nazev: "Paleta CP3 1140 × 1140",
    kratce: "Čtvercová paleta pro chemický průmysl",
    rozmer: [1140, 1140],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/cp3-1140x1140.jpg", alt: "Chemická paleta CP3 1140 × 1140" },
    parametry: [["Rozměr", "1140 × 1140 mm"], ["Typ", "CP3"], ["Stav", "použitá"]],
    popis: ["Čtvercová paleta podle norem chemického průmyslu. Nejčastěji pod sudy a IBC kontejnery."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1000x1000",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1000, 1000], jednorazova: true, horni: 5, ton: "svetla", vyskaKota: false },
    kat: "rozmery",
    nazev: "Paleta 1000 × 1000",
    kratce: "Čtvercová paleta",
    rozmer: [1000, 1000],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1000x1000.jpg", alt: "Čtvercová paleta 1000 × 1000" },
    parametry: [["Rozměr", "1000 × 1000 mm"], ["Stav", "použitá"]],
    popis: ["Čtvercová paleta pro zboží, které se na EUR paletu nevejde nebo z ní přesahuje."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1100x1100",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1100, 1100], jednorazova: true, horni: 5, ton: "top", vyskaKota: false },
    kat: "rozmery",
    nazev: "Paleta 1100 × 1100",
    kratce: "Čtvercová paleta",
    rozmer: [1100, 1100],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1100x1100.jpg", alt: "Čtvercová paleta 1100 × 1100" },
    parametry: [["Rozměr", "1100 × 1100 mm"], ["Stav", "použitá"]],
    popis: ["Čtvercová paleta pro zboží, které potřebuje víc místa než EUR paleta."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "pulpaleta-800x600",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [800, 600], pul: true, ton: "pouzita", vyskaKota: false },
    kat: "rozmery",
    nazev: "Půlpaleta 800 × 600",
    kratce: "Poloviční paleta, bez značky EPAL",
    rozmer: [800, 600],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/pulpaleta-800x600.jpg", alt: "Půlpaleta 800 × 600" },
    parametry: [["Rozměr", "800 × 600 mm"], ["Značení", "bez značky EPAL"], ["Stav", "použitá"]],
    popis: ["Poloviční paleta pro menší zásilky a prodejní plochy. Je bez značky EPAL, takže se nehodí do výměny kus za kus."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletovy-nastavec-1200x800",
    model: { typ: "ohradka", rozmer: [1200, 800], ton: "svetla", tonOhradky: "svetla" },
    kat: "prislusenstvi",
    nazev: "Paletový nástavec 1200 × 800",
    kratce: "Nový, použitý světlý nebo tmavý",
    rozmer: [1200, 800],
    kind: "nastavec",
    foto: { src: B + "/foto/produkty/ohradka-svetla.jpg", alt: "Použitá světlá paletová ohrádka 1200 × 800 na europaletě" },
    parametry: [
      ["Rozměr", "1200 × 800 mm"],
      ["Rohy", "kovové panty, skládací"],
      ["Stav", "nový nebo použitý"],
    ],
    varianty: [
      { t: "Nový", d: "Nepoužitý nástavec.", foto: { src: B + "/foto/produkty/ohradka-nova.jpg", alt: "Nová paletová ohrádka" } },
      { t: "Použitý světlý", d: "Světlé dřevo, menší známky použití.", foto: { src: B + "/foto/produkty/ohradka-svetla.jpg", alt: "Použitá světlá paletová ohrádka" } },
      { t: "Použitý tmavý", d: "Tmavší dřevo, plně funkční.", foto: { src: B + "/foto/produkty/ohradka-tmava.jpg", alt: "Použitá tmavá paletová ohrádka" } },
    ],
    popis: [
      "Dřevěná ohrádka, která se nasadí na paletu. Z palety udělá bednu pro volně ložené a sypké zboží.",
      "Nástavce jdou skládat na sebe, takže si hloubku bedny určíte sami. Prázdné se složí naplocho.",
    ],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletovy-nastavec-800x600",
    dostupnost: "zasoby",
    model: { typ: "ohradka", rozmer: [800, 600], pul: true, ton: "tmava", tonOhradky: "svetla" },
    kat: "prislusenstvi",
    nazev: "Paletový nástavec 800 × 600",
    kratce: "Použitý, na půlpaletu",
    rozmer: [800, 600],
    kind: "nastavec",
    foto: { src: B + "/foto/produkty/nastavec-800x600.jpg", alt: "Paletový nástavec 800 × 600 na půlpaletě" },
    parametry: [["Rozměr", "800 × 600 × 200 mm"], ["Rohy", "kovové panty, skládací"], ["Stav", "použitý"]],
    popis: ["Menší ohrádka na půlpaletu 800 × 600."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletove-viko",
    dostupnost: "zasoby",
    model: { typ: "viko", rozmer: [1200, 800], ton: "top", vyskaKota: false },
    kat: "prislusenstvi",
    nazev: "Paletové víko 1200 × 800",
    kratce: "Víko na paletu s nástavci",
    rozmer: [1200, 800],
    kind: "viko",
    foto: { src: B + "/foto/produkty/viko-1200x800.jpg", alt: "Stoh paletových vík 1200 × 800" },
    parametry: [["Rozměr", "1200 × 800 mm"], ["Stav", "použité"]],
    popis: ["Dřevěné víko, které uzavře paletu s nástavci shora."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
    overit: "Víka: jaké rozměry a stav?",
  },
];

export const DOSTUPNOST = { sklad: "Skladem v Lomničce u Tišnova.", objednavka: "Na objednávku podle zásob z výkupu.", zasoby: "Podle aktuálních zásob." } as const;

export const produkt = (slug: string) => PRODUKTY.find((p) => p.slug === slug);
