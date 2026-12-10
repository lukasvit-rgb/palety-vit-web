/* Aktuality: krátké zprávy z provozu (fotka, pár vět, datum). Delší texty patří do blogu (blog.ts).
   Nová aktualita = nová položka nahoře. Položka s koncept: true je jen ukázka rozvržení:
   veřejně se neukazuje, vidět je jen v místním náhledu (NEXT_PUBLIC_NAHLED=1).
   Text každé aktuality schvaluje Lukáš. */
export type Aktualita = {
  id: string;
  datum: string; // RRRR-MM-DD, nebo RRRR-MM / RRRR, když známe jen měsíc nebo rok
  nadpis: string;
  text: string;
  foto?: string; // cesta od /foto/
  alt?: string;
  odkaz?: { t: string; href: string };
  koncept?: boolean;
};

export const AKTUALITY: Aktualita[] = [
  {
    id: "prohlaseni-o-shode",
    datum: "2026-12-09",
    nadpis: "Prohlášení o shodě pro EPAL palety ke stažení",
    text: "Na webu je nově EU prohlášení o shodě podle nařízení o obalech (PPWR) pro EPAL europalety a QR kód EPAL, který si můžete vytisknout na dodací list.",
    odkaz: { t: "Stáhnout prohlášení", href: "/prohlaseni-o-shode/" },
  },
  {
    id: "navrhar-palety",
    datum: "2026-12-09",
    nadpis: "Paletu na míru si navrhnete na webu",
    text: "Zadáte rozměr a nosnost a hned uvidíte 3D paletu s orientační konstrukcí. K návrhu si stáhnete orientační výkresovou dokumentaci.",
    odkaz: { t: "Navrhnout paletu", href: "/zakazkova-vyroba/#navrhar" },
  },
  {
    id: "licence-epal",
    datum: "2024-11-15",
    nadpis: "Jsme licencovaný opravce EPAL",
    text: "Získali jsme licenci EPAL CZ-326 na opravy EUR palet. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor.",
    foto: "lv-86.webp",
    alt: "Poškozená EUR paleta",
    odkaz: { t: "Naše licence", href: "/opravene-palety/" },
  },
  {
    id: "licence-uic",
    datum: "2024-08-23",
    nadpis: "Opravujeme EUR palety i v systému UIC",
    text: "Máme sublicenci UIC na opravy EUR palet podle normy UIC 435-4. Opravené palety značíme EUR v oválu a UIC.",
    odkaz: { t: "Naše licence", href: "/opravene-palety/" },
  },
  {
    id: "licence-ispm-15",
    datum: "2023-08-23",
    nadpis: "Máme licenci ISPM 15",
    text: "Od Ústředního kontrolního a zkušebního ústavu zemědělského máme oprávnění k ISPM 15 se značkou CZ-0753 HT. Palety pro export vám dodáme ošetřené a označené.",
    foto: "lv-27.webp",
    alt: "Špalíky palet se značkou CZ-0753 HT",
  },
  {
    id: "vznik-sro",
    datum: "2022-12-07",
    nadpis: "Vzniká Palety Vít s.r.o.",
    text: "Z živnosti, se kterou jsme na konci roku 2019 začínali, je společnost s ručením omezeným. Ročně už u nás projde přes 300 000 palet.",
    foto: "lv-73.webp",
    alt: "Ulička mezi stohy palet ve skladu v Lomničce",
  },
  {
    id: "pasova-pila",
    datum: "2024-11",
    nadpis: "Máme novou pásovou pilu",
    text: "Koupili jsme pásovou pilu. Prkna pro opravy palet a zakázkovou výrobu si řežeme sami.",
  },
  {
    id: "ondrej-ve-firme",
    datum: "2023-06",
    nadpis: "Brácha Ondřej je ve firmě naplno",
    text: "Od začátku chodil při škole pomáhat třídit palety. Teď je ve firmě naplno jako obchodní manažer a má na starosti provoz, dopravu i vlastní zákazníky.",
    foto: "lv-58.webp",
    alt: "Lukáš a Ondřej Vítovi mezi paletami v hale",
  },
  {
    id: "podlaha-v-hale",
    datum: "2022-09",
    nadpis: "Nová podlaha v hale",
    text: "V hale jsme udělali novou podlahu. Vozíky s paletami po ní jezdí bez nerovností.",
    foto: "lv-56.webp",
    alt: "Vysokozdvižný vozík v kryté hale mezi stohy palet",
  },
  {
    id: "oprava-strechy",
    datum: "2022-04",
    nadpis: "Opravili jsme střechu haly",
    text: "Hala má opravenou střechu. Palety uložené uvnitř zůstávají v suchu.",
    foto: "dji-0004.webp",
    alt: "Areál Palety Vít v Lomničce z dronu, uprostřed hala",
  },
  {
    id: "prvni-zamestnanec",
    datum: "2021-03",
    nadpis: "Nastoupil první zaměstnanec",
    text: "Do firmy nastoupil první zaměstnanec. Dnes je nás deset.",
  },
  {
    id: "prvni-palety",
    datum: "2019-11",
    nadpis: "Kupujeme první palety",
    text: "V Lomničce u Tišnova jsme nakoupili první palety. Tím to celé začalo.",
  },
  {
    id: "videa-z-provozu",
    datum: "2026-12-08",
    nadpis: "Videa z provozu jsou nově i na webu",
    text: "Na úvodní stránce najdete krátká videa ze skladu a dílny: areál, nakládku kamionu, řezání prken a kontrolu značek EPAL.",
    foto: "provoz/areal.webp",
    alt: "Stohy palet v areálu v Lomničce",
    odkaz: { t: "Podívat se na videa", href: "/" },
    koncept: true,
  },
  {
    id: "kalkulacka-vykupu",
    datum: "2026-12-05",
    nadpis: "Výkup od soukromníků: palety si naklikáte předem",
    text: "Na stránce výkupu pro soukromníky vyberete, jaké palety vezete a kolik. Seznam nám pošlete přes WhatsApp.",
    foto: "3d/krok-za-garazi.webp",
    alt: "Stoh použitých palet připravených k odvozu",
    odkaz: { t: "Spočítat palety", href: "/vykup-palet/soukromnici/#palety" },
    koncept: true,
  },
  {
    id: "oteviraci-doba",
    datum: "2026-12-01",
    nadpis: "Otevřeno máme do 15:30",
    text: "Palety vykupujeme a vydáváme od pondělí do pátku, 7:00–15:30.",
    foto: "dji-0002.webp",
    alt: "Areál Palety Vít z dronu",
    koncept: true,
  },
];

const NAHLED = process.env.NEXT_PUBLIC_NAHLED === "1";
export const aktualityVerejne = () => AKTUALITY.filter((a) => NAHLED || !a.koncept).sort((a, b) => b.datum.localeCompare(a.datum));
