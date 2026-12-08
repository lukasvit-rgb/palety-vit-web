import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { Pallet3D } from "@/components/pallet-3d";
import { ProduktObraz } from "@/components/produkt-obraz";
import { Predmet3D } from "@/components/predmet-3d";
import { PRODUKTY, KATEGORIE, DOSTUPNOST, produkt } from "@/content/katalog";
import { TYPY } from "@/content/typy";
import { B, fotoTrida } from "@/lib/base";

export function generateStaticParams() {
  return PRODUKTY.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = produkt((await params).slug);
  if (!p) return {};
  return { title: p.titulek ?? p.nazev, description: `${p.nazev}. ${p.kratce}. ${p.popis[0]} Nabídka nejpozději další pracovní den.` };
}

export default async function ProduktStranka({ params }: { params: Promise<{ slug: string }> }) {
  const p = produkt((await params).slug);
  if (!p) notFound();
  const kat = KATEGORIE.find((k) => k.id === p.kat)!;
  const souvisejici = PRODUKTY.filter((x) => x.kat === p.kat && x.slug !== p.slug).slice(0, 3);
  const co = p.kat === "rozmery" ? "atypy" : p.kat === "prislusenstvi" ? "ohradky" : "palety";
  /* cesta zpět: typy palet pod Prodej palet, atypy pod svou stránku, nástavce pod Ohrádky */
  const cesta: [string, string][] =
    p.kat === "prislusenstvi" ? [["Ohrádky", "/paletove-ohradky/"]]
    : p.kat === "rozmery" ? [["Prodej palet", "/prodej-palet/"], ["Atypické palety", "/atypicke-palety/"]]
    : [["Prodej palet", "/prodej-palet/"]];
  /* typ bez sourozenců (EUR, jednorázové, 1200 × 1000): nabídnout ostatní typy */
  const dalsiTypy = souvisejici.length === 0 ? TYPY.filter((t) => t.id !== p.kat) : [];

  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod-produkt">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-14 pt-10 md:grid-cols-[1fr_1fr] md:px-12 md:pb-20 md:pt-14">
          <div className="beat">
            <nav className="text-[14px] text-grey-light" aria-label="Drobečková navigace">
              {cesta.map(([t, h]) => (
                <span key={h}>
                  <Link href={h} className="underline-offset-4 hover:text-white hover:underline">{t}</Link>
                  <span className="mx-2">/</span>
                </span>
              ))}
              <span>{p.kat === "rozmery" || p.kat === "prislusenstvi" ? p.nazev : kat.nazev}</span>
            </nav>
            <h1 data-motion="words" className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
              {p.nazev}
            </h1>
            <p className="mt-5 max-w-[34rem] text-[18px] leading-[1.6] text-[#d8d1c6]">{p.kratce}. {DOSTUPNOST[p.dostupnost ?? "sklad"]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#poptavka" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat tuto paletu</a>
              <a href="tel:+420730154501" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold transition-colors hover:bg-white hover:text-ink">Zavolat</a>
            </div>
          </div>
          {p.model ? (
            <figure className="m-0">
              <Predmet3D predmet={p.model} label={`${p.nazev}, 3D model`} />
              <figcaption className="mt-2 text-center font-mono text-[13px] text-grey-light">{p.nazev} · rozměry v mm</figcaption>
            </figure>
          ) : (
            <ProduktObraz p={p} className="aspect-[4/3] rounded-[8px]" />
          )}
        </div>
      </section>

      {p.varianty && (
        <section className="bg-sand" data-anchor="varianty" id="varianty">
          <div className={`${WRAP} py-20 md:py-24`}>
            <div className="beat max-w-2xl">
              <h2 className={H2}>{p.variantyNadpis ?? "Na výběr máte"}</h2>
              {p.variantyText && <p className="mt-3 text-[18px] leading-relaxed text-grey">{p.variantyText}</p>}
            </div>
            <div className="mt-10 border-t border-ink">
              {p.varianty.map((v) => {
                const poptat = (
                  <a href="#poptavka" data-paleta={`${p.nazev}, ${v.t}`} className="inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
                    Poptat tuto variantu <ArrowRight size={16} strokeWidth={1.5} />
                  </a>
                );
                const text = (
                  <>
                    {v.stav && <p className="font-mono text-[13px] text-grey">{v.stav}</p>}
                    <h3 className={`${v.stav ? "mt-1" : ""} text-[24px] font-semibold tracking-[-0.01em]`}>{v.t}</h3>
                    <p className="mt-2 max-w-lg text-[18px] leading-relaxed text-grey">{v.d}</p>
                  </>
                );
                const fotka = v.foto && (
                  <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-black/10 bg-white">
                    <img src={v.foto.src} alt={v.foto.alt} className={`${fotoTrida(v.foto.src)} ${v.foto.src.includes("/foto/produkty/") ? "scale-[1.5]" : ""}`} loading="lazy" />
                  </div>
                );
                /* s 3D modelem: model v odstínu varianty | text a poptávka | skutečná fotka */
                if (v.m)
                  return (
                    <div key={v.t} className="grid grid-cols-2 items-center gap-x-6 gap-y-4 border-b border-black/10 py-6 md:grid-cols-[280px_1fr_220px] md:gap-x-10">
                      <img src={`${B}/foto/3d/${v.m}.jpg`} alt={`${v.t}: 3D model`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                      {fotka && (
                        <figure className="m-0 md:order-3">
                          {fotka}
                          <figcaption className="mt-1.5 font-mono text-[12px] text-grey">Skutečná fotka</figcaption>
                        </figure>
                      )}
                      <div className="col-span-2 md:order-2 md:col-span-1">
                        {text}
                        <p className="mt-4">{poptat}</p>
                      </div>
                    </div>
                  );
                return (
                  <div key={v.t} className={`grid items-center gap-x-10 gap-y-4 border-b border-black/10 py-6 ${fotka ? "md:grid-cols-[220px_1fr_auto]" : "md:grid-cols-[1fr_auto]"}`}>
                    {fotka}
                    <div>{text}</div>
                    <p>{poptat}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="parametry">
        <div className="beat">
          <h2 className={H2}>Parametry</h2>
          <dl className="mt-8 border-t border-ink">
            {p.parametry.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[140px_1fr] gap-4 border-b border-black/10 py-4">
                <dt className="text-[16px] text-grey">{k}</dt>
                <dd className="font-mono text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="space-y-5 text-[18px] leading-relaxed text-grey md:pt-16">
          {p.popis.map((t) => <p key={t}>{t}</p>)}
          {p.model && p.foto && (
            <figure className="m-0 overflow-hidden rounded-[8px] border border-black/10 bg-white">
              <div className="aspect-[4/3]">
                <img src={p.foto.src} alt={p.foto.alt} className={fotoTrida(p.foto.src)} loading="lazy" />
              </div>
              <figcaption className="border-t border-black/10 px-5 py-3 text-[15px] text-grey">Takhle vypadá ve skutečnosti</figcaption>
            </figure>
          )}
        </div>
      </section>

      {p.slug === "eur-paleta" && <Pallet3D title="Z čeho je EUR paleta" />}

      {p.faq && (
        <section className={`${WRAP} py-20 md:py-28`} data-anchor="otazky">
          <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
          <div className="mt-8 border-t border-ink">
            {p.faq.map(([q, a]) => (
              <details key={q} className="group border-b border-black/10 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[20px] font-semibold">
                  {q}
                  <span className="text-[24px] font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-[18px] leading-relaxed text-grey">{a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {souvisejici.length > 0 && (
        <section className="border-t border-black/10" data-anchor="souvisejici">
          <div className={`${WRAP} py-16 md:py-20`}>
            <h2 className={`beat ${H2}`}>Další z kategorie {kat.nazev}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {souvisejici.map((x) => (
                <Link key={x.slug} href={`/katalog/${x.slug}/`} className="group overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40">
                  <ProduktObraz p={x} className="aspect-[4/3]" />
                  <div className="p-5">
                    <h3 className="text-[18px] font-semibold">{x.nazev}</h3>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[16px] group-hover:underline">Detail <ArrowRight size={16} strokeWidth={1.5} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {dalsiTypy.length > 0 && (
        <section className="border-t border-black/10" data-anchor="dalsi-typy">
          <div className={`${WRAP} py-16 md:py-20`}>
            <h2 className={`beat ${H2}`}>Další typy palet</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {dalsiTypy.map((t) => (
                <Link key={t.id} href={t.href} className="group overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40">
                  <div className="aspect-[16/9] overflow-hidden bg-sand">
                    <img src={`${B}/foto/3d/${t.m}.jpg`} alt={`${t.t}: 3D model`} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-[18px] font-semibold">{t.t}</h3>
                    <p className="mt-1 text-[15px] text-grey">{t.dostupnost}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <PoptavkaSekce co={co} paleta={p.nazev} title="Kolik jich potřebujete?" text="Napište počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
