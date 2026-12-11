import Link from "next/link";
import { stranka } from "@/lib/sdileni";
import type { Metadata } from "next";
import { PageHero, H2, WRAP } from "@/components/blocks";
import { Kroky, Otazky, type Krok } from "@/components/kroky";
import { VykupKalkulacka } from "@/components/vykup-kalkulacka";
import { JsonLd, FIRMA, CR, drobecky } from "@/lib/jsonld";
import { WEB } from "@/lib/sdileni";

/* Výkupna pro každého ve stejných blocích jako zbytek webu (přestavba 8. 12. 2026, dřív vložená stránka s animací).
   Fakta z Product DNA výkupu: jakékoli množství, bez ohlášení, Po–Pá 7:00–15:30, platba hotově po vytřídění,
   k soukromníkům pro palety nejezdíme. Kontakt pro soukromníky: Ondřej Vít, WhatsApp i telefon 777 501 656. */

export const metadata: Metadata = stranka("soukromnici", "/vykup-palet/soukromnici/", {
  title: "Výkup palet pro soukromníky v Tišnově",
  description: "Máte pár palet? Přivezte je do Lomničky u Tišnova, před vámi je přebereme a zaplatíme hotově. Pondělí až pátek 7:00–15:30, bez ohlášení.",
});

const KROKY: Krok[] = [
  { kdy: "kdykoli", t: "Naklikáte, co máte", d: "Kalkulačka hned ukáže, kolik zhruba dostanete. Seznam pošlete přes WhatsApp, klidně s fotkou.", img: "krok-za-garazi", alt: "Několik použitých palet, jedné chybí prkna, 3D model" },
  { kdy: "Po–Pá 7:00–15:30", t: "Přivezete je do Lomničky", d: "Jakékoli množství, klidně jednu paletu. Ohlašovat se nemusíte, palety vám složí náš vozíčkář.", img: "krok-nalozeno", alt: "Stoh šesti použitých palet, 3D model" },
  { kdy: "hned na místě", t: "Přebereme a zaplatíme hotově", d: "Palety roztřídíme před vámi, takže vidíte, co je co. Peníze dostanete na ruku.", img: "krok-prebrano", alt: "Palety roztříděné na světlé, tmavé a poškozené, 3D model" },
];

const FAQ: [string, string][] = [
  ["Kolik za palety dostanu?", "Naklikejte v kalkulačce, jaké palety máte a kolik. Hned uvidíte orientační částku podle našeho ceníku. Konečnou částku určí přebrání na místě, před vámi."],
  ["Nevím, jakou paletu mám.", "Vyfoťte ji a pošlete nám fotku na WhatsApp. Napíšeme vám, co to je a kolik za ni dostanete."],
  ["Je to jen pár kusů.", "Vykupujeme jakékoli množství, i jednu paletu. Přivezte je do Lomničky v pondělí až pátek mezi 7:00 a 15:30, ohlašovat se nemusíte."],
  ["Přijedete si pro palety ke mně domů?", "Pro pár kusů nejezdíme, kamionem jezdíme pro větší množství k firmám. Máte toho opravdu hodně? Napište nám, domluvíme se."],
  ["Kdy dostanu peníze?", "Hotově, hned jak palety u nás roztřídíme."],
  ["Co nevykupujete?", "Shnilé palety, čínské palety a nic z plastu."],
];

/* Služba pro vyhledávače a AI asistenty. Otevírací doba musí sedět s udaje-firmy.tsx. */
const LD = [
  {
    "@type": "Service",
    "@id": `${WEB}/vykup-palet/soukromnici/#sluzba`,
    name: "Výkup palet pro soukromníky",
    serviceType: "Výkup palet",
    url: `${WEB}/vykup-palet/soukromnici/`,
    description: "Přivezte palety do Lomničky u Tišnova. Vykoupíme jakékoli množství a zaplatíme hotově. Bez ohlášení, pondělí až pátek 7:00–15:30.",
    provider: FIRMA,
    audience: { "@type": "PeopleAudience", name: "Soukromníci" },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: { "@type": "ContactPoint", telephone: "+420777501656" },
      serviceLocation: { "@type": "Place", name: "Areál Palety Vít", address: { "@type": "PostalAddress", streetAddress: "Lomnička 187", postalCode: "666 01", addressLocality: "Tišnov", addressCountry: "CZ" } },
    },
    hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "15:30" },
  },
  drobecky("/vykup-palet/soukromnici/", [["Výkup palet", "/vykup-palet/"], ["Výkup palet pro soukromníky"]]),
];

export default function Soukromnici() {
  return (
    <>
      <JsonLd data={LD} />
      <PageHero
        eyebrow="Výkup palet pro soukromníky"
        title="Z palet za garáží"
        mark="hotovost"
        text="Naložíte, přivezete, my je před vámi přebereme a peníze dostanete na ruku. Naklikejte, co vezete, a hned uvidíte, kolik zhruba dostanete."
        cta={{ label: "Spočítat, kolik dostanu", href: "#palety" }}
        img=""
        alt="Dvě použité palety na sobě, horní chybí prkno"
        variant="drawing"
        sketch={{ rozmer: [1200, 800], kind: "paleta", popisek: "Bereme i poškozené", predmet: { typ: "vykup", rozmer: [1200, 800], epal: true, koty: false, zoom: 1.08 } }}
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="palety" id="palety">
        <div className="beat max-w-3xl">
          <h2 className={H2}>Pošlete nám, co máte</h2>
          <p className="mt-3 text-[18px] leading-relaxed text-grey">Najděte svoje palety, ohrádky nebo kovové bedny a naklikejte kusy. Hned uvidíte, kolik zhruba dostanete. Seznam nám pak pošlete přes WhatsApp, klidně s fotkou. Bereme jakékoli množství, klidně jednu.</p>
        </div>
        <VykupKalkulacka />
      </section>

      <section className="bg-sand" data-anchor="jak" id="jak">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={`beat ${H2}`}>Jak to probíhá</h2>
          <div className="mt-10">
            <Kroky kroky={KROKY} />
          </div>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="otazky">
        <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
        <Otazky faq={FAQ} />
      </section>

      <section className="bg-ink text-white" data-anchor="vyzva">
        <div className="beat mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-[-0.02em]">Máte palet stovky?</h2>
            <p className="mt-3 max-w-xl text-[18px] text-grey-light">Firmám pro palety přijedeme kamionem a zaplatíme podle třídicího protokolu.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/vykup-palet/#firma" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Výkup pro firmy</Link>
          </div>
        </div>
      </section>
    </>
  );
}
