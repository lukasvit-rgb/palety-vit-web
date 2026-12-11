import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { B, velka, obraz3d } from "@/lib/base";
import { TYPY } from "@/content/typy";

export const metadata: Metadata = stranka("prodej-palet", "/prodej-palet/", {
  title: "Prodej použitých palet a europalet, celá ČR",
  description: "Použité EUR palety třídy A a B, jednorázové, 1200 × 1000 i atypy. Kamionem po celé ČR: Morava, Čechy i Praha. Nabídka nejpozději další pracovní den.",
});

/* Rozcestník: čtyři typy palet, u každého tři podprodukty s vlastní kartou (rozhodnutí Lukáše 8. 12. 2026).
   Třída Top se veřejně neukazuje. Opravené palety nejsou samostatný produkt, patří do tříd A a B. */

// naložení kamionu podle typu palety (1200 × 1000: 22 sloupců po 27 ks v zámku, Lukáš 9. 12. 2026)
const KAMION: [string, [string, string, string][]][] = [
  ["EUR palety 1200 × 800", [
    ["Na sobě", "561", "17 ks ve sloupci, 33 míst"],
    ["Na sobě", "594", "18 ks ve sloupci, 33 míst"],
    ["V zámku", "700", "25 ks ve sloupci, 28 míst"],
    ["V zámku", "756", "27 ks ve sloupci, 28 míst"],
  ]],
  ["Palety 1200 × 1000", [
    ["V zámku", "594", "27 ks ve sloupci, 22 míst"],
  ]],
];

export default function Prodej() {
  return (
    <>
      <PageHero
        eyebrow="Prodej palet"
        title="Použité palety"
        mark="skladem"
        text="Transportní palety pro výrobu, sklady a expedici: EUR palety, jednorázové, 1200 × 1000 i atypické rozměry. Vyberte typ a řekněte nám, kolik jich potřebujete a kam. Nabídku pošleme nejpozději další pracovní den."
        cta={{ label: "Vybrat typ palety", href: "#typy" }}
        img={B + "/foto/lv-56.webp"}
        alt="Vysokozdvižný vozík mezi stohy použitých EUR palet ve skladu Palety Vít"
        variant="photo"
      />

      <section className="bg-sand" data-anchor="typy" id="typy">
        <div className={`${WRAP} py-20 md:py-28`}>
          <div className="beat max-w-2xl">
            <h2 className={H2}>Vyberte typ palety</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Každý typ máme ve třech druzích. Klikněte rovnou na ten, který potřebujete. Najdete u něj fotky, parametry a poptávku.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {TYPY.map((x) => (
              <article key={x.id} className="flex flex-col rounded-[8px] border border-black/10 bg-white p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[13px] text-grey">{x.rozmer}</p>
                  <p className="shrink-0 font-mono text-[13px] text-grey">{x.dostupnost}</p>
                </div>
                <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.01em]">
                  <Link href={x.href} className="underline-offset-4 hover:underline">{x.t}</Link>
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-grey md:min-h-[56px]">{x.d}</p>
                <ul className="mt-6 grid grid-cols-3 gap-3 md:gap-4">
                  {x.pod.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="group block rounded-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                        <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-black/10 bg-sand transition-colors group-hover:border-black/50">
                          <img {...obraz3d(s.m, "(min-width: 768px) 15vw, 48vw")} alt={`${x.t}, ${s.t}: 3D model`} className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100" loading="lazy" />
                        </div>
                        <span className="mt-2.5 block text-[15px] font-semibold leading-snug underline-offset-4 group-hover:underline md:text-[16px]">{s.t}</span>
                        <span className="mt-0.5 block font-mono text-[12px] leading-snug text-grey">{s.s}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={x.href} className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-[16px] font-medium underline-offset-4 hover:underline">
                  {x.vse} <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
          <Link href="/zakazkova-vyroba/" className="group mt-6 flex items-center justify-between gap-6 rounded-[8px] border border-black/10 bg-white p-6 transition-colors hover:border-black/40 md:px-8">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] underline-offset-4 group-hover:underline">Zakázková výroba</h3>
              <p className="mt-1 text-[17px] leading-relaxed text-grey">Nové palety podle vašeho rozměru, nosnosti a konstrukce.</p>
            </div>
            <ArrowRight size={24} strokeWidth={1.5} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>

      <section className={`${WRAP} grid gap-10 py-20 md:grid-cols-[1.3fr_1fr] md:py-24`} data-anchor="dalsi">
        <div className="beat">
          <h2 className={H2}>K paletám dodáme i ohrádky</h2>
          <p className="mt-4 max-w-xl text-[18px] leading-relaxed text-grey">Skládací dřevěné ohrádky 1200 × 800 na europaletu a víka. Použité světlé i tmavé máme skladem, nové dovezeme na objednávku. Přivezeme je samostatně, nebo jedním kamionem s paletami.</p>
          <Link href="/paletove-ohradky/" className="mt-6 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">Paletové ohrádky <ArrowRight size={16} strokeWidth={1.5} /></Link>
        </div>
        <div className="flex flex-col justify-between rounded-[8px] bg-ink p-8 text-white">
          <div>
            <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.01em]">Nevíte, který typ nebo kvalitu vybrat?</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-grey-soft">Napište nám, co na paletách vozíte a kam. Poradíme a nabídku pošleme nejpozději další pracovní den.</p>
          </div>
          <a href="#poptavka" className="mt-8 inline-block self-start rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat palety</a>
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="kamion" id="kamion">
        <div className={`${WRAP} py-20 md:py-28`}>
        <div className="beat grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className={H2}>Kolik palet se vejde do kamionu</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-grey">V zámku se jich vejde víc, takže doprava na kus vyjde levněji. Na sobě je ale chce většina firem, protože jdou rovnou do automatického zakladače.</p>
            <p className="mt-6 text-[18px] font-semibold">Používáte automatický zakladač? Pak vám palety naložíme na sobě.</p>
          </div>
          <div className="grid gap-10">
            {KAMION.map(([typ, radky]) => (
              <div key={typ}>
                <h3 className="pb-3 text-[16px] text-grey">{typ}</h3>
                <div className="border-t border-ink">
                  {radky.map(([z, n, d]) => (
                    <div key={n + z} className="grid grid-cols-[1fr_auto] items-baseline border-b border-black/10 py-4">
                      <div>
                        <div className="text-[18px] font-semibold">{z}</div>
                        <div className="font-mono text-[13px] text-grey">{d}</div>
                      </div>
                      <div className="tabular text-[34px] font-semibold">{n}<span className="ml-1 text-[16px] font-normal text-grey">ks</span></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2" data-anchor="doprava">
        <div className="relative min-h-[300px]"><img {...velka(B + "/foto/lv-38.webp", "(min-width: 768px) 50vw, 100vw")} alt="Palety naložené v kamionu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Palety dovezeme po celé republice</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Kamionem vozíme na Moravu, do Čech i do Prahy, ideálně plný kamion. V okolí Lomničky u Tišnova vozíme i menším autem. Termín dodání vám napíšeme v nabídce a ten platí.</p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Sklad máme v Lomničce u Tišnova, 30 km od Brna. Když si pro palety přijedete sami, po domluvě vás naložíme do 30 minut. Pondělí až pátek 7:00–15:30.</p>
        </div>
      </section>

      <PoptavkaSekce co="palety" title="Co potřebujete?" text="Vyberte druh a počet, napište jméno a e-mail. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
