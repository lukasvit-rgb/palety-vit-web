import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import Link from "next/link";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { ProduktKarta } from "@/components/produkt-karta";
import { produkt } from "@/content/katalog";

/* Použité atypické palety. Fakta z Product DNA verze 1 (schválil Lukáš 7. 12. 2026).
   Atypy jsou na objednávku podle zásob z výkupu: nikdy nepsat „skladem“. Texty se ladí v kroku 3. */

export const metadata: Metadata = stranka("atypicke", "/atypicke-palety/", {
  title: "Použité atypické palety 1200 × 1000, CP3 1140 × 1140, čtvercové",
  description:
    "Použité atypické palety pro big bagy a zboží, které se nevejde na europaletu: 1200 × 1000, chemické CP1–CP9, čtvercové 1000–1150 mm, půlpalety. Na objednávku, nabídka nejpozději další pracovní den. Lomnička u Tišnova, Brno, celá ČR.",
});

/* karty produktů: skutečné fotky jsou až na kartě, tady jen lehký rozcestník */
const KARTY = ["paleta-cp3-1140x1140", "paleta-1100x1100", "paleta-1000x1000", "pulpaleta-800x600"].map((x) => produkt(x)!);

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
        sketch={{ rozmer: [1140, 1140], kind: "paleta", popisek: "Paleta CP3 · 1140 × 1140 mm", predmet: { typ: "paleta", rozmer: [1140, 1140], cp3: true, jednorazova: true, ton: "svetla", vyskaKota: false } }}
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="rozmery">
        <div className="beat max-w-3xl">
          <h2 className={H2}>Jaké rozměry dodáváme</h2>
          <p className="mt-3 text-[18px] text-grey">Všechny palety jsou použité, z našeho výkupu. Dodáváme je na objednávku podle aktuálních zásob.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KARTY.map((x) => <ProduktKarta key={x.slug} p={x} />)}
        </div>
        <p className="mt-8 max-w-3xl text-[18px] leading-relaxed text-grey">
          Dodáváme i další chemické palety CP (CP1, CP2 a CP9) a čtvercové palety 1050 × 1050 a 1150 × 1150 mm. Napište rozměr a řekneme, co máme. Palety 1200 × 1000 mají <Link href="/katalog/paleta-1200x1000/" className="underline underline-offset-4">vlastní stránku</Link>.
        </p>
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

      <PoptavkaSekce co="atypy" title="Jaký rozměr potřebujete?" text="Vyberte rozměr a počet, napište jméno a e-mail. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
