/* Aktuality: krátké zprávy z provozu (fotka, pár vět, datum). Delší texty patří do blogu (blog.ts).
   Nová aktualita = nová položka nahoře. Položka s koncept: true je jen ukázka rozvržení:
   veřejně se neukazuje, vidět je jen v místním náhledu (NEXT_PUBLIC_NAHLED=1).
   Text každé aktuality schvaluje Lukáš. */
export type Aktualita = {
  id: string;
  datum: string; // RRRR-MM-DD
  nadpis: string;
  text: string;
  foto?: string; // cesta od /foto/
  alt?: string;
  odkaz?: { t: string; href: string };
  koncept?: boolean;
};

export const AKTUALITY: Aktualita[] = [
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
