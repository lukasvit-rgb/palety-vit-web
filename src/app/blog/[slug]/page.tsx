import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/blocks";
import { CLANKY, clanek, datumCZ } from "@/content/blog";
import { stranka } from "@/lib/sdileni";

export function generateStaticParams() {
  return CLANKY.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = clanek((await params).slug);
  if (!c) return {};
  return stranka("uvod", `/blog/${c.slug}/`, { title: c.nazev, description: c.perex, robots: c.koncept ? { index: false, follow: false } : undefined });
}

export default async function Clanek({ params }: { params: Promise<{ slug: string }> }) {
  const c = clanek((await params).slug);
  if (!c) notFound();
  return (
    <>
      <article>
        <header className="bg-ink text-white" data-anchor="uvod-clanek">
          <div className="beat mx-auto max-w-[860px] px-6 pb-14 pt-12 md:pb-20 md:pt-16">
            <Link href="/blog/" className="text-[14px] text-grey-light hover:text-white">← Blog</Link>
            <h1 data-motion="words" className="mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.02em]">{c.nazev}</h1>
            <p className="mt-5 text-[19px] leading-[1.6] text-grey-soft">{c.perex}</p>
            <p className="mt-6 font-mono text-[13px] text-grey-light">{datumCZ(c.datum)} · {c.tema}</p>
          </div>
        </header>
        <section className="mx-auto max-w-[720px] px-6 py-16 md:py-20" data-anchor="text">
          {c.bloky.map((b, i) =>
            "h2" in b ? (
              <h2 key={i} className="mt-12 text-[28px] font-semibold leading-tight tracking-[-0.01em]">{b.h2}</h2>
            ) : "li" in b ? (
              <ul key={i} className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-relaxed">{b.li.map((x) => <li key={x}>{x}</li>)}</ul>
            ) : (
              <p key={i} className="mt-5 text-[18px] leading-[1.7]">{b.p}</p>
            ),
          )}
        </section>
      </article>
      <CtaBand title="Potřebujete palety?" text="Napište počet a místo. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
