import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import Link from "next/link";
import { CtaBand, WRAP } from "@/components/blocks";
import { verejne, datumCZ } from "@/content/blog";
import { skryt } from "@/lib/indexace";

/* Dokud blog nemá zveřejněný článek, do vyhledávání nepatří (prázdná stránka). */
export const metadata: Metadata = stranka("uvod", "/blog/", {
  title: "Blog o paletách: rady pro firmy",
  description: "Rady k paletám pro firmy: rozměry a třídy EUR palet, výkup, opravy, ohrádky, doprava a export s ošetřením ISPM 15. Píšeme z provozu v Lomničce.",
  ...(verejne().length ? {} : { robots: skryt }),
});

export default function Blog() {
  const clanky = verejne();
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <p className="text-[16px] text-grey-light">Blog</p>
          <h1 data-motion="words" className="mt-5 max-w-[46rem] text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            O paletách <span className="mark">bez vaty</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">Co se hodí vědět, když palety kupujete, prodáváte nebo posíláte za hranice.</p>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="clanky">
        {clanky.length === 0 ? (
          <div className="beat border-t border-ink pt-8">
            <h2 className="text-[22px] font-semibold">První články připravujeme</h2>
            <p className="mt-2 max-w-xl text-[18px] text-grey">Mezitím se klidně zeptejte přímo nás. Odpovíme nejpozději další pracovní den.</p>
          </div>
        ) : (
          <div className="border-t border-ink">
            {clanky.map((c) => (
              <Link key={c.slug} href={`/blog/${c.slug}/`} className="beat group grid gap-2 border-b border-black/10 py-8 md:grid-cols-[200px_1fr]">
                <div className="font-mono text-[13px] text-grey">{datumCZ(c.datum)}{c.aktualizovano && c.aktualizovano !== c.datum ? <><br />aktualizováno {datumCZ(c.aktualizovano)}</> : null}<br />{c.tema}</div>
                <div>
                  <h2 className="text-[26px] font-semibold leading-tight group-hover:underline">{c.nazev}</h2>
                  <p className="mt-2 max-w-2xl text-[18px] text-grey">{c.perex}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        <p className="mt-10 text-[18px] text-grey">
          Krátké zprávy z provozu najdete v <Link href="/aktuality/" className="font-medium text-ink underline underline-offset-4">aktualitách</Link>.
        </p>
      </section>

      <CtaBand title="Potřebujete palety?" text="Napište počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
