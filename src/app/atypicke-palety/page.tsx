import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

/* Použité atypické palety. Fakta z Product DNA verze 1 (schválil Lukáš 7. 12. 2026).
   Atypy jsou na objednávku podle zásob z výkupu: nikdy nepsat „skladem“. Texty se ladí v kroku 3. */

export const metadata: Metadata = {
  title: "Použité atypické palety 1200 × 1000, CP3 1140 × 1140, čtvercové",
  description:
    "Použité atypické palety pro big bagy a zboží, které se nevejde na europaletu: 1200 × 1000, chemické CP1–CP9, čtvercové 1000–1150 mm, půlpalety. Na objednávku, nabídka nejpozději další pracovní den. Lomnička u Tišnova, Brno, celá ČR.",
};

const ROZMERY: { t: string; d: string; href?: string; img: string; alt: string }[] = [
  { t: "1200 × 1000", d: "Rámová, CP1 nebo klasická. Pytlované a sypké zboží, nápoje, chemie.", href: "/katalog/paleta-1200x1000/", img: "1200x1000", alt: "Použitá paleta 1200 × 1000" },
  { t: "Chemické palety CP", d: "Hlavně CP1, CP2, CP3 1140 × 1140 a CP9. Sudy, IBC kontejnery, big bagy.", href: "/katalog/paleta-cp3-1140x1140/", img: "cp3-1140x1140", alt: "Chemická paleta CP3 1140 × 1140" },
  { t: "Čtvercové palety", d: "1000 × 1000, 1050 × 1050, 1100 × 1100 a 1150 × 1150 mm.", href: "/katalog/paleta-1000x1000/", img: "1100x1100", alt: "Čtvercová paleta 1100 × 1100" },
  { t: "Půlpalety 800 × 600", d: "Bez značky EPAL. Menší zásilky a prodejní plochy.", href: "/katalog/pulpaleta-800x600/", img: "pulpaleta-800x600", alt: "Půlpaleta 800 × 600" },
];

const FAQ: [string, string][] = [
  ["Kdo na Moravě prodává použité atypické palety?", "Palety Vít v Lomničce u Tišnova, severně od Brna. Atypické palety vykupujeme a dál prodáváme, vozíme po celé ČR."],
  ["Máte palety 1140 × 1140 na big bagy?", "Chemické palety CP3 1140 × 1140 i další CP typy dodáváme podle zásob z výkupu. Napište počet a nejpozději další pracovní den víte, kolik jich máme a kdy je přivezeme."],
  ["Proč použitá a ne nová atypická paleta?", "Nových atypů se vyrábí málo, proto stojí výrazně víc. Použitá paleta ve stejném rozměru unese stejné zboží. Když přijde, co nesedí s domluvou, vyměníme nebo neúčtujeme."],
  ["Potřebuju je hned. Máte je skladem?", "Atypy dodáváme na objednávku podle zásob z výkupu. Termín, který vám v nabídce řekneme, platí."],
  ["Vykupujete atypické palety?", "Ano. Čtvercové, CP palety, půlpalety a další menší palety, které vám přebývají, odvezeme a zaplatíme."],
];

export default function Atypy() {
  return (
    <>
      <PageHero
        eyebrow="Použité atypické palety"
        title="Palety pro zboží, které se na europaletu"
        mark="nevejde"
        text="Big bagy, sudy a jiné balení potřebují paletu svého rozměru. Dodáme použité atypické palety levněji než nové. Nabídku s počtem a termínem pošleme nejpozději další pracovní den."
        cta={{ label: "Poptat atypické palety", href: "#poptavka" }}
        img=""
        alt="Výkres chemické palety CP3 1140 × 1140"
        variant="drawing"
        sketch={{ rozmer: [1140, 1140], kind: "paleta", popisek: "Paleta CP3 · 1140 × 1140 mm", predmet: { typ: "paleta", rozmer: [1140, 1140], ram: true, jednorazova: true, horni: 9, ton: "svetla", vyskaKota: false } }}
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="rozmery">
        <div className="beat max-w-3xl">
          <h2 className={H2}>Jaké rozměry dodáváme</h2>
          <p className="mt-3 text-[18px] text-grey">Všechny palety jsou použité, z našeho výkupu. Dodáváme je na objednávku podle aktuálních zásob.</p>
        </div>
        <div className="mt-10 border-t border-ink">
          {ROZMERY.map((r) => (
            <div key={r.t} className="grid gap-4 border-b border-black/10 py-6 md:grid-cols-[140px_240px_1fr_auto] md:items-center">
              <img src={`${B}/foto/produkty/${r.img}.jpg`} alt={r.alt} className="h-28 w-36 rounded-[6px] border border-black/10 bg-white object-contain p-2" loading="lazy" />
              <h3 className="font-mono text-[22px]">{r.t}</h3>
              <p className="text-[18px] leading-relaxed text-grey">{r.d}</p>
              {r.href && (
                <Link href={r.href} className="text-[16px] underline underline-offset-4">Parametry a poptávka</Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand" data-anchor="proc-pouzite">
        <div className={`${WRAP} grid gap-10 py-20 md:grid-cols-3 md:py-24`}>
          {[
            ["Levněji než nové", "Nových atypů se vyrábí málo, a proto stojí výrazně víc. Použitá paleta ve stejném rozměru udělá stejnou práci."],
            ["Víte hned, na čem jste", "Nejpozději další pracovní den vám řekneme cenu, počet a termín. Ten termín platí."],
            ["Oběma směry", "Atypy, které vám přebývají, od vás vykoupíme. Palety řešíte s jedním dodavatelem."],
          ].map(([t, d]) => (
            <div key={t} className="beat border-t border-ink pt-4">
              <h3 className="text-[22px] font-semibold">{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-grey">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="otazky">
        <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
        <div className="mt-8 border-t border-ink">
          {FAQ.map(([q, a]) => (
            <details key={q} className="border-b border-black/10 py-5">
              <summary className="cursor-pointer list-none text-[20px] font-semibold">{q}</summary>
              <p className="mt-3 max-w-3xl text-[18px] leading-relaxed text-grey">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <PoptavkaSekce co="atypy" title="Jaký rozměr potřebujete?" text="Napište rozměr, počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
