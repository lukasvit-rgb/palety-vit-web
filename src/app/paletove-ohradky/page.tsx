import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

/* Paletové ohrádky 1200 × 800, nabídka „Bedna z palety“.
   Fakta z Product DNA verze 2 (schválil Lukáš 7. 12. 2026). Texty se ladí v kroku 3. */

export const metadata: Metadata = stranka("ohradky", "/paletove-ohradky/", {
  title: "Paletové ohrádky a nástavce 1200 × 800",
  description:
    "Paletové ohrádky a nástavce na europaletu 1200 × 800. Použité světlé i tmavé skladem, nové na objednávku, k nim víka. Až 2 500 ks na kamion, po celé ČR.",
});

const VARIANTY = [
  { t: "Použité světlé", d: "Světlé dřevo, menší známky použití. Skladem.", img: "ohradka-svetla", alt: "Použitá světlá paletová ohrádka na europaletě" },
  { t: "Použité tmavé", d: "Tmavší dřevo, plně funkční. Skladem.", img: "ohradka-tmava", alt: "Použitá tmavá paletová ohrádka na europaletě" },
  { t: "Nové", d: "Na objednávku, termín potvrdíme v nabídce.", img: "ohradka-nova", alt: "Nová paletová ohrádka na europaletě" },
];

const KROKY = [
  ["01", "Řeknete variantu, počet a termín", "Použité světlé, tmavé, nebo nové. Kolik kusů, kam a kdy."],
  ["02", "Nabídka nejpozději další pracovní den", "Cena, termín a doprava. Na přání pošleme fotky ohrádek předem."],
  ["03", "Kontrola před expedicí", "Použité ohrádky třídíme na světlé a tmavé, kontrolujeme panty a prkna."],
  ["04", "Jedna doprava", "Složené ohrádky přibalíme k dodávce palet, nebo přijedou samostatně."],
];

const FAQ: [string, string][] = [
  ["Kde koupit paletové ohrádky u Brna?", "V Lomničce u Tišnova, severně od Brna. Použité ohrádky 1200 × 800 máme skladem, vozíme je po celé ČR, nebo si pro ně přijeďte."],
  ["Jsou použité ohrádky v pořádku?", "Před expedicí kontrolujeme panty a prkna. Když přijde, co nesedí s domluvou, vyměníme nebo neúčtujeme. Na přání pošleme fotky předem."],
  ["Kolik ohrádek se vejde do kamionu?", "Složených až 2 500 kusů. Proto doprava na kus vyjde levně, i když objednáte jen ohrádky."],
  ["Prodáváte i menší množství?", "Ano. Přibalíme je k dodávce palet, nebo si pro ně přijeďte do Lomničky. Po domluvě vás naložíme do 30 minut."],
  ["Máte ohrádky na půlpaletu 800 × 600?", "Jen podle aktuálních zásob. Napište nám počet, rovnou řekneme, co máme."],
  ["Vykupujete i ohrádky?", "Ano. Ohrádky a palety, které vám přebývají, odvezeme a zaplatíme."],
];

