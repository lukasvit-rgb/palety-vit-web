import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, WRAP } from "@/components/blocks";
import { AKTUALITY, aktualityVerejne } from "@/content/aktuality";
import { datumCZ } from "@/content/blog";
import { B, velka } from "@/lib/base";
import { skryt } from "@/lib/indexace";

export const metadata: Metadata = stranka("uvod", "/aktuality/", {
  title: "Aktuality z provozu",
  description: "Krátké zprávy z areálu Palety Vít v Lomničce u Tišnova: co je nového ve skladu, ve výkupu a v dílně.",
  /* Dokud nejsou zveřejněné aktuality, do vyhledávání nepatří (prázdná stránka). */
  ...(AKTUALITY.some((x) => !x.koncept) ? {} : { robots: skryt }),
});

export default function Aktuality() {
  const a = aktualityVerejne();
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <p className="text-[16px] text-grey-light">Aktuality</p>
          <h1 data-motion="words" className="mt-5 max-w-[46rem] text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            Co je u nás <span className="mark">nového</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">Krátké zprávy ze skladu, z výkupu a z dílny v Lomničce.</p>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="aktuality">
        {a.length === 0 ? (
          <div className="beat border-t border-ink pt-8">
            <h2 className="text-[22px] font-semibold">První aktuality připravujeme</h2>
            <p className="mt-2 max-w-xl text-[18px] text-grey">Mezitím se klidně zeptejte přímo nás. Odpovíme nejpozději další pracovní den.</p>
          </div>
        ) : (
          <div className="border-t border-ink">
            {a.map((x) => (
              <article key={x.id} id={x.id} className="beat grid gap-x-10 gap-y-4 border-b border-black/10 py-10 md:grid-cols-[200px_1fr_320px]">
                <p className="font-mono text-[13px] text-grey">{datumCZ(x.datum)}</p>
                <div>
                  <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.01em]">{x.nadpis}</h2>
                  <p className="mt-3 max-w-xl text-[18px] leading-relaxed text-grey">{x.text}</p>
                  {x.odkaz && (
                    <Link href={x.odkaz.href} className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
                      {x.odkaz.t} <ArrowRight size={16} strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
                {x.foto && (
                  <div className="aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                    <img {...velka(`${B}/foto/${x.foto}`, "(min-width: 768px) 40vw, 100vw")} alt={x.alt ?? ""} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
        <p className="mt-10 text-[18px] text-grey">
          Delší texty o paletách píšeme na <Link href="/blog/" className="font-medium text-ink underline underline-offset-4">blogu</Link>.
        </p>
      </section>

      <CtaBand title="Potřebujete palety?" text="Napište počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
