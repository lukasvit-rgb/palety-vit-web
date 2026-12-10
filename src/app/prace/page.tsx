import type { Metadata } from "next";
import { stranka, WEB } from "@/lib/sdileni";
import { PageHero, H2, WRAP } from "@/components/blocks";
import { JsonLd, FIRMA, drobecky } from "@/lib/jsonld";
import { B } from "@/lib/base";

/* Nábor (Lukáš 10. 12. 2026): opraváře palet hledáme pořád, další lidi do party průběžně.
   Podle inzerátu na Facebooku z 3. 4. 2025, přepsáno do tónu webu (vykání, bez emoji).
   Mzda 25 000 Kč a výhody potvrdil Lukáš 10. 12. 2026. */
export const metadata: Metadata = stranka("kdo-jsme", "/prace/", {
  title: "Práce: hledáme opraváře palet | Lomnička u Tišnova",
  description: "Hledáme opraváře palet do party v Lomničce u Tišnova. Jedna směna, 25 000 Kč nástupní hrubá mzda, příspěvek na obědy, HPP nebo DPP. Všechno vás naučíme.",
});

const MZDA = 25000;

const BLOKY: { t: string; body: string[] }[] = [
  {
    t: "Co budete dělat",
    body: [
      "Opravovat rozbité palety kladivem, pneumatickou pistolí a rukama.",
      "Třídit palety podle kvality. Všechno vás naučíme.",
      "Starat se o nářadí, ať je pořád v pořádku.",
      "Dodržovat základní bezpečnost práce.",
    ],
  },
  {
    t: "Co od vás potřebujeme",
    body: [
      "Rádi pracujete rukama a nezaleknete se těžšího kusu dřeva.",
      "Víte, co je kladivo a hřebík, a umíte je použít.",
      "Chodíte do práce včas.",
      "Řidičák na vysokozdvižný vozík je výhoda, ale není nutný.",
    ],
  },
  {
    t: "Co od nás dostanete",
    body: [
      `${MZDA.toLocaleString("cs-CZ")} Kč nástupní hrubá mzda.`,
      "Příspěvek na obědy.",
      "Posilovnu přímo u nás na dílně.",
      "4 týdny dovolené.",
      "Jednu směnu, večer máte volno.",
      "Hlavní pracovní poměr, nebo dohodu, podle domluvy.",
      "Partu mladých lidí a šéfa, který se nechová jako generál.",
    ],
  },
];

const LD = [
  {
    "@type": "JobPosting",
    "@id": `${WEB}/prace/#opravar`,
    title: "Opravář palet",
    description:
      "<p>Hledáme opraváře palet do party v Lomničce u Tišnova.</p><ul>" +
      BLOKY.flatMap((b) => b.body).map((x) => `<li>${x}</li>`).join("") +
      "</ul><p>Ozvěte se na +420 730 154 501 nebo lukas.vit@paletyvit.cz, případně se rovnou zastavte.</p>",
    datePosted: "2026-12-10",
    employmentType: ["FULL_TIME", "PART_TIME"],
    hiringOrganization: { ...FIRMA, "@type": "Organization", name: "Palety Vít s.r.o.", sameAs: WEB },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", streetAddress: "Lomnička 187", addressLocality: "Tišnov", postalCode: "666 01", addressCountry: "CZ" },
    },
    baseSalary: { "@type": "MonetaryAmount", currency: "CZK", value: { "@type": "QuantitativeValue", minValue: MZDA, unitText: "MONTH" } },
    directApply: false,
  },
  drobecky("/prace/", [["Kdo jsme", "/kdo-jsme/"], ["Práce"]]),
];

export default function Prace() {
  return (
    <>
      <JsonLd data={LD} />
      <PageHero
        eyebrow="Práce v Lomničce u Tišnova"
        title="Hledáme opraváře"
        mark="palet"
        text="Opravujeme a třídíme dřevěné palety. Hledáme dalšího člověka do party, hlavně na opravy a třídění. Když máte dvě zdravé ruce a baví vás, že je za vámi vidět kus práce, ozvěte se."
        cta={{ label: "Zavolat Lukášovi", href: "tel:+420730154501" }}
        img={B + "/foto/lv-86.webp"}
        alt="Poškozená EUR paleta čeká na opravu"
        variant="photo"
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="nabidka">
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {BLOKY.map((b) => (
            <div key={b.t} className="beat border-t border-ink pt-6">
              <h2 className="text-[24px] font-semibold leading-tight tracking-[-0.01em]">{b.t}</h2>
              <ul className="mt-5 grid gap-3 text-[17px] leading-relaxed text-grey">
                {b.body.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand" data-anchor="dalsi-lide">
        <div className={`${WRAP} beat py-16 md:py-20`}>
          <h2 className={H2}>Nejste opravář? Ozvěte se taky</h2>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-grey">
            Lidi do party hledáme průběžně. Když chcete pracovat s paletami, ve skladu nebo u nakládky, zavolejte nebo se zastavte a domluvíme se.
          </p>
        </div>
      </section>

      <section className="bg-ink text-white" data-anchor="vyzva">
        <div className={`${WRAP} beat grid gap-10 py-20 md:grid-cols-[1.2fr_1fr] md:items-end`}>
          <div>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-[-0.02em]">Nejlíp je rovnou přijet</h2>
            <p className="mt-4 max-w-xl text-[18px] leading-relaxed text-grey-light">
              Zastavte se u nás, podáme si ruce a hned uvidíme, jestli si sedneme. Jsme v Lomničce 187 u Tišnova, pondělí až pátek 7:00–15:30. Jezdí sem autobus a parkovat se dá přímo u areálu.
            </p>
          </div>
          <div className="grid gap-3 text-[18px]">
            <a href="tel:+420730154501" className="tabular rounded-[3px] bg-pink px-6 py-4 text-center font-semibold text-ink transition-colors hover:bg-pink-dark">Zavolat +420 730 154 501</a>
            <a href="mailto:lukas.vit@paletyvit.cz?subject=Pr%C3%A1ce%20oprav%C3%A1%C5%99%20palet" className="rounded-[3px] border border-white/70 px-6 py-4 text-center font-semibold transition-colors hover:bg-white hover:text-ink">Napsat na lukas.vit@paletyvit.cz</a>
          </div>
        </div>
      </section>
    </>
  );
}
