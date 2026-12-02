import type { Metadata } from "next";
import { PageHero, CtaBand, H2, WRAP } from "@/components/blocks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { B } from "@/lib/base";
import { KATEGORIE, PRODUKTY } from "@/content/katalog";
import { ProduktObraz } from "@/components/produkt-obraz";

export const metadata: Metadata = {
  title: "Katalog palet: EUR palety, 1200 × 1000, nástavce",
  description: "Použité EUR palety ve třídách Top, A a B, jednorázové palety 1200 × 800, palety 1200 × 1000, čtvercové palety, půlpalety, nástavce a víka. Nabídka nejpozději další pracovní den.",
};

const KAMION = [
  ["Na sobě", "561", "17 ks ve sloupci, 33 míst"],
  ["Na sobě", "594", "18 ks ve sloupci, 33 míst"],
  ["V zámku", "700", "25 ks ve sloupci, 28 míst"],
  ["V zámku", "756", "27 ks ve sloupci, 28 míst"],
];

export default function Prodej() {
  return (
    <>
      <PageHero
        eyebrow="Prodej palet"
        title="Katalog palet,"
        mark="většinou skladem"
        text="EUR palety a další rozměry pro výrobu, sklady a expedici. Vyberte druh, řekněte nám počet a místo, nabídku pošleme nejpozději další pracovní den."
        cta={{ label: "Projít katalog", href: "#katalog" }}
        img={B + "/foto/lv-87.jpg"}
        alt="Stoh použitých EUR palet v areálu Palety Vít"
        variant="photo"
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="katalog" id="katalog">
        {KATEGORIE.map((k, ki) => {
          const items = PRODUKTY.filter((p) => p.kat === k.id);
          const solo = items.length === 1;
          return (
            <div key={k.id} className={ki ? "mt-20" : ""}>
              <div className="beat flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-4">
                <h2 className={H2}>{k.nazev}</h2>
                <p className="text-[16px] text-grey">{k.text}</p>
              </div>
              <div className={`mt-8 grid gap-6 ${solo ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {items.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/prodej-palet/${p.slug}/`}
                    className={`group overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40 ${solo ? "grid md:grid-cols-[1.4fr_1fr]" : "flex flex-col"}`}
                  >
                    <ProduktObraz p={p} className={solo ? "aspect-[16/9] md:aspect-auto md:min-h-[340px]" : "aspect-[4/3]"} />
                    <div className={`flex flex-1 flex-col ${solo ? "p-6 md:p-10 md:justify-center" : "p-5"}`}>
                      <h3 className={`${solo ? "text-[28px]" : "text-[20px]"} font-semibold`}>{p.nazev}</h3>
                      <p className="mt-1 text-[16px] text-grey">{p.kratce}</p>
                      <span className={`${solo ? "mt-6" : "mt-auto"} inline-flex items-center gap-1.5 pt-4 text-[16px] font-medium underline-offset-4 group-hover:underline`}>
                        Parametry a poptávka <ArrowRight size={16} strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="kamion">
        <div className="beat grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className={H2}>Kolik palet se vejde do kamionu</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-grey">V zámku se jich vejde víc, takže doprava na kus vyjde levněji. Na sobě je ale chce většina firem, protože jdou rovnou do automatického zakladače.</p>
            <p className="mt-6 text-[18px] font-semibold">Používáte automatický zakladač? Pak vám palety naložíme na sobě.</p>
          </div>
          <div className="border-t border-ink">
            {KAMION.map(([z, n, d]) => (
              <div key={n} className="grid grid-cols-[1fr_auto] items-baseline border-b border-black/10 py-4">
                <div>
                  <div className="text-[18px] font-semibold">{z}</div>
                  <div className="font-mono text-[13px] text-grey">{d}</div>
                </div>
                <div className="tabular text-[34px] font-semibold">{n}<span className="ml-1 text-[16px] font-normal text-grey">ks</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2" data-anchor="doprava">
        <div className="relative min-h-[300px]"><img src={B + "/foto/lv-38.jpg"} alt="Palety naložené v kamionu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Dovezeme je, nebo si pro ně přijeďte</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Vozíme po celé ČR, ideálně plný kamion. Menší množství domluvíme podle vzdálenosti. Dodání obvykle do několika dní.</p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Můžete si pro palety přijet do Lomničky. Po domluvě vás naložíme do 30 minut. Pondělí až pátek 7:00–15:00.</p>
        </div>
      </section>

      <CtaBand title="Napište, co potřebujete" text="Druh palet, počet, kam je vezeme a jestli na sobě, nebo v zámku." label="Poslat poptávku" />
    </>
  );
}
