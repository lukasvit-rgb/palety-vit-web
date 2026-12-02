import type { Metadata } from "next";
import { PageHero, CtaBand, H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

export const metadata: Metadata = {
  title: "Opravené EUR palety s licencí EPAL a UIC",
  description: "Licencovaný opravce EUR palet v systémech EPAL i UIC. Kvalitu oprav každý měsíc kontroluje inspektor. Prodej opravených palet, opravy vašich palet a výkup poškozených.",
};

const LIC = [
  ["EPAL", "CZ-326", "Opravy EPAL 1, 1200 × 800"],
  ["EUR / UIC", "008/2024", "Opravy podle normy UIC 435-4"],
  ["ISPM 15", "CZ-0753 HT", "Ošetření a značení dřevěných obalů"],
];

export default function Opravy() {
  return (
    <>
      <PageHero
        eyebrow="Opravy palet"
        title="Opravené EUR palety s licencí"
        mark="EPAL i UIC"
        text="Jsme licencovaný opravce EUR palet v obou systémech. V seznamu opravců EPAL nás najdete pod číslem CZ-326. Kvalitu oprav každý měsíc kontroluje nezávislý inspektor."
        cta={{ label: "Poptat opravené palety", href: "/kontakt/" }}
        img={B + "/brand/paleta-vykres.svg"}
        alt="Technický výkres palety EUR s rozměry 1200 × 800 × 144 mm"
        variant="drawing"
      />

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-2 md:py-28`} data-anchor="co-opravujeme">
        <div className="beat">
          <h2 data-motion="lines" className={H2}>Co opravujeme</h2>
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

      <section className="bg-sand" data-anchor="licence">
        <div className={`${WRAP} py-20 md:py-24`}>
          <h2 data-motion="lines" className={`beat ${H2}`}>Licence a kontrola</h2>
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

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="dve-moznosti">
        <h2 data-motion="lines" className={`beat ${H2}`}>Dvě možnosti</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-[8px] border border-black/10 p-7">
            <h3 className="text-[22px] font-semibold">Opravíme vaše palety</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-grey">Svezeme je, opravíme pod licencí a vrátíme. Cenu připravíme podle počtu, poškození a dopravy.</p>
          </div>
          <div className="rounded-[8px] border border-black/10 p-7">
            <h3 className="text-[22px] font-semibold">Vykoupíme poškozené a dodáme opravené</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-grey">Často to vyjde výhodněji. Spočítáme vám obě varianty.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Pošlete fotky, počet a místo" text="Nabídku pošleme nejpozději další pracovní den." label="Poptat opravu" />
    </>
  );
}
