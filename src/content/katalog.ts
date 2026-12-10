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
  /* Popis pro Google a Seznam psaný ručně (do 160 znaků). Bez něj se skládá ze šablony. */
  popisGoogle?: string;
  /* Hlavní stránka pro vyhledávače, když karta opakuje obsah jiné stránky: canonical tam, karta mimo mapu webu. */
  hlavni?: string;
  kratce: string;
  rozmer: [number, number]; // délka × šířka v mm
  vyska?: number;
  kind: Kind;
  foto?: { src: string; alt: string };
  /* 3D předmět: živě v úvodu detailu, jako obrázek (foto/3d/<slug>.webp) na kartách */
  model?: Predmet;
  /* sklad (výchozí) | objednavka = atypy podle zásob z výkupu, nikdy nepsat „skladem“ | zasoby = podle aktuálních zásob */
  dostupnost?: "sklad" | "objednavka" | "zasoby";
  parametry: [string, string][];
  /* varianty: stav = krátký štítek nad názvem, m = obrázek 3D (foto/3d/<m>.webp), foto = skutečná fotka */
  varianty?: { t: string; d: string; stav?: string; m?: string; foto?: { src: string; alt: string } }[];
  variantyNadpis?: string;
  variantyText?: string;
  popis: string[];
  faq?: [string, string][];
  overit?: string;
  /* Stránka typu (EUR, jednorázové, 1200 × 1000) je lehký rozcestník: pod = slugy karet produktů, které pod ni patří. */
  pod?: string[];
  podNadpis?: string;
  podText?: string;
  /* Karta produktu: typ = slug stránky typu, k = krátký název na dlaždici, stav = štítek nad názvem,
     galerie = skutečné fotky (rozhodnutí Lukáše 8. 12. 2026: fotky patří až na kartu produktu). */
  typ?: string;
  k?: string;
  stav?: string;
  galerie?: { src: string; alt: string }[];
};

export const KATEGORIE: { id: Produkt["kat"]; nazev: string; text: string }[] = [
  { id: "eur", nazev: "EUR palety", text: "Vratné palety 1200 × 800 se značkou EPAL nebo EUR/UIC" },
  { id: "1200x800", nazev: "Jednorázové palety", text: "Palety 1200 × 800 bez značky pro zboží, které se nevrací" },
  { id: "1200x1000", nazev: "Palety 1200 × 1000", text: "Klasická, CP1 nebo rámová" },
  { id: "rozmery", nazev: "Atypické palety", text: "Chemické palety CP, čtvercové palety a půlpalety" },
  { id: "prislusenstvi", nazev: "Paletové ohrádky a víka", text: "Dřevěné ohrádky (nástavce) na palety a víka" },
];

const FAQ_CENA: [string, string] = [
  "Kolik paleta stojí?",
  "Cenu počítáme podle počtu kusů, třídy a dopravy. Napište nám, co potřebujete, a nabídku pošleme nejpozději další pracovní den.",
];
const FAQ_DOPRAVA: [string, string] = [
  "Jak se palety dovezou?",
  "Vozíme kamionem po celé ČR, ideálně plný kamion. Menší množství si můžete vyzvednout v Lomničce u Tišnova, Po–Pá 7:00–15:30.",
];

const FAQ_AB: [string, string] = ["Jaký je rozdíl mezi třídou A a B?", "Áčko je světlejší a méně použité, béčko tmavší. Obě unesou stejně a obě se dají dál měnit."];
const FAQ_JEDNORAZOVA: [string, string] = ["Kdy se vyplatí jednorázová paleta místo EUR?", "Když zboží odjíždí a paleta se vám nevrátí. Ušetříte rozdíl v ceně."];
/* ISPM 15: všechny EUR palety jsou tepelně ošetřené podle licence (značka IPPC na prostředním špalíku). U ostatních použitých palet ošetření buď mají z výroby, nebo ne; dodatečně je neošetřujeme (Lukáš 9. 12. 2026). */
const FAQ_ISPM_POUZITE: [string, string] = ["Máte je s ošetřením ISPM 15?", "Použité palety ošetření buď mají z výroby, nebo nemají. Dodatečně je neošetřujeme. Pro export doporučujeme EUR palety, ty jsou tepelně ošetřené všechny. Nebo vám dodáme nové ošetřené palety."];
const FAQ_PROVEDENI: [string, string] = ["Dostanu jedno provedení, nebo směs?", "Jedno. Klasické, CP1 i rámové palety třídíme každé zvlášť."];

const PAR_EUR: [string, string][] = [
  ["Rozměr", "1200 × 800 × 144 mm"],
  ["Nosnost", "až 1500 kg při rovnoměrném zatížení"],
  ["Značení", "EPAL nebo EUR/UIC, čitelné"],
  ["Norma", "UIC 435-2"],
  ["Ošetření", "ISPM 15, tepelně, značka na prostředním špalíku"],
];
const ISPM_POUZITA: [string, string] = ["ISPM 15", "jen palety, které ho mají z výroby"];
const KAMION_EUR: [string, string] = ["Na kamion", "561 až 594 ks na sobě, 700 až 756 ks v zámku"];
const PAR_JEDNORAZOVA: [string, string][] = [["Značení", "bez značky EUR"], ["Stav", "použitá, může být opravená"], ["Barva", "mix světlé a tmavé"]];
const PAR_1200X1000: [string, string][] = [["Nosnost", "1 000 kg a víc"], ["Stav", "použitá, světlá i tmavá"], ISPM_POUZITA, ["Na kamion", "594 ks v zámku"]];

