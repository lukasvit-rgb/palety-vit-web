import type { Metadata } from "next";
import { CtaBand, H2, WRAP } from "@/components/blocks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KATEGORIE, PRODUKTY } from "@/content/katalog";
import { ProduktObraz } from "@/components/produkt-obraz";

export const metadata: Metadata = {
  title: "Katalog palet: EUR palety, 1200 × 1000, nástavce",
  description: "Použité EUR palety ve třídách Top, A a B, jednorázové palety 1200 × 800, palety 1200 × 1000, čtvercové palety, půlpalety, nástavce a víka. Nabídka nejpozději další pracovní den.",
};

export default function Katalog() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-12 pt-14 md:px-12 md:pb-16 md:pt-20">
          <p className="text-[16px] text-grey-light">Katalog</p>
          <h1 data-motion="words" className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            Katalog <span className="mark">palet</span>
          </h1>
          <p className="mt-6 max-w-[36rem] text-[18px] leading-[1.6] text-[#d8d1c6]">Vyberte druh, řekněte nám počet a místo. Nabídku pošleme nejpozději další pracovní den.</p>
          <nav className="mt-10 flex flex-wrap gap-2" aria-label="Kategorie katalogu">
            {KATEGORIE.map((k) => (
              <a key={k.id} href={`#${k.id}`} className="rounded-[3px] border border-white/30 px-4 py-2.5 text-[16px] transition-colors hover:border-white hover:bg-white hover:text-ink">{k.nazev}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="katalog" id="katalog">
        {KATEGORIE.map((k, ki) => {
          const items = PRODUKTY.filter((p) => p.kat === k.id);
          const solo = items.length === 1;
          return (
            <div key={k.id} id={k.id} className={`scroll-mt-28 ${ki ? "mt-20" : ""}`}>
              <div className="beat flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-4">
                <h2 className={H2}>{k.nazev}</h2>
                <p className="text-[16px] text-grey">{k.text}</p>
              </div>
              <div className={`mt-8 grid gap-6 ${solo ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {items.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/katalog/${p.slug}/`}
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

      <CtaBand title="Napište, co potřebujete" text="Druh palet, počet, kam je vezeme a jestli na sobě, nebo v zámku." label="Poslat poptávku" />
    </>
  );
}