export default function Ohradky() {
  return (
    <>
      <PageHero
        eyebrow="Paletové ohrádky a nástavce 1200 × 800"
        title="Z palety bedna"
        mark="na díly"
        text="Skládací dřevěné ohrádky na europaletu, někdy se jim říká paletové nástavce. Použité světlé i tmavé máme skladem, nové dovezeme na objednávku. Přivezeme je samostatně, nebo spolu s paletami jedním kamionem."
        cta={{ label: "Poptat ohrádky", href: "#poptavka" }}
        img=""
        alt="Výkres paletové ohrádky 1200 × 800 nasazené na europaletě"
        variant="drawing"
        sketch={{ rozmer: [1200, 800], kind: "nastavec", popisek: "Ohrádka 1200 × 800 × 200 mm · kovové panty", predmet: { typ: "ohradka", rozmer: [1200, 800], ton: "svetla", tonOhradky: "svetla" } }}
      />

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="co-to-je">
        <div className="beat">
          <h2 className={H2}>Co to je</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">
            Ohrádky nasadíte na europaletu a poskládáte na výšku dílů. Díly, výlisky a odlitky mají pevný obal pro převoz mezi pracovišti i expedici. Plné se stohují, prázdné se složí do malého místa.
          </p>
        </div>
        <div>
        <dl className="border-t border-ink">
          {[
            ["Rozměr", "1200 × 800 × 200 mm"],
            ["Materiál", "dřevo přes 20 mm, kovové panty"],
            ["Provedení", "skládací, stohovatelné"],
            ["Na kamion", "až 2 500 ks složených"],
          ].map(([a, b]) => (
            <div key={a} className="grid grid-cols-[160px_1fr] border-b border-black/10 py-4 text-[18px]">
              <dt className="text-grey">{a}</dt>
              <dd className="font-semibold">{b}</dd>
            </div>
          ))}
        </dl>
        <figure className="mt-8 flex items-center gap-5 rounded-[8px] border border-black/10 bg-white p-4">
          <img src={`${B}/foto/produkty/ohradky-balik.webp`} alt="Balík složených paletových ohrádek" className="h-32 w-32 shrink-0 object-contain" loading="lazy" />
          <figcaption className="text-[16px] leading-relaxed text-grey">Složené ohrádky vozíme v balících. Do kamionu jich naložíme až 2 500.</figcaption>
        </figure>
        </div>
      </section>

      <section className="bg-sand" data-anchor="varianty">
        <div className={`${WRAP} py-20 md:py-24`}>
          <h2 className={`beat ${H2}`}>Tři varianty</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {VARIANTY.map((v) => (
              <div key={v.t} className="overflow-hidden rounded-[8px] border border-black/10 bg-white">
                <div className="aspect-[4/3] border-b border-black/10">
                  <img src={`${B}/foto/produkty/${v.img}.webp`} alt={v.alt} className="h-full w-full object-contain p-3" loading="lazy" />
                </div>
                <div className="p-7">
                  <h3 className="text-[22px] font-semibold">{v.t}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-grey">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/katalog/paletove-viko/" className="group mt-5 grid items-center gap-5 overflow-hidden rounded-[8px] border border-black/10 bg-white transition-colors hover:border-black/40 sm:grid-cols-[200px_1fr_auto] sm:pr-7">
            <div className="aspect-[4/3] border-b border-black/10 sm:border-b-0 sm:border-r">
              <img src={`${B}/foto/produkty/viko-1200x800.webp`} alt="Stoh paletových vík 1200 × 800" className="h-full w-full object-contain p-3" loading="lazy" />
            </div>
            <div className="px-7 pb-7 sm:p-0">
              <h3 className="text-[22px] font-semibold underline-offset-4 group-hover:underline">K ohrádkám i víka</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-grey">Dřevěné víko 1200 × 800, nové i použité, uzavře plnou ohrádku shora. Dodáme je podle zásob, spolu s ohrádkami.</p>
            </div>
            <ArrowRight size={24} strokeWidth={1.5} className="mx-7 mb-7 transition-transform group-hover:translate-x-1 sm:m-0" aria-hidden />
          </Link>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="pro-koho">
        <div className="beat max-w-3xl">
          <h2 className={H2}>Pro koho</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">
            Pro kovovýrobu a strojírenství, slévárny, dodavatele pro automotive, výrobu plastů a obchodníky s obaly. Všude tam, kde se díly skladují a expedují na europaletách.
          </p>
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="jak-to-probiha">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={`beat ${H2}`}>Jak to probíhá</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {KROKY.map(([n, t, d]) => (
              <div key={n} className="border-t border-ink pt-4">
                <p className="font-mono text-[14px] text-grey">{n}</p>
                <h3 className="mt-2 text-[20px] font-semibold">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand" data-anchor="otazky">
        <div className={`${WRAP} py-20 md:py-24`}>
          <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
          <div className="mt-8 border-t border-ink">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-black/10 py-5">
                <summary className="cursor-pointer list-none text-[20px] font-semibold">{q}</summary>
                <p className="mt-3 max-w-3xl text-[18px] leading-relaxed text-grey">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-[16px] text-grey">
            Podle zásob dodáme i <Link href="/katalog/paletovy-nastavec-800x600/" className="underline underline-offset-4">ohrádku 800 × 600 na půlpaletu</Link>.
          </p>
        </div>
      </section>

      <PoptavkaSekce co="ohradky" title="Kolik ohrádek potřebujete?" text="Vyberte variantu a počet, napište jméno a e-mail. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
