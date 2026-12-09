import type { Metadata } from "next";
import Link from "next/link";
import { stranka } from "@/lib/sdileni";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";

/* Zakázková výroba nových palet. Rozhodnutí Lukáše 9. 12. 2026 (podnět Ondřeje): vlastní položka v menu,
   ale jen jako doplňková služba (Company DNA: nové palety a zakázkovou výrobu neprezentovat jako hlavní službu).
   Fakta: výroba podle rozměru, nosnosti, konstrukce a počtu; ošetření ISPM 15 (licence CZ-0753 HT).
   Termíny, ceny ani minimální odběr neuvádět, dokud je Lukáš nepotvrdí. */

export const metadata: Metadata = stranka("atypicke", "/zakazkova-vyroba/", {
  title: "Zakázková výroba palet na míru",
  description: "Nové dřevěné palety podle vašeho rozměru, nosnosti a konstrukce. Na přání ošetřené podle ISPM 15 pro export. Ozveme se nejpozději další pracovní den.",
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
        eyebrow="Zakázková výroba"
        title="Nové palety"
        mark="na míru"
        text="Když vám nesedí žádný běžný rozměr, vyrobíme nové palety podle vašeho zadání. Napište rozměr, nosnost a počet kusů a ozveme se nejpozději další pracovní den."
        cta={{ label: "Poslat zadání", href: "#poptavka" }}
        img=""
        alt="Výkres nové palety 1100 × 900 mm s kótami"
        variant="drawing"
        sketch={{ rozmer: [1100, 900], kind: "paleta", popisek: "Nová paleta · rozměr podle vás", predmet: { typ: "paleta", rozmer: [1100, 900], jednorazova: true, ton: "top" } }}
      />

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="zadani">
        <div className="beat">
          <h2 className={H2}>Co od vás potřebujeme</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">
            Stačí čtyři údaje. Na zbytek se doptáme, než pošleme cenu a termín.
          </p>
          <p className="mt-6 text-[18px] leading-relaxed text-grey">
            Palety pro export mimo EU ošetříme podle ISPM 15. Licenci máme pod číslem CZ-0753 HT.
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

      <section className="bg-sand" data-anchor="atypy">
        <div className={`${WRAP} py-16 md:py-20`}>
          <p className="beat max-w-3xl text-[18px] leading-relaxed text-grey">
            Potřebujete běžný atypický rozměr, třeba CP3 1140 × 1140 nebo čtvercovou paletu? Použité máme z výkupu.{" "}
            <Link href="/atypicke-palety/" className="font-medium text-ink underline underline-offset-4">Atypické palety</Link>
          </p>
        </div>
      </section>

      <PoptavkaSekce co="vyroba" title="Co potřebujete vyrobit?" text="Napište rozměr, nosnost, konstrukci a počet kusů. Ozveme se nejpozději další pracovní den." />
    </>
  );
}
