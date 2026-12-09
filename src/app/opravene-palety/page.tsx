import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { Kroky, type Krok } from "@/components/kroky";
import { B, velka } from "@/lib/base";
import { JsonLd, FIRMA, CR, drobecky } from "@/lib/jsonld";
import { WEB } from "@/lib/sdileni";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = stranka("licence", "/opravene-palety/", {
  title: "Licence EPAL a UIC: EUR palety opravujeme sami",
  description: "Palety Vít je licencovaný opravce EUR palet v systémech EPAL (CZ-326) i UIC. Poškozené palety vykoupíme, opravíme a zařadíme do třídy A nebo B. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor.",
});

const LIC = [
  ["EPAL", "CZ-326", "Opravy EPAL 1, 1200 × 800"],
  ["EUR / UIC", "008/2024", "Opravy podle normy UIC 435-4"],
  ["ISPM 15", "CZ-0753 HT", "Ošetření a značení dřevěných obalů"],
];

/* Stránka o licenci (rozhodnutí Lukáše 8. 12. 2026): opravy nejsou samostatná služba v menu, ale doklad kvality.
   Hlavní cesta vede na výkup poškozených palet. Opravu vlastních palet lze poptat formulářem dole. Dobu opravy neuvádět, není ověřená. */
const KROKY: Krok[] = [
  { kdy: "výkup", t: "Vykoupíme poškozené", d: "Bereme i palety s prasklým prknem nebo ulomeným špalíkem. Odvezeme je s ostatními paletami.", img: "oprava-poskozene", alt: "Poškozené EUR palety, kterým chybí prkna, 3D model" },
  { kdy: "s licencí EPAL a UIC", t: "Opravíme je sami", d: "Vyměníme zlomená prkna a poškozené špalíky. Palety, které už dobře nedrží, zpevníme hřebíky.", img: "opravena", alt: "Použitá EUR paleta s novým světlým prknem, 3D model" },
  { kdy: "po opravě", t: "Zařadíme do třídy A nebo B", d: "Opravenou paletu roztřídíme podle stavu stejně jako ostatní použité EUR palety.", img: "oprava-hotove", alt: "Stoh opravených EUR palet s vyměněnými prkny, 3D model" },
];

/* Služba pro vyhledávače a AI asistenty. */
const LD = {
  "@type": "Service",
  "@id": `${WEB}/opravene-palety/#sluzba`,
  name: "Opravy EUR palet s licencí EPAL a UIC",
  serviceType: "Oprava palet",
  url: `${WEB}/opravene-palety/`,
  description: "Licencovaný opravce EUR palet v systémech EPAL (CZ-326) i UIC (008/2024). Poškozené palety vykoupíme, opravíme a zařadíme do třídy A nebo B. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor.",
  provider: FIRMA,
  areaServed: CR,
  audience: { "@type": "BusinessAudience", name: "Firmy" },
};

export default function Opravy() {
  return (
    <>
      <JsonLd data={LD} />
      <PageHero
        eyebrow="Licence EPAL a UIC"
        title="Palety opravujeme s licencí"
        mark="EPAL i UIC"
        text="Jsme licencovaný opravce EUR palet v obou systémech. V seznamu opravců EPAL nás najdete pod číslem CZ-326. Poškozené palety od vás vykoupíme a opravíme je sami. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor."
        cta={{ label: "Máte poškozené palety? Vykoupíme je", href: "/vykup-palet/" }}
        img=""
        alt="Do použité EUR palety dosedá nové světlé prkno"
        variant="drawing"
        sketch={{ rozmer: [1200, 800], kind: "paleta", popisek: "Zlomené prkno nahradíme novým", predmet: { typ: "oprava", rozmer: [1200, 800], epal: true, koty: false, zoom: 0.92 } }}
      />

      <section data-anchor="licence">
        <div className={`${WRAP} py-20 md:py-24`}>
          <h2 className={`beat ${H2}`}>Licence a kontrola</h2>
          <div className="mt-8 border-t border-ink">
            {LIC.map(([a, b, c]) => (
              <div key={a} className="grid gap-1 border-b border-black/10 py-5 md:grid-cols-[200px_240px_1fr] md:items-baseline">
                <div className="text-[18px] font-semibold">{a}</div>
                <div className="font-mono text-[22px]">{b}</div>
                <div className="text-[16px] text-grey">{c}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-grey">Každý měsíc k nám přijíždí nezávislý inspektor. Kontroluje samotné opravené palety i materiál na opravy: prkna, špalíky a hřebíky.</p>
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 border-t border-black/10 py-20 md:grid-cols-2 md:py-28`} data-anchor="co-opravujeme">
        <div className="beat">
          <h2 className={H2}>Co při opravě měníme</h2>
          <ul className="mt-6 border-t border-black/10">
            {["Měníme zlomená a naštípnutá prkna.", "Měníme poškozené špalíky.", "Palety, které už dobře nedrží, zpevňujeme hřebíky."].map((x) => (
              <li key={x} className="border-b border-black/10 py-4 text-[18px]">{x}</li>
            ))}
          </ul>
          <p className="mt-6 text-[18px] leading-relaxed text-grey"><b className="font-semibold text-ink">Hranice:</b> paletu poškozenou ve více než pěti prvcích neopravujeme. Rozebereme ji na materiál pro opravy dalších palet.</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img {...velka(B + "/foto/lv-27.webp", "(min-width: 768px) 50vw, 100vw")} alt="Špalíky palet se značkou CZ-0753 HT" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </section>

      <section className="bg-sand" data-anchor="jak" id="jak">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={`beat ${H2}`}>Od poškozené palety k třídě A nebo B</h2>
          <div className="mt-10">
            <Kroky kroky={KROKY} />
          </div>
        </div>
      </section>


      <section className="border-t border-black/10" data-anchor="kam-jdou">
        <div className={`${WRAP} beat py-16 md:py-20`}>
          <p className="max-w-3xl text-[20px] leading-relaxed">Opravené palety neprodáváme zvlášť. Po opravě každou zařadíme podle stavu do třídy A nebo B, stejně jako ostatní použité EUR palety.</p>
          <Link href="/katalog/eur-paleta/" className="mt-5 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">EUR palety a jejich třídy <ArrowRight size={16} strokeWidth={1.5} /></Link>
        </div>
      </section>

      <PoptavkaSekce co="opravy" title="Chcete opravit vlastní palety?" text="Napište počet, jméno a e-mail, s fotkou poškození řekneme cenu přesněji. Spočítáme vám opravu i výkup a vyberete si. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
