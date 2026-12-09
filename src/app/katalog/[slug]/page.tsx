import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import { Pallet3D } from "@/components/pallet-3d";
import { ProduktObraz } from "@/components/produkt-obraz";
import { ProduktKarta } from "@/components/produkt-karta";
import { Galerie } from "@/components/galerie";
import { Predmet3D } from "@/components/predmet-3d";
import { PRODUKTY, KATEGORIE, DOSTUPNOST, produkt, podprodukty, fotky, type Produkt } from "@/content/katalog";
import { TYPY } from "@/content/typy";
import { B, fotoTrida } from "@/lib/base";
import { stranka, WEB } from "@/lib/sdileni";
import { JsonLd, drobecky, absolutni } from "@/lib/jsonld";

/* Dvě podoby stránky (rozhodnutí Lukáše 8. 12. 2026):
   – stránka typu (EUR palety, jednorázové, 1200 × 1000) je lehký rozcestník na tři karty produktů,
   – karta produktu má živý 3D model, skutečné fotky, popis, parametry a poptávku. */

export function generateStaticParams() {
  return PRODUKTY.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = produkt((await params).slug);
  if (!p) return {};
  const m = stranka(`k-${p.slug}`, `/katalog/${p.slug}/`, { title: p.titulek ?? p.nazev, description: p.popisGoogle ?? `${p.nazev}. ${p.kratce}. ${p.popis[0]} Nabídka nejpozději další pracovní den.` });
  return p.hlavni ? { ...m, alternates: { canonical: `${WEB}${p.hlavni}` } } : m;
}

/* co u nás platí u každé dodávky (Product DNA: garance a termíny) */
const PLATI = [
  "Nabídku pošleme nejpozději další pracovní den.",
  "Termín dodání, který vám napíšeme, platí.",
  "Když přijde, co nesedí s domluvou, vyměníme nebo neúčtujeme.",
  "Vlastní dopravu po domluvě naložíme do 30 minut.",
];

const maleZacatek = (s: string) => (s.startsWith("EUR") ? s : s[0].toLowerCase() + s.slice(1));

function Drobecky({ cesta, tady }: { cesta: [string, string][]; tady: string }) {
  return (
    <nav className="text-[14px] text-grey-light" aria-label="Drobečková navigace">
      {cesta.map(([t, h]) => (
        <span key={h}>
          <Link href={h} className="underline-offset-4 hover:text-white hover:underline">{t}</Link>
          <span className="mx-2">/</span>
        </span>
      ))}
      <span>{tady}</span>
    </nav>
  );
}

