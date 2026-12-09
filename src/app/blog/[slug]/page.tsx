import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/blocks";
import { Predmet3D } from "@/components/predmet-3d";
import { AUTOR, CLANKY, clanek, datumCZ, type Blok } from "@/content/blog";
import { stranka, WEB } from "@/lib/sdileni";
import { velka } from "@/lib/base";
import { FIRMA, JsonLd, absolutni, drobecky } from "@/lib/jsonld";

export function generateStaticParams() {
  return CLANKY.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = clanek((await params).slug);
  if (!c) return {};
  const m = stranka("uvod", `/blog/${c.slug}/`, { title: c.titulek ?? c.nazev, description: c.perex, ...(c.koncept ? { robots: { index: false, follow: false } } : {}) });
  return { ...m, authors: [{ name: AUTOR }] };
}

function Tabulka({ b }: { b: Extract<Blok, { tab: string[][] }> }) {
  const [hlava, ...radky] = b.tab;
  return (
    <figure className="mt-6">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[16px]">
          <thead>
            <tr className="border-b border-ink">{hlava.map((h, i) => <th key={i} className="py-3 pr-4 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {radky.map((r, i) => (
              <tr key={i} className="border-b border-black/10 align-top">
                {r.map((x, j) => <td key={j} className={`py-3 pr-4 ${j === 0 ? "font-medium" : "text-grey"}`}>{x}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.pozn && <figcaption className="mt-3 text-[14px] text-grey">{b.pozn}</figcaption>}
    </figure>
  );
}

export default async function Clanek({ params }: { params: Promise<{ slug: string }> }) {
  const c = clanek((await params).slug);
  if (!c) notFound();
  const o = c.obrazek;
  const cesta = `/blog/${c.slug}/`;
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "BlogPosting",
            "@id": `${WEB}${cesta}#clanek`,
            headline: c.nazev,
            description: c.perex,
            datePublished: c.datum,
            dateModified: c.aktualizovano ?? c.datum,
            author: { "@type": "Person", name: AUTOR, worksFor: FIRMA },
            publisher: FIRMA,
            mainEntityOfPage: `${WEB}${cesta}`,
            inLanguage: "cs",
            ...(o && "foto" in o ? { image: absolutni(o.foto) } : {}),
          },
          drobecky(cesta, [["Blog", "/blog/"], [c.nazev]]),
        ]}
      />
      <article>
        <header className="bg-ink text-white" data-anchor="uvod-clanek">
          <div className={`mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-14 pt-12 md:px-12 md:pb-20 md:pt-16 ${o ? "md:grid-cols-[1.15fr_1fr]" : ""}`}>
            <div className="beat">
              <Link href="/blog/" className="text-[14px] text-grey-light hover:text-white">← Blog</Link>
              <h1 data-motion="words" className="mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.02em]">{c.nazev}</h1>
              <p className="mt-5 text-[19px] leading-[1.6] text-grey-soft">{c.perex}</p>
              <p className="mt-6 font-mono text-[13px] text-grey-light">
                {AUTOR} · {datumCZ(c.datum)}
                {c.aktualizovano && c.aktualizovano !== c.datum ? ` · aktualizováno ${datumCZ(c.aktualizovano)}` : ""} · {c.tema}
              </p>
            </div>
            {o && ("predmet" in o ? (
              <figure className="m-0">
                <Predmet3D predmet={o.predmet} label={o.alt} />
                <figcaption className="mt-2 text-center font-mono text-[13px] text-grey-light">{o.popisek}</figcaption>
              </figure>
            ) : (
              <figure className="m-0">
                <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
                  <img {...velka(o.foto, "(min-width: 768px) 45vw, 100vw")} alt={o.alt} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                </div>
                {o.popisek && <figcaption className="mt-2 font-mono text-[13px] text-grey-light">{o.popisek}</figcaption>}
              </figure>
            ))}
          </div>
        </header>
        <section className="mx-auto max-w-[720px] px-6 py-16 md:py-20" data-anchor="text">
          {c.bloky.map((b, i) =>
            "h2" in b ? (
              <h2 key={i} className="mt-12 text-[28px] font-semibold leading-tight tracking-[-0.01em] first:mt-0">{b.h2}</h2>
            ) : "li" in b ? (
              <ul key={i} className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-relaxed">{b.li.map((x) => <li key={x}>{x}</li>)}</ul>
            ) : "ol" in b ? (
              <ol key={i} className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-relaxed">{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>
            ) : "tab" in b ? (
              <Tabulka key={i} b={b} />
            ) : (
              <p key={i} className="mt-5 text-[18px] leading-[1.7]">{b.p}{b.odkaz && <> <Link href={b.odkaz[1]} className="font-medium underline underline-offset-4">{b.odkaz[0]}</Link></>}</p>
            ),
          )}
          <p className="mt-14 border-t border-black/10 pt-6 text-[15px] text-grey">
            Napsal {AUTOR}, Palety Vít. (Vytvořeno s pomocí umělé inteligence.)
          </p>
        </section>
      </article>
      <CtaBand title="Potřebujete palety?" text="Napište počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
