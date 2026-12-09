import type { Metadata } from "next";
import Link from "next/link";
import { stranka } from "@/lib/sdileni";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { NavrharPalety } from "@/components/navrhar-palety";
import { navrhni } from "@/lib/navrhar";

/* v úvodu velká paleta 2400 × 1200 (přání Lukáše 9. 12.: ukázat, že děláme opravdu atypy), konstrukce z návrháře */
const VELKA = navrhni({ delka: 2400, sirka: 1200, nosnost: 1500 });

/* Zakázková výroba nových palet. Rozhodnutí Lukáše 9. 12. 2026 (podnět Ondřeje): vlastní položka v menu,
   ale jen jako doplňková služba (Company DNA: nové palety a zakázkovou výrobu neprezentovat jako hlavní službu).
   Fakta: výroba podle rozměru, nosnosti, konstrukce a počtu; ošetření ISPM 15 (licence CZ-0753 HT). Vlastní sušárnu nemáme, ošetření zajišťujeme přes partnera: nepsat „ošetříme“, ale „dodáme ošetřené“ (Lukáš 9. 12. 2026).
   Termíny, ceny ani minimální odběr neuvádět, dokud je Lukáš nepotvrdí.
   Nabídka u výroby trvá déle než u skladových palet (Lukáš 9. 12.: cenu ověřují u výrobců a hledají alternativy),
   proto tady neslibovat „nejpozději další pracovní den“. */

export const metadata: Metadata = stranka("atypicke", "/zakazkova-vyroba/", {
  title: "Zakázková výroba palet na míru",
  description: "Nové dřevěné palety podle vašeho rozměru, nosnosti a konstrukce. Pro export je dodáme ošetřené podle ISPM 15.",
});

const ZADANI: [string, string][] = [
  ["Rozměr", "Délka a šířka v milimetrech, případně výška."],
  ["Nosnost", "Kolik váží zboží na jedné paletě."],
  ["Konstrukce", "Na špalících, nebo na ližinách. Když nevíte, popište zboží a poradíme."],
  ["Počet kusů", "Jednorázová zakázka, nebo pravidelný odběr."],
];

export default function Vyroba() {
  return (
    <>
      <PageHero
        eyebrow="Zakázková výroba palet"
        title="Nové palety"
        mark="na míru"
        text="Když vám nesedí žádný běžný rozměr, vyrobíme nové palety podle vašeho zadání. Napište rozměr, nosnost a počet kusů. Cenu ověřujeme ve výrobě a hledáme i alternativy, proto nabídka trvá déle než u palet skladem."
        cta={{ label: "Navrhnout paletu", href: "#navrhar" }}
        img=""
        alt="Nová velkoformátová paleta 2400 × 1200 mm s kótami"
        variant="drawing"
        sketch={{ rozmer: [2400, 1200], kind: "paleta", popisek: "Nová paleta 2400 × 1200 · rozměr podle vás", predmet: { typ: "paleta", rozmer: [2400, 1200], jednorazova: true, epal: false, ton: "top", slaky: VELKA.slaky, spalik: [VELKA.spalik[0] / 100, VELKA.spalik[1] / 100], tl: VELKA.tl / 100, horni: VELKA.horni, sirka: VELKA.sirkaPrkna / 100 } }}
      />

      <section className="bg-sand" data-anchor="navrhar" id="navrhar">
        <div className={`${WRAP} py-20 md:py-28`}>
          <div className="beat max-w-2xl">
            <h2 className={H2}>Navrhněte si paletu</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Zadejte rozměr a nosnost. Hned uvidíte, kolik bude mít prken, svlaků a špalíků. Návrh pak jedním klikem pošlete v poptávce.</p>
          </div>
          <div className="mt-10">
            <NavrharPalety />
          </div>
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="zadani">
        <div className="beat">
          <h2 className={H2}>Co od vás potřebujeme</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">
            Bez návrháře stačí čtyři údaje. Máte vlastní výkres? Přiložte ho k poptávce.
          </p>
          <p className="mt-6 text-[18px] leading-relaxed text-grey">
            Palety pro export mimo EU dodáme ošetřené podle ISPM 15 a označené naší značkou CZ-0753 HT.
          </p>
        </div>
        <dl className="border-t border-ink">
          {ZADANI.map(([a, b]) => (
            <div key={a} className="grid gap-1 border-b border-black/10 py-4 text-[18px] sm:grid-cols-[160px_1fr] sm:gap-4">
              <dt className="font-semibold">{a}</dt>
              <dd className="text-grey">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-black/10" data-anchor="atypy">
        <div className={`${WRAP} py-16 md:py-20`}>
          <p className="beat max-w-3xl text-[18px] leading-relaxed text-grey">
            Potřebujete běžný atypický rozměr, třeba CP3 1140 × 1140 nebo čtvercovou paletu? Použité máme z výkupu.{" "}
            <Link href="/atypicke-palety/" className="font-medium text-ink underline underline-offset-4">Atypické palety</Link>
          </p>
        </div>
      </section>

      <PoptavkaSekce co="vyroba" title="Co potřebujete vyrobit?" text="Napište rozměr, nosnost, konstrukci a počet kusů, nebo přiložte výkres. Cenu ověřujeme ve výrobě a hledáme i alternativy, proto nabídka trvá déle než u palet skladem." />
    </>
  );
}