export const PRODUKTY: Produkt[] = [
  /* ---------- EUR palety: typ a tři karty podle kvality ---------- */
  {
    slug: "eur-paleta",
    model: { typ: "paleta", rozmer: [1200, 800], ton: "svetla" },
    kat: "eur",
    nazev: "EUR palety 1200 × 800",
    titulek: "Europalety 1200 × 800: nové, třída A a B",
    popisGoogle: "Europalety 1200 × 800 se značkou EPAL nebo EUR/UIC: nové, světlé třídy A a tmavé třídy B. Ručně tříděné, skladem v Lomničce u Tišnova. Dovezeme po celé ČR.",
    kratce: "Nová, světlá (třída A) a tmavá (třída B)",
    rozmer: [1200, 800],
    vyska: 144,
    kind: "paleta",
    parametry: PAR_EUR,
    pod: ["eur-paleta-nova", "eur-paleta-trida-a", "eur-paleta-trida-b"],
    podNadpis: "Vyberte kvalitu",
    podText: "Každou paletu projdeme ručně a zařadíme do třídy. Dostanete tu, kterou jste objednali, a platíte jen za kvalitu, kterou potřebujete.",
    popis: [
      "EUR paleta je vratná paleta, kterou si firmy po Evropě vyměňují kus za kus. Každá má na špalících značku EPAL nebo EUR/UIC.",
      "Každou paletu třídíme ručně u nás v areálu.",
    ],
    faq: [FAQ_AB, FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "eur-paleta-nova",
    typ: "eur-paleta",
    k: "Nová",
    stav: "Nepoužitá",
    model: { typ: "paleta", rozmer: [1200, 800] },
    kat: "eur",
    nazev: "EUR paleta nová",
    popisGoogle: "Nové EUR palety 1200 × 800 z čistého světlého dřeva, se značkou EPAL nebo EUR/UIC. Nosnost až 1 500 kg. Po celé ČR, nabídka nejpozději další pracovní den.",
    titulek: "Nové EUR palety 1200 × 800, EPAL i EUR/UIC",
    kratce: "Z čistého světlého dřeva, se značkou EPAL nebo EUR/UIC",
    rozmer: [1200, 800],
    vyska: 144,
    kind: "paleta",
    foto: { src: B + "/foto/produkty/eur-nova.webp", alt: "Nová EUR paleta" },
    galerie: [
      { src: B + "/foto/galerie/eur-paleta-nova-1.webp", alt: "Detail rohových špalků nových EUR palet se značkou EPAL" },
      { src: B + "/foto/galerie/eur-paleta-nova-2.webp", alt: "Stohy nových EUR palet s ražbou EPAL" },
      { src: B + "/foto/galerie/eur-paleta-nova-3.webp", alt: "Stohy nových světlých EUR palet ve skladu" },
      { src: B + "/foto/galerie/eur-paleta-nova-4.webp", alt: "Stoh nových EUR palet s ražbou EUR a UIC" },
    ],
    parametry: [["Stav", "nová, nepoužitá"], ...PAR_EUR, KAMION_EUR],
    popis: [
      "Nová EUR paleta ještě nevezla žádné zboží. Je z čistého světlého dřeva a na špalících má značku EPAL nebo EUR/UIC.",
      "Unese až 1500 kg při rovnoměrném zatížení a měníte ji kus za kus jako každou jinou EUR paletu.",
      "Když paleta nemusí být nová, ušetříte na světlé paletě třídy A. Unese stejně.",
    ],
    faq: [
      ["Kdy se vyplatí nová paleta?", "Když potřebujete paletu čistou a bez známek použití. Pro běžnou expedici stačí použitá paleta třídy A nebo B, unese stejně."],
      FAQ_CENA,
      FAQ_DOPRAVA,
    ],
  },
  {
    slug: "eur-paleta-trida-a",
    typ: "eur-paleta",
    k: "Světlá (třída A)",
    stav: "Menší známky použití",
    model: { typ: "paleta", rozmer: [1200, 800], ton: "svetla", seed: 5 },
    kat: "eur",
    nazev: "EUR paleta světlá (třída A)",
    popisGoogle: "Použité EUR palety třídy A: převážně světlé dřevo, čitelné značení EPAL nebo EUR/UIC, nosnost až 1 500 kg. Naložíme na sobě i v zámku. Dovezeme po celé ČR.",
    titulek: "Použité EUR palety třída A (světlé) 1200 × 800",
    kratce: "Použitá paleta, převážně světlé dřevo",
    rozmer: [1200, 800],
    vyska: 144,
    kind: "paleta",
    foto: { src: B + "/foto/produkty/eur-a-1.webp", alt: "Použitá EUR paleta třídy A, světlá" },
    galerie: [
      { src: B + "/foto/produkty/g/eur-paleta-trida-a-1.webp", alt: "Použitá světlá EUR paleta třídy A" },
      { src: B + "/foto/galerie/eur-paleta-trida-a-2.webp", alt: "Sklad světlých EUR palet třídy A" },
      { src: B + "/foto/galerie/eur-paleta-trida-a-3.webp", alt: "Stěna ze světlých EUR palet třídy A" },
      { src: B + "/foto/galerie/eur-paleta-trida-a-4.webp", alt: "Řada světlých EUR palet třídy A" },
      { src: B + "/foto/galerie/eur-paleta-trida-a-5.webp", alt: "Stoh světlých EUR palet se značkami EUR a EPAL" },
    ],
    parametry: [["Stav", "použitá, menší opotřebení"], ...PAR_EUR, KAMION_EUR],
    popis: [
      "Použitá EUR paleta s menším opotřebením. Dřevo je převážně světlé a smí být lehce naštípnuté.",
      "Na každé straně má aspoň jedno čitelné označení EPAL nebo EUR/UIC, takže ji dál měníte kus za kus.",
      "Každou paletu třídíme ručně u nás v areálu. Ve třídě A jsou i palety, které jsme opravili s licencí EPAL a UIC.",
      "Naložíme je na sobě do automatického zakladače, nebo v zámku, když zakladač nemáte.",
    ],
    faq: [FAQ_AB, FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "eur-paleta-trida-b",
    typ: "eur-paleta",
    k: "Tmavá (třída B)",
    stav: "Víc cyklů",
    model: { typ: "paleta", rozmer: [1200, 800], ton: "tmava", jine: [1, "pouzita"], seed: 8 },
    kat: "eur",
    nazev: "EUR paleta tmavá (třída B)",
    popisGoogle: "Použité EUR palety třídy B: tmavší dřevo, plně funkční, čitelné značení EPAL nebo EUR/UIC, nosnost až 1 500 kg. Pro místa, kde na barvě nezáleží. Po celé ČR.",
    titulek: "Použité EUR palety třída B (tmavé) 1200 × 800",
    kratce: "Použitá paleta, tmavší dřevo, plně funkční",
    rozmer: [1200, 800],
    vyska: 144,
    kind: "paleta",
    foto: { src: B + "/foto/produkty/eur-b-1.webp", alt: "Použitá EUR paleta třídy B, tmavá" },
    galerie: [
      { src: B + "/foto/produkty/g/eur-paleta-trida-b-1.webp", alt: "Použitá tmavá EUR paleta třídy B" },
      { src: B + "/foto/produkty/g/eur-paleta-trida-b-2.webp", alt: "Tmavá EUR paleta třídy B" },
      { src: B + "/foto/galerie/eur-paleta-trida-b-3.webp", alt: "Stěna z tmavých EUR palet třídy B" },
      { src: B + "/foto/galerie/eur-paleta-trida-b-4.webp", alt: "Stohy tmavých EUR palet třídy B na dvoře" },
      { src: B + "/foto/galerie/eur-paleta-trida-b-5.webp", alt: "Sklad tmavých EUR palet třídy B" },
      { src: B + "/foto/galerie/eur-paleta-trida-b-6.webp", alt: "Vysoké stohy tmavých EUR palet třídy B" },
    ],
    parametry: [["Stav", "použitá, víc cyklů, plně funkční"], ...PAR_EUR, KAMION_EUR],
    popis: [
      "Použitá EUR paleta, která má za sebou víc cyklů. Dřevo je tmavší, paleta je plně funkční.",
      "Unese stejně jako áčko a dá se dál měnit kus za kus. Na každé straně má aspoň jedno čitelné označení EPAL nebo EUR/UIC.",
      "Hodí se tam, kde na barvě dřeva nezáleží. Platíte jen za kvalitu, kterou potřebujete.",
      "Ve třídě B jsou i palety, které jsme opravili s licencí EPAL a UIC. Světlejší prkno na tmavé paletě je prkno vyměněné při opravě.",
    ],
    faq: [FAQ_AB, FAQ_CENA, FAQ_DOPRAVA],
  },

  /* ---------- Jednorázové palety 1200 × 800: typ a tři karty podle nosnosti ---------- */
  {
    slug: "paleta-1200x800-jednorazova",
    model: { typ: "paleta", rozmer: [1200, 800], jednorazova: true, ton: "mix", vyskaKota: false },
    kat: "1200x800",
    nazev: "Jednorázové palety 1200 × 800",
    popisGoogle: "Použité jednorázové palety 1200 × 800 bez značky EUR: laťová do 500 kg, tunová do 1 000 kg a silná do 1 300 kg. Dovezeme po celé ČR, nabídka další pracovní den.",
    titulek: "Jednorázové palety 1200 × 800 a tunovky",
    kratce: "Laťová, tunová a silná, nosnost do 500, 1 000 a 1 300 kg",
    rozmer: [1200, 800],
    kind: "paleta",
    parametry: [
      ["Rozměr", "1200 × 800 mm"],
      ["Stav", "použitá, může být opravená"],
      ["Barva", "mix světlé a tmavé"],
    ],
    pod: ["paleta-1200x800-latova", "paleta-1200x800-tunovka", "paleta-1200x800-silna"],
    podNadpis: "Vyberte nosnost",
    podText: "Tři druhy podle toho, co vezete. Neplatíte za silnější paletu, než potřebujete.",
    popis: [
      "Paleta bez značky EUR. Hodí se tam, kde vám odběratel paletu nevrací a nechcete platit za vratnou.",
      "Rozměrem sedí na EUR, takže projde stejnými regály i vozíky.",
    ],
    faq: [FAQ_JEDNORAZOVA, FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1200x800-latova",
    typ: "paleta-1200x800-jednorazova",
    k: "Laťová",
    stav: "Nosnost do 500 kg",
    model: { typ: "paleta", rozmer: [1200, 800], jednorazova: true, tl: 0.15, sirka: 0.9, spaliky: "drevo", ton: "svetla", seed: 21, vyskaKota: false },
    kat: "1200x800",
    nazev: "Jednorázová paleta laťová",
    popisGoogle: "Laťové jednorázové palety 1200 × 800, prkna do 15 mm, nosnost do 500 kg. Pro lehké zboží, které se nevrací. Na kamion 812 ks v zámku, dovezeme po celé ČR.",
    titulek: "Laťové palety 1200 × 800 do 500 kg",
    kratce: "Lehká jednorázová paleta pro zboží do 500 kg",
    rozmer: [1200, 800],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1200x800-latova.webp", alt: "Laťová jednorázová paleta 1200 × 800" },
    galerie: [
      { src: B + "/foto/produkty/g/paleta-1200x800-latova-1.webp", alt: "Laťová paleta 1200×800 z tenkých latí" },
      { src: B + "/foto/produkty/g/paleta-1200x800-latova-2.webp", alt: "Jednorázová laťová paleta 1200×800" },
      { src: B + "/foto/galerie/paleta-1200x800-latova-3.webp", alt: "Stohy laťových palet 1200×800" },
      { src: B + "/foto/galerie/paleta-1200x800-latova-4.webp", alt: "Stoh světlých laťových palet 1200×800" },
    ],
    parametry: [["Rozměr", "1200 × 800 mm"], ["Nosnost", "do 500 kg"], ["Prkna", "silná do 15 mm"], ...PAR_JEDNORAZOVA, ["Na kamion", "812 ks v zámku"]],
    popis: [
      "Nejlehčí z našich jednorázových palet. Prkna má silná do 15 mm a unese do 500 kg.",
      "Hodí se pod lehké zboží, které odjede k odběrateli a paleta se vám už nevrátí. Neplatíte za silnější paletu, než potřebujete.",
      "Rozměrem sedí na EUR paletu, takže projde stejnými regály i vozíky. Do kamionu se jich v zámku vejde 812.",
    ],
    faq: [FAQ_JEDNORAZOVA, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1200x800-tunovka",
    typ: "paleta-1200x800-jednorazova",
    k: "Tunová",
    stav: "Nosnost do 1 000 kg",
    model: { typ: "paleta", rozmer: [1200, 800], jednorazova: true, tl: 0.18, sirka: 1.15, ton: "mix", seed: 4, vyskaKota: false },
    kat: "1200x800",
    nazev: "Jednorázová paleta tunová",
    popisGoogle: "Tunové jednorázové palety (tunovky) 1200 × 800, prkna 17 až 20 mm, nosnost do 1 000 kg. Použité, bez značky EUR. Na kamion 756 ks v zámku, po celé ČR.",
    titulek: "Tunová paleta (tunovka) 1200 × 800",
    kratce: "Jednorázová paleta pro zboží do 1 000 kg",
    rozmer: [1200, 800],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1200x800.webp", alt: "Jednorázová paleta 1200 × 800 bez značky" },
    galerie: [
      { src: B + "/foto/galerie/paleta-1200x800-tunovka-1.webp", alt: "Stohy tunových palet 1200×800 na dvoře" },
      { src: B + "/foto/galerie/paleta-1200x800-tunovka-2.webp", alt: "Stohy tunových palet 1200×800" },
      { src: B + "/foto/galerie/paleta-1200x800-tunovka-3.webp", alt: "Stohy tunových palet 1200×800 v hale" },
    ],
    parametry: [["Rozměr", "1200 × 800 mm"], ["Nosnost", "do 1 000 kg"], ["Prkna", "silná 17 až 20 mm"], ...PAR_JEDNORAZOVA, ["Na kamion", "756 ks v zámku"]],
    popis: [
      "Jednorázová paleta pro středně těžké zboží. Prkna má silná 17 až 20 mm a unese do 1 000 kg.",
      "Je bez značky EUR. Volí ji firmy, kterým odběratel paletu nevrací a dovolí jednorázovou místo europalety.",
      "Dodáváme je použité, namíchané světlé i tmavé. Kdo bere pravidelně, s tím se domluvíme i na kvalitě.",
      "Rozměrem sedí na EUR paletu, takže projde stejnými regály i vozíky.",
    ],
    faq: [FAQ_JEDNORAZOVA, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
    overit: "Fotka 1200x800.jpg: je to tunovka, nebo silná? Zatím u tunovky.",
  },
  {
    slug: "paleta-1200x800-silna",
    typ: "paleta-1200x800-jednorazova",
    k: "Silná",
    stav: "Nosnost do 1 300 kg",
    model: { typ: "paleta", rozmer: [1200, 800], jednorazova: true, tl: 0.22, sirky: [1.45, 1.0, 1.45, 1.0, 1.45], ton: "pouzita", seed: 9, vyskaKota: false },
    kat: "1200x800",
    nazev: "Jednorázová paleta silná",
    popisGoogle: "Silné jednorázové palety 1200 × 800, prkna 20 až 23 mm, nosnost do 1 300 kg. Pro těžké zboží, bez značky EUR. Na kamion 756 ks v zámku, po celé ČR.",
    titulek: "Silné jednorázové palety 1200 × 800",
    kratce: "Jednorázová paleta pro těžké zboží do 1 300 kg",
    rozmer: [1200, 800],
    kind: "paleta",
    galerie: [
      { src: B + "/foto/galerie/paleta-1200x800-silna-1.webp", alt: "Stoh světlých silných palet 1200×800" },
      { src: B + "/foto/galerie/paleta-1200x800-silna-2.webp", alt: "Stoh silných palet 1200×800 se značkou" },
      { src: B + "/foto/galerie/paleta-1200x800-silna-3.webp", alt: "Stohy tmavších silných palet 1200×800" },
      { src: B + "/foto/galerie/paleta-1200x800-silna-4.webp", alt: "Stohy použitých silných palet 1200×800" },
    ],
    parametry: [["Rozměr", "1200 × 800 mm"], ["Nosnost", "do 1 300 kg"], ["Prkna", "silná 20 až 23 mm"], ...PAR_JEDNORAZOVA, ["Na kamion", "756 ks v zámku"]],
    popis: [
      "Nejsilnější z našich jednorázových palet. Prkna má silná 20 až 23 mm a unese do 1 300 kg.",
      "Pro těžké zboží, pod kterým by slabší paleta praskla. Je bez značky EUR a nevrací se.",
      "Dodáváme je použité, namíchané světlé i tmavé. Kdo bere pravidelně, s tím se domluvíme i na kvalitě.",
      "Rozměrem sedí na EUR paletu, takže projde stejnými regály i vozíky.",
    ],
    faq: [FAQ_JEDNORAZOVA, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
    overit: "Silná paleta: 3D model je bez předlohy (skutečné fotky v galerii doplněny 10. 12. 2026).",
  },

  /* ---------- Palety 1200 × 1000: typ a tři karty podle provedení ---------- */
  {
    slug: "paleta-1200x1000",
    model: { typ: "paleta", rozmer: [1200, 1000], jednorazova: true, horni: 7, ton: "pouzita", vyskaKota: false },
    kat: "1200x1000",
    nazev: "Palety 1200 × 1000",
    popisGoogle: "Použité palety 1200 × 1000: CP1, rámové a klasické, nosnost 1 000 kg a víc. Pro pytlované a sypké zboží, nápoje a chemii. Dovezeme po celé ČR.",
    titulek: "Palety 1200 × 1000: CP1, rámové a klasické",
    kratce: "CP1, rámová nebo klasická, nosnost přes 1 000 kg",
    rozmer: [1200, 1000],
    kind: "paleta",
    parametry: [
      ["Rozměr", "1200 × 1000 mm"],
      ["Stav", "použitá, světlá i tmavá"],
      ["Nosnost", "1 000 kg a víc"],
    ],
    pod: ["paleta-1200x1000-cp1", "paleta-1200x1000-ramova", "paleta-1200x1000-klasicka"],
    podNadpis: "Vyberte provedení",
    podText: "Každé provedení třídíme zvlášť. Dostanete to, na které je zvyklý váš provoz.",
    popis: ["Větší plocha než EUR paleta. Používá se hlavně pro pytlované a sypké zboží, nápoje a chemii."],
    faq: [FAQ_PROVEDENI, FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1200x1000-cp1",
    typ: "paleta-1200x1000",
    k: "CP1",
    stav: "S přesahy",
    model: { typ: "paleta", rozmer: [1200, 1000], jednorazova: true, cp: true, ton: "svetla", seed: 14 },
    kat: "1200x1000",
    nazev: "Paleta 1200 × 1000 CP1",
    popisGoogle: "Použité chemické palety CP1 1200 × 1000 × 138 mm: 9 prken, 3 ližiny a přesahy na kratších stranách. Nosnost 1 000 kg a víc. Tříděné zvlášť, bez směsi.",
    titulek: "Použité palety CP1 1200 × 1000",
    kratce: "Chemická paleta s přesahy na kratších stranách",
    rozmer: [1200, 1000],
    vyska: 138,
    kind: "paleta",
    galerie: [
      { src: B + "/foto/galerie/paleta-1200x1000-cp1-1.webp", alt: "Stohy světlých palet CP1 1200×1000" },
      { src: B + "/foto/produkty/g/paleta-1200x1000-cp1-2.webp", alt: "Nová paleta CP1 1200×1000" },
      { src: B + "/foto/galerie/paleta-1200x1000-cp1-3.webp", alt: "Řada stohů palet CP1" },
    ],
    parametry: [["Rozměr", "1200 × 1000 × 138 mm"], ["Typ", "CP1"], ["Horní plocha", "9 prken"], ["Spodek", "3 ližiny po délce, 9 špalíků"], ...PAR_1200X1000],
    popis: [
      "Paleta CP1 je chemická paleta s pevně danou skladbou, podobně jako EUR paleta. Na horní ploše má devět prken, pod nimi devět špalíků a tři ližiny po délce.",
      "Horní prkna a ližiny na kratších stranách přesahují přes špalíky. Podle těchto přesahů ji poznáte.",
      "Používá se hlavně pro pytlované zboží, krabice a kartony. Unese 1 000 kg a víc.",
      "Palety CP1 třídíme zvlášť od ostatních provedení, takže nedostanete směs.",
    ],
    faq: [FAQ_PROVEDENI, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
    overit: "CP1: 3D model je podle listu EPAL (skutečné fotky v galerii doplněny 10. 12. 2026).",
  },
  {
    slug: "paleta-1200x1000-ramova",
    typ: "paleta-1200x1000",
    k: "Rámová",
    stav: "Spodní prkna do rámu",
    model: { typ: "paleta", rozmer: [1200, 1000], jednorazova: true, ram: true, horni: 7, ton: "pouzita", seed: 6, vyskaKota: false },
    kat: "1200x1000",
    nazev: "Paleta 1200 × 1000 rámová",
    popisGoogle: "Použité rámové palety 1200 × 1000, spodní prkna po celém obvodu, nosnost 1 000 kg a víc. Pro pytle s peletami, hnojivem a stavebními směsmi. Po celé ČR.",
    titulek: "Použité rámové palety 1200 × 1000",
    kratce: "Spodní prkna tvoří rám kolem celé palety",
    rozmer: [1200, 1000],
    kind: "paleta",
    parametry: [["Rozměr", "1200 × 1000 mm"], ["Provedení", "rámová"], ["Spodek", "prkna po celém obvodu"], ...PAR_1200X1000],
    popis: [
      "Rámová paleta má spodní prkna po celém obvodu. Tvoří rám, na kterém paleta stojí.",
      "Unese 1 000 kg a víc. Používá se pro pytle s peletami, hnojivem, stavebními směsmi a surovinami.",
      "Rámové palety třídíme zvlášť od ostatních provedení, takže nedostanete směs.",
    ],
    faq: [FAQ_PROVEDENI, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
    overit: "Rámová 1200 × 1000: chybí skutečná fotka.",
  },
  {
    slug: "paleta-1200x1000-klasicka",
    typ: "paleta-1200x1000",
    k: "Klasická",
    stav: "Tři ližiny po délce",
    model: { typ: "paleta", rozmer: [1200, 1000], jednorazova: true, horni: 7, ton: "pouzita", vyskaKota: false },
    kat: "1200x1000",
    nazev: "Paleta 1200 × 1000 klasická",
    popisGoogle: "Použité klasické palety 1200 × 1000 na třech ližinách, nosnost 1 000 kg a víc. Pro pytle s peletami, hnojivem a stavebními směsmi. Tříděné zvlášť.",
    titulek: "Použité klasické palety 1200 × 1000",
    kratce: "Provedení se třemi ližinami po délce",
    rozmer: [1200, 1000],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1200x1000.webp", alt: "Použitá klasická paleta 1200 × 1000" },
    galerie: [
      { src: B + "/foto/galerie/paleta-1200x1000-klasicka-1.webp", alt: "Stohy palet 1200×1000 EPAL 3" },
      { src: B + "/foto/galerie/paleta-1200x1000-klasicka-2.webp", alt: "Řada stohů světlých palet 1200×1000" },
      { src: B + "/foto/galerie/paleta-1200x1000-klasicka-3.webp", alt: "Stohy palet 1200×1000" },
      { src: B + "/foto/galerie/paleta-1200x1000-klasicka-4.webp", alt: "Stohy palet 1200×1000 EPAL 3" },
    ],
    parametry: [["Rozměr", "1200 × 1000 mm"], ["Provedení", "klasická"], ["Spodek", "3 ližiny po délce"], ...PAR_1200X1000],
    popis: [
      "Klasická paleta 1200 × 1000 stojí na třech ližinách po délce, stejně jako EUR paleta. Je o 200 mm širší.",
      "Unese 1 000 kg a víc. Používá se pro pytle s peletami, hnojivem, stavebními směsmi a surovinami.",
      "Klasické palety třídíme zvlášť od ostatních provedení, takže nedostanete směs.",
    ],
    faq: [FAQ_PROVEDENI, FAQ_ISPM_POUZITE, FAQ_CENA, FAQ_DOPRAVA],
    overit: "Klasická 1200 × 1000: Product DNA říká 9 horních prken, fotka má 7. Které platí?",
  },

  /* ---------- Atypické palety: karty pod stránkou Atypické palety ---------- */
  {
    slug: "paleta-cp3-1140x1140",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1140, 1140], cp3: true, jednorazova: true, ton: "svetla", vyskaKota: false },
    kat: "rozmery",
    nazev: "Paleta CP3 1140 × 1140",
    titulek: "Použité palety CP3 1140 × 1140",
    popisGoogle: "Použité chemické palety CP3 1140 × 1140 pod sudy a IBC kontejnery. Na objednávku, nabídka nejpozději další pracovní den. Dovezeme po celé ČR.",
    kratce: "Čtvercová paleta pro chemický průmysl",
    rozmer: [1140, 1140],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/cp3-1140x1140.webp", alt: "Chemická paleta CP3 1140 × 1140" },
    galerie: [
      { src: B + "/foto/produkty/g/paleta-cp3-1140x1140-1.webp", alt: "Chemická paleta CP3 1140×1140 s ražbou CP3" },
      { src: B + "/foto/galerie/paleta-cp3-1140x1140-2.webp", alt: "Paleta 1140×1140 shora" },
      { src: B + "/foto/galerie/paleta-cp3-1140x1140-3.webp", alt: "Vysoké stohy palet CP3" },
      { src: B + "/foto/galerie/paleta-cp3-1140x1140-4.webp", alt: "Stohy palet CP3 na dvoře" },
    ],
    parametry: [["Rozměr", "1140 × 1140 mm"], ["Typ", "CP3"], ["Stav", "použitá"]],
    popis: ["Čtvercová paleta podle norem chemického průmyslu. Nejčastěji pod sudy a IBC kontejnery."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1000x1000",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1000, 1000], jednorazova: true, horni: 5, ton: "svetla", vyskaKota: false },
    kat: "rozmery",
    nazev: "Čtvercová paleta 1000 × 1000",
    titulek: "Použité čtvercové palety 1000 × 1000",
    popisGoogle: "Použité čtvercové palety 1000 × 1000 pro zboží, které z EUR palety přesahuje. Na objednávku, nabídka nejpozději další pracovní den. Dovezeme po celé ČR.",
    kratce: "Čtvercová paleta pro zboží, které z EUR palety přesahuje",
    rozmer: [1000, 1000],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1000x1000.webp", alt: "Čtvercová paleta 1000 × 1000" },
    galerie: [
      { src: B + "/foto/produkty/g/paleta-1000x1000-1.webp", alt: "Paleta 1000×1000" },
      { src: B + "/foto/galerie/paleta-1000x1000-2.webp", alt: "Stoh palet 1000×1000" },
      { src: B + "/foto/galerie/paleta-1000x1000-3.webp", alt: "Vysoký stoh palet 1000×1000" },
      { src: B + "/foto/galerie/paleta-1000x1000-4.webp", alt: "Stoh palet 1000×1000 zepředu" },
    ],
    parametry: [["Rozměr", "1000 × 1000 mm"], ["Stav", "použitá"]],
    popis: ["Čtvercová paleta pro zboží, které se na EUR paletu nevejde nebo z ní přesahuje."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paleta-1100x1100",
    dostupnost: "objednavka",
    model: { typ: "paleta", rozmer: [1100, 1100], jednorazova: true, horni: 5, ton: "top", vyskaKota: false },
    kat: "rozmery",
    nazev: "Čtvercová paleta 1100 × 1100",
    titulek: "Použité čtvercové palety 1100 × 1100",
    popisGoogle: "Použité čtvercové palety 1100 × 1100 pro zboží, které potřebuje víc místa než EUR paleta. Na objednávku, nabídka nejpozději další pracovní den.",
    kratce: "Čtvercová paleta pro zboží, které potřebuje víc místa",
    rozmer: [1100, 1100],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/1100x1100.webp", alt: "Čtvercová paleta 1100 × 1100" },
    galerie: [
      { src: B + "/foto/produkty/g/paleta-1100x1100-1.webp", alt: "Paleta 1100×1100" },
      { src: B + "/foto/galerie/paleta-1100x1100-2.webp", alt: "Paleta 1100×1100 z boku" },
      { src: B + "/foto/galerie/paleta-1100x1100-3.webp", alt: "Stohy palet 1100×1100 v hale" },
      { src: B + "/foto/galerie/paleta-1100x1100-4.webp", alt: "Vysoký stoh palet 1100×1100" },
    ],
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
    titulek: "Půlpaleta 800 × 600, použitá",
    popisGoogle: "Použité půlpalety 800 × 600 pro menší zásilky a prodejní plochy. Bez značky EPAL, do výměny kus za kus nepatří. Nabídka nejpozději další pracovní den.",
    kratce: "Poloviční paleta, bez značky EPAL",
    rozmer: [800, 600],
    kind: "paleta",
    foto: { src: B + "/foto/produkty/pulpaleta-800x600.webp", alt: "Půlpaleta 800 × 600" },
    galerie: [
      { src: B + "/foto/produkty/g/pulpaleta-800x600-1.webp", alt: "Půlpaleta 800×600" },
      { src: B + "/foto/galerie/pulpaleta-800x600-2.webp", alt: "Stohy půlpalet 800×600" },
      { src: B + "/foto/galerie/pulpaleta-800x600-3.webp", alt: "Stoh půlpalet 800×600" },
    ],
    parametry: [["Rozměr", "800 × 600 mm"], ["Značení", "bez značky EPAL"], ["Stav", "použitá"]],
    popis: ["Poloviční paleta pro menší zásilky a prodejní plochy. Je bez značky EPAL, takže se nehodí do výměny kus za kus."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletovy-nastavec-1200x800",
    /* Ve vyhledávání ji zastupuje stránka Paletové ohrádky (stejné varianty i fotky). */
    hlavni: "/paletove-ohradky/",
    model: { typ: "ohradka", rozmer: [1200, 800], ton: "svetla", tonOhradky: "svetla" },
    kat: "prislusenstvi",
    nazev: "Paletová ohrádka 1200 × 800",
    titulek: "Paletová ohrádka (nástavec) 1200 × 800",
    popisGoogle: "Paletová ohrádka (nástavec) 1200 × 800, nová i použitá, světlá nebo tmavá. Z palety udělá bednu na sypké zboží. Nabídka nejpozději další pracovní den.",
    kratce: "Nová, použitá světlá nebo tmavá",
    rozmer: [1200, 800],
    kind: "nastavec",
    foto: { src: B + "/foto/produkty/ohradka-svetla.webp", alt: "Použitá světlá paletová ohrádka 1200 × 800 na europaletě" },
    galerie: [
      { src: B + "/foto/produkty/g/paletovy-nastavec-1200x800-1.webp", alt: "Světlá paletová ohrádka 1200×800" },
      { src: B + "/foto/produkty/g/paletovy-nastavec-1200x800-2.webp", alt: "Použitá světlá paletová ohrádka 1200×800" },
      { src: B + "/foto/produkty/g/paletovy-nastavec-1200x800-3.webp", alt: "Použitá tmavá paletová ohrádka 1200×800" },
      { src: B + "/foto/produkty/g/paletovy-nastavec-1200x800-4.webp", alt: "Tmavá paletová ohrádka 1200×800 zepředu" },
      { src: B + "/foto/produkty/g/paletovy-nastavec-1200x800-5.webp", alt: "Paletová ohrádka 1200×800 se složenými díly" },
      { src: B + "/foto/galerie/paletovy-nastavec-1200x800-6.webp", alt: "Stoh složených paletových ohrádek" },
      { src: B + "/foto/galerie/paletovy-nastavec-1200x800-7.webp", alt: "Složené nové paletové ohrádky na paletě" },
    ],
    parametry: [
      ["Rozměr", "1200 × 800 mm"],
      ["Rohy", "kovové panty, skládací"],
      ["Stav", "nová nebo použitá"],
    ],
    varianty: [
      { t: "Nová", d: "Nepoužitá ohrádka.", foto: { src: B + "/foto/produkty/ohradka-nova.webp", alt: "Nová paletová ohrádka" } },
      { t: "Použitá světlá", d: "Světlé dřevo, menší známky použití.", foto: { src: B + "/foto/produkty/ohradka-svetla.webp", alt: "Použitá světlá paletová ohrádka" } },
      { t: "Použitá tmavá", d: "Tmavší dřevo, plně funkční.", foto: { src: B + "/foto/produkty/ohradka-tmava.webp", alt: "Použitá tmavá paletová ohrádka" } },
    ],
    popis: [
      "Dřevěná ohrádka, která se nasadí na paletu. Z palety udělá bednu pro volně ložené a sypké zboží.",
      "Ohrádky jdou skládat na sebe, takže si hloubku bedny určíte sami. Prázdné se složí naplocho.",
    ],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletovy-nastavec-800x600",
    dostupnost: "zasoby",
    model: { typ: "ohradka", rozmer: [800, 600], pul: true, ton: "tmava", tonOhradky: "svetla" },
    kat: "prislusenstvi",
    nazev: "Paletová ohrádka 800 × 600",
    popisGoogle: "Použité paletové ohrádky (nástavce) 800 × 600 × 200 mm na půlpaletu. Skládací, s kovovými panty. Nabídka nejpozději další pracovní den, dovezeme po celé ČR.",
    titulek: "Paletová ohrádka (nástavec) 800 × 600",
    kratce: "Použitá, na půlpaletu",
    rozmer: [800, 600],
    kind: "nastavec",
    foto: { src: B + "/foto/produkty/nastavec-800x600.webp", alt: "Paletová ohrádka 800 × 600 na půlpaletě" },
    galerie: [
      { src: B + "/foto/produkty/g/paletovy-nastavec-800x600-1.webp", alt: "Paletová ohrádka 800×600 na paletě" },
    ],
    parametry: [["Rozměr", "800 × 600 × 200 mm"], ["Rohy", "kovové panty, skládací"], ["Stav", "použitá"]],
    popis: ["Menší ohrádka na půlpaletu 800 × 600."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
  {
    slug: "paletove-viko",
    dostupnost: "zasoby",
    model: { typ: "viko", rozmer: [1200, 800], ton: "top", vyskaKota: false },
    kat: "prislusenstvi",
    nazev: "Paletové víko 1200 × 800",
    titulek: "Paletové víko 1200 × 800 na ohrádky",
    popisGoogle: "Dřevěné paletové víko 1200 × 800, nové i použité, které shora uzavře paletu s ohrádkami. Přivezeme ho spolu s ohrádkami a paletami jedním kamionem.",
    kratce: "Víko na paletu s ohrádkami",
    rozmer: [1200, 800],
    kind: "viko",
    foto: { src: B + "/foto/produkty/viko-1200x800.webp", alt: "Stoh paletových vík 1200 × 800" },
    galerie: [
      { src: B + "/foto/produkty/g/paletove-viko-1.webp", alt: "Stoh dřevěných paletových vík 1200×800" },
      { src: B + "/foto/galerie/paletove-viko-2.webp", alt: "Stohy nových paletových vík 1200×800" },
      { src: B + "/foto/galerie/paletove-viko-3.webp", alt: "Zabalené stohy paletových vík" },
      { src: B + "/foto/galerie/paletove-viko-4.webp", alt: "Stohy použitých paletových vík" },
    ],
    parametry: [["Rozměr", "1200 × 800 mm"], ["Stav", "nové i použité"]],
    popis: ["Dřevěné víko, které uzavře paletu s ohrádkami shora."],
    faq: [FAQ_CENA, FAQ_DOPRAVA],
  },
];

export const DOSTUPNOST = { sklad: "Skladem v Lomničce u Tišnova.", objednavka: "Na objednávku podle zásob z výkupu.", zasoby: "Podle aktuálních zásob." } as const;

export const produkt = (slug: string) => PRODUKTY.find((p) => p.slug === slug);
/* karty produktů pod stránkou typu, v pořadí z `pod` */
export const podprodukty = (p: Produkt) => (p.pod ?? []).map((s) => produkt(s)!).filter(Boolean);
/* skutečné fotky karty: galerie, jinak jediná fotka */
export const fotky = (p: Produkt) => p.galerie ?? (p.foto ? [p.foto] : []);