function Parametry({ p }: { p: Produkt }) {
  return (
    <dl className="mt-8 border-t border-ink">
      {p.parametry.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[140px_1fr] gap-4 border-b border-black/10 py-4">
          <dt className="text-[16px] text-grey">{k}</dt>
          <dd className="font-mono text-[15px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Otazky({ faq }: { faq: [string, string][] }) {
  return (
    <section className={`${WRAP} py-20 md:py-28`} data-anchor="otazky">
      <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
      <div className="mt-8 border-t border-ink">
        {faq.map(([q, a]) => (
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
  );
}

/* ---------- stránka typu: lehký rozcestník ---------- */
/* EUR palety: rozměry, váha, nosnost a cena. Hledají se nejvíc ze všech dotazů o paletách (analýza klíčových slov
   9. 12. 2026). Údaje z technického listu EPAL; ceny bez čísel jako u výkupu (rozhodl Lukáš). */
const EUR_UDAJE: [string, string][] = [
  ["Rozměr", "1200 × 800 × 144 mm"],
  ["Váha", "přibližně 25 kg"],
  ["Nosnost", "1 500 kg při rovnoměrném zatížení"],
  ["Ve stohu", "spodní paleta unese až 4 000 kg nad sebou"],
  ["Skladba", "11 prken, 9 špalíků, 78 hřebíků"],
];
const EUR_CENA: [string, string][] = [
  ["Třída", "nová, světlá (A), nebo tmavá (B)"],
  ["Počet kusů", ""],
  ["Doprava", "odběr u nás, nebo dovoz k vám"],
  ["Naložení", "na sobě, nebo v zámku"],
];

function EurRozmeryACena() {
  return (
    <section className="border-t border-black/10" data-anchor="rozmery-cena">
      <div className={`${WRAP} grid gap-14 py-20 md:grid-cols-2 md:gap-12 md:py-28`}>
        <div className="beat">
          <h2 className={H2}>Rozměry, váha a nosnost EUR palety</h2>
          <dl className="mt-6 border-t border-ink">
            {EUR_UDAJE.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[120px_1fr] gap-4 border-b border-black/10 py-4 text-[18px]">
                <dt className="text-grey">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] text-grey">Podle technického listu EPAL.</p>
        </div>
        <div className="beat">
          <h2 className={H2}>Kolik stojí EUR paleta</h2>
          <p className="mt-6 text-[18px] leading-relaxed text-grey">Veřejný ceník nemáme. Cena EUR palety záleží na tom, co a kolik potřebujete a kam palety vezeme:</p>
          <ul className="mt-6 border-t border-ink">
            {EUR_CENA.map(([t, s]) => (
              <li key={t} className="flex items-baseline justify-between gap-4 border-b border-black/10 py-4 text-[18px]">
                <span>{t}</span>
                {s && <span className="text-right text-[15px] text-grey">{s}</span>}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[18px] leading-relaxed text-grey">Napište počet a místo dodání. Nabídku s cenou za kus bez DPH a termínem máte nejpozději další pracovní den.</p>
          <a href="#poptavka" className="mt-8 inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Chci nabídku na EUR palety</a>
        </div>
      </div>
    </section>
  );
}

function TypStranka({ p }: { p: Produkt }) {
  const kat = KATEGORIE.find((k) => k.id === p.kat)!;
  const karty = podprodukty(p);
  const dalsiTypy = TYPY.filter((t) => t.id !== p.kat);
  const u = `/katalog/${p.slug}/`;
  const ld = [
    {
      "@type": "CollectionPage",
      "@id": `${WEB}${u}#stranka`,
      url: `${WEB}${u}`,
      name: p.titulek ?? p.nazev,
      inLanguage: "cs",
      isPartOf: { "@id": `${WEB}/#web` },
      breadcrumb: { "@id": `${WEB}${u}#drobecky` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: karty.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: `${WEB}/katalog/${x.slug}/`, name: x.nazev })),
      },
    },
    drobecky(u, [["Prodej palet", "/prodej-palet/"], [kat.nazev]]),
  ];
  return (
    <>
      <JsonLd data={ld} />
      {/* úvod stejný jako u Atypických palet a karet produktů: text vlevo, otočný 3D model vpravo (Lukáš 8. 12. 2026) */}
      <section className="bg-ink text-white" data-anchor="uvod-typ">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-14 pt-10 md:grid-cols-[1fr_1fr] md:px-12 md:pb-20 md:pt-14">
          <div className="beat">
            <Drobecky cesta={[["Prodej palet", "/prodej-palet/"]]} tady={kat.nazev} />
            <h1 data-motion="words" className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.022em]">{p.nazev}</h1>
            <p className="mt-5 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">{p.kratce}. {DOSTUPNOST[p.dostupnost ?? "sklad"]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#varianty" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">{p.podNadpis ?? "Vybrat"}</a>
              <a href="#poptavka" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold transition-colors hover:bg-white hover:text-ink">Poptat palety</a>
            </div>
          </div>
          {p.model && (
            <figure className="m-0">
              <Predmet3D predmet={p.model} label={`${p.nazev}, 3D model`} />
              <figcaption className="mt-2 text-center font-mono text-[13px] text-grey-light">{p.nazev} · rozměry v mm</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="bg-sand" data-anchor="varianty" id="varianty">
        <div className={`${WRAP} py-14 md:py-20`}>
          <div className="beat max-w-2xl">
            <h2 className={H2}>{p.podNadpis ?? "Na výběr máte"}</h2>
            {p.podText && <p className="mt-3 text-[18px] leading-relaxed text-grey">{p.podText}</p>}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {karty.map((x) => <ProduktKarta key={x.slug} p={x} />)}
          </div>
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-24`} data-anchor="spolecne">
        <div className="beat">
          <h2 className={H2}>Co mají společné</h2>
          <Parametry p={p} />
        </div>
        <div className="space-y-5 text-[18px] leading-relaxed text-grey md:pt-16">
          {p.popis.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      {p.slug === "eur-paleta" && <EurRozmeryACena />}

      {p.kat === "eur" && <Pallet3D title="Z čeho je EUR paleta" />}

      {p.faq && <div className="border-t border-black/10"><Otazky faq={p.faq} /></div>}

      <section className="border-t border-black/10" data-anchor="dalsi-typy">
        <div className={`${WRAP} py-16 md:py-20`}>
          <h2 className={`beat ${H2}`}>Další typy palet</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {dalsiTypy.map((t) => (
              <Link key={t.id} href={t.href} className="group overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40">
                <div className="aspect-[16/9] overflow-hidden bg-sand">
                  <img src={`${B}/foto/3d/${t.m}.webp`} alt={`${t.t}: 3D model`} className="h-full w-full object-cover" loading="lazy" />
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

      <PoptavkaSekce co="palety" paleta={p.nazev} title="Kolik jich potřebujete?" text="Vyberte počet a napište jméno a e-mail. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}

/* ---------- karta produktu ---------- */
function KartaStranka({ p }: { p: Produkt }) {
  const kat = KATEGORIE.find((k) => k.id === p.kat)!;
  const typ = p.typ ? produkt(p.typ) : undefined;
  const co = p.kat === "rozmery" ? "atypy" : p.kat === "prislusenstvi" ? "ohradky" : "palety";
  /* cesta zpět: karta pod svůj typ, atypy pod svou stránku, nástavce pod Ohrádky */
  const cesta: [string, string][] =
    p.kat === "prislusenstvi" ? [["Ohrádky", "/paletove-ohradky/"]]
    : p.kat === "rozmery" ? [["Prodej palet", "/prodej-palet/"], ["Atypické palety", "/atypicke-palety/"]]
    : typ ? [["Prodej palet", "/prodej-palet/"], [kat.nazev, `/katalog/${typ.slug}/`]]
    : [["Prodej palet", "/prodej-palet/"]];
  const sourozenci = (typ ? podprodukty(typ) : PRODUKTY.filter((x) => x.kat === p.kat && !x.pod)).filter((x) => x.slug !== p.slug).slice(0, 3);
  const zpet = typ ? `/katalog/${typ.slug}/` : p.kat === "rozmery" ? "/atypicke-palety/" : p.kat === "prislusenstvi" ? "/paletove-ohradky/" : "/prodej-palet/";
  const f = fotky(p);
  const u = `/katalog/${p.slug}/`;
  /* Produkt bez ceny (ceny na webu nejsou). Neověřené fotky a stav u stránek s více variantami vynechat. */
  const stav = p.varianty || p.slug === "paletove-viko" ? {} : { itemCondition: `https://schema.org/${p.slug.endsWith("-nova") ? "NewCondition" : "UsedCondition"}` };
  const ld = [
    {
      "@type": "WebPage",
      "@id": `${WEB}${u}#stranka`,
      url: `${WEB}${u}`,
      name: p.titulek ?? p.nazev,
      inLanguage: "cs",
      isPartOf: { "@id": `${WEB}/#web` },
      breadcrumb: { "@id": `${WEB}${u}#drobecky` },
      mainEntity: { "@id": `${WEB}${u}#produkt` },
    },
    {
      "@type": "Product",
      "@id": `${WEB}${u}#produkt`,
      name: p.nazev,
      description: p.popis.slice(0, 2).join(" "),
      url: `${WEB}${u}`,
      ...(p.overit || !f.length ? {} : { image: f.map((x) => absolutni(x.src)) }),
      sku: p.slug,
      category: kat.nazev,
      ...stav,
      additionalProperty: p.parametry.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
    },
    drobecky(u, [...cesta, [p.k ?? p.nazev]]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="bg-ink text-white" data-anchor="uvod-produkt">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-14 pt-10 md:grid-cols-[1fr_1fr] md:px-12 md:pb-20 md:pt-14">
          <div className="beat">
            <Drobecky cesta={cesta} tady={p.k ?? p.nazev} />
            {p.stav && <p className="mt-6 font-mono text-[14px] text-grey-light">{p.stav}</p>}
            <h1 data-motion="words" className={`${p.stav ? "mt-2" : "mt-5"} text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.022em]`}>
              {p.nazev}
            </h1>
            <p className="mt-5 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">{p.kratce}. {DOSTUPNOST[p.dostupnost ?? "sklad"]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#poptavka" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">{p.kind === "paleta" ? "Poptat tuto paletu" : "Poptat"}</a>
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

      <section className={`${WRAP} grid gap-12 py-20 md:py-24 ${f.length ? "md:grid-cols-[1fr_1fr]" : ""}`} data-anchor="popis">
        <div className="beat">
          <h2 className={H2}>Co potřebujete vědět</h2>
          <div className="mt-6 max-w-2xl space-y-5 text-[18px] leading-relaxed text-grey">
            {p.popis.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
        {f.length > 0 && <Galerie fotky={f} />}
      </section>

      {p.varianty && (
        <section className="bg-sand" data-anchor="varianty" id="varianty">
          <div className={`${WRAP} py-20 md:py-24`}>
            <div className="beat max-w-2xl">
              <h2 className={H2}>{p.variantyNadpis ?? "Na výběr máte"}</h2>
              {p.variantyText && <p className="mt-3 text-[18px] leading-relaxed text-grey">{p.variantyText}</p>}
            </div>
            <div className="mt-10 border-t border-ink">
              {p.varianty.map((v) => (
                <div key={v.t} className={`grid items-center gap-x-10 gap-y-4 border-b border-black/10 py-6 ${v.foto ? "md:grid-cols-[220px_1fr_auto]" : "md:grid-cols-[1fr_auto]"}`}>
                  {v.foto && (
                    <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-black/10 bg-white">
                      <img src={v.foto.src} alt={v.foto.alt} className={`${fotoTrida(v.foto.src)} ${v.foto.src.includes("/foto/produkty/") ? "scale-[1.5]" : ""}`} loading="lazy" />
                    </div>
                  )}
                  <div>
                    {v.stav && <p className="font-mono text-[13px] text-grey">{v.stav}</p>}
                    <h3 className={`${v.stav ? "mt-1" : ""} text-[24px] font-semibold tracking-[-0.01em]`}>{v.t}</h3>
                    <p className="mt-2 max-w-lg text-[18px] leading-relaxed text-grey">{v.d}</p>
                  </div>
                  <p>
                    <a href="#poptavka" data-paleta={`${p.nazev}, ${v.t}`} className="inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
                      Poptat tuto variantu <ArrowRight size={16} strokeWidth={1.5} />
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={p.varianty ? "" : "bg-sand"} data-anchor="parametry">
        <div className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1.2fr_1fr] md:py-24`}>
          <div className="beat">
            <h2 className={H2}>Parametry</h2>
            <Parametry p={p} />
          </div>
          <div className="md:pt-16">
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">Co u nás platí</h3>
            <ul className="mt-4 border-t border-black/10 text-[17px] leading-relaxed">
              {PLATI.map((t) => <li key={t} className="border-b border-black/10 py-3">{t}</li>)}
            </ul>
            <a href="#poptavka" className="mt-6 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
              Napsat si o nabídku <ArrowRight size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {p.kat === "eur" && <Pallet3D title="Z čeho je EUR paleta" />}

      {p.faq && <Otazky faq={p.faq} />}

      {sourozenci.length > 0 && (
        <section className="border-t border-black/10 bg-sand" data-anchor="souvisejici">
          <div className={`${WRAP} py-16 md:py-20`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={`beat ${H2}`}>Další {maleZacatek(kat.nazev)}</h2>
              <Link href={zpet} className="inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
                Zpět na výběr <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {sourozenci.map((x) => <ProduktKarta key={x.slug} p={x} />)}
            </div>
          </div>
        </section>
      )}

      <PoptavkaSekce co={co} paleta={p.nazev} title="Kolik jich potřebujete?" text="Vyberte počet a napište jméno a e-mail. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}

export default async function ProduktStranka({ params }: { params: Promise<{ slug: string }> }) {
  const p = produkt((await params).slug);
  if (!p) notFound();
  return p.pod ? <TypStranka p={p} /> : <KartaStranka p={p} />;
}
