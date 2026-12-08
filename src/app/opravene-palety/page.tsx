import type { Metadata } from "next";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { Kroky, type Krok } from "@/components/kroky";
import { B } from "@/lib/base";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Opravy EUR palet s licencí EPAL a UIC",
  description: "Licencovaný opravce EUR palet v systémech EPAL i UIC. Opravíme vaše palety, nebo poškozené vykoupíme a dodáme roztříděné. Kvalitu oprav každý měsíc kontroluje inspektor.",
};

const LIC = [
  ["EPAL", "CZ-326", "Opravy EPAL 1, 1200 × 800"],
  ["EUR / UIC", "008/2024", "Opravy podle normy UIC 435-4"],
  ["ISPM 15", "CZ-0753 HT", "Ošetření a značení dřevěných obalů"],
];

/* Postup opravy palet zákazníka: svoz, oprava, vrácení (AI mozek: opravy palet). Dobu opravy neuvádět, není ověřená. */
const KROKY: Krok[] = [
  { kdy: "začínáte vy", t: "Počet a fotky", d: "Napíšete, kolik palet máte a co je na nich poškozené. Nabídku pošleme nejpozději další pracovní den.", img: "oprava-poskozene", alt: "Poškozené EUR palety, kterým chybí prkna, 3D model" },
  { kdy: "s licencí EPAL a UIC", t: "Svezeme a opravíme", d: "Vyměníme zlomená prkna a poškozené špalíky. Palety, které už dobře nedrží, zpevníme hřebíky.", img: "opravena", alt: "Použitá EUR paleta s novým světlým prknem, 3D model" },
  { kdy: "po opravě", t: "Vrátíme vám je", d: "Opravené palety dostanete zpět. Cenu připravíme předem podle počtu, poškození a dopravy.", img: "oprava-hotove", alt: "Stoh opravených EUR palet s vyměněnými prkny, 3D model" },
];

export default function Opravy() {
  return (
    <>
      <PageHero
        eyebrow="Opravy palet"
        title="Opravy EUR palet s licencí"
        mark="EPAL i UIC"
        text="Jsme licencovaný opravce EUR palet v obou systémech. V seznamu opravců EPAL nás najdete pod číslem CZ-326. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor."
        cta={{ label: "Poptat opravu palet", href: "#poptavka" }}
        img=""
        alt="Do použité EUR palety dosedá nové světlé prkno"
        variant="drawing"
        sketch={{ rozmer: [1200, 800], kind: "paleta", popisek: "Zlomené prkno nahradíme novým", predmet: { typ: "oprava", rozmer: [1200, 800], epal: true, koty: false, zoom: 0.92 } }}
      />

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-2 md:py-28`} data-anchor="co-opravujeme">
        <div className="beat">
          <h2 className={H2}>Co opravujeme</h2>
          <ul className="mt-6 border-t border-black/10">
            {["Měníme zlomená a naštípnutá prkna.", "Měníme poškozené špalíky.", "Palety, které už dobře nedrží, zpevňujeme hřebíky."].map((x) => (
              <li key={x} className="border-b border-black/10 py-4 text-[18px]">{x}</li>
            ))}
          </ul>
          <p className="mt-6 text-[18px] leading-relaxed text-grey"><b className="font-semibold text-ink">Hranice:</b> paletu poškozenou ve více než pěti prvcích neopravujeme. Rozebereme ji na materiál pro opravy dalších palet.</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img src={B + "/foto/lv-27.jpg"} alt="Špalíky palet se značkou CZ-0753 HT" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </section>

      <section className="bg-sand" data-anchor="jak" id="jak">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={`beat ${H2}`}>Jak oprava probíhá</h2>
          <div className="mt-10">
            <Kroky kroky={KROKY} />
          </div>
        </div>
      </section>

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
          <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-grey">Každý měsíc k nám přijíždí nezávislý inspektor a kontroluje materiál na opravy: prkna, špalíky i hřebíky.</p>
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="dve-moznosti">
        <div className={`${WRAP} py-20 md:py-28`}>
        <h2 className={`beat ${H2}`}>Dvě možnosti</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-[8px] border border-black/10 p-7">
            <h3 className="text-[22px] font-semibold">Opravíme vaše palety</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-grey">Svezeme je, opravíme pod licencí a vrátíme. Cenu připravíme podle počtu, poškození a dopravy.</p>
          </div>
          <div className="rounded-[8px] border border-black/10 p-7">
            <h3 className="text-[22px] font-semibold">Vykoupíme poškozené a dodáme roztříděné</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-grey">Spočítáme vám obě varianty a vyberete si.</p>
          </div>
        </div>
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="kam-jdou">
        <div className={`${WRAP} beat py-16 md:py-20`}>
          <p className="max-w-3xl text-[20px] leading-relaxed">Opravené palety neprodáváme zvlášť. Po opravě každou zařadíme podle stavu do třídy A nebo B, stejně jako ostatní použité EUR palety.</p>
          <Link href="/katalog/eur-paleta/" className="mt-5 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">EUR palety a jejich třídy <ArrowRight size={16} strokeWidth={1.5} /></Link>
        </div>
      </section>

      <PoptavkaSekce co="opravy" title="Kolik palet potřebujete opravit?" text="Vyberte počet, napište jméno a e-mail. S fotkou poškození řekneme cenu přesněji. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
