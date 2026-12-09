"use client";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { B } from "@/lib/base";
import Link from "next/link";
import { VIDEA, SITE } from "@/content/videa";

/* Krátká videa z provozu. Leží přímo na webu (žádné okno ze sítí, žádné cookies), stahují se až po kliknutí.
   Jsou bez zvuku a hraje vždy jen jedno. */
/* novinky: poslední aktuality, které úvodní stránka vybere na serveru (ukázky se tak do skriptů webu nedostanou). */
export type Novinka = { id: string; datum: string; nadpis: string; text: string };

export function ZProvozu({ novinky = [] }: { novinky?: Novinka[] }) {
  const [hraje, setHraje] = useState<string | null>(null);
  return (
    <section className="bg-sand" data-anchor="z-provozu">
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="beat max-w-xl">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-tight tracking-[-0.015em]">Z provozu</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Krátká videa ze skladu a dílny v Lomničce. Další najdete na našich sítích.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-medium">
            {SITE.map((s) => (
              <li key={s.t}>
                <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline underline-offset-4">
                  {s.t} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
          {VIDEA.slice(0, 4).map((v) => (
            <li key={v.slug}>
              <figure className="m-0">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[8px] bg-ink">
                  {hraje === v.slug ? (
                    <video
                      className="absolute inset-0 h-full w-full object-cover"
                      src={`${B}/video/provoz/${v.slug}.mp4`}
                      poster={`${B}/foto/provoz/${v.slug}.webp`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      aria-label={v.alt}
                    />
                  ) : (
                    <button type="button" onClick={() => setHraje(v.slug)} aria-label={`Přehrát video: ${v.t}`} className="group absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white">
                      <img src={`${B}/foto/provoz/${v.slug}.webp`} alt={v.alt} width={540} height={960} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                      <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden>
                        <Play size={18} strokeWidth={1.5} className="translate-x-[1px] fill-current" />
                      </span>
                      <span className="tabular absolute bottom-3 right-3 rounded-[3px] bg-ink/75 px-2 py-1 font-mono text-[12px] text-white">{v.delka}</span>
                    </button>
                  )}
                </div>
                <figcaption className="mt-3">
                  <span className="block font-mono text-[12px] text-grey">{v.kde}</span>
                  <span className="mt-0.5 block text-[16px] font-semibold leading-snug md:text-[18px]">{v.t}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {novinky.length > 0 && (
          <div className="mt-16 border-t border-ink pt-6" data-anchor="aktuality">
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">Aktuality</h3>
              <Link href="/aktuality/" className="inline-flex shrink-0 items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
                Všechny aktuality <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </Link>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-8 md:grid-cols-3">
              {novinky.map((n) => (
                <li key={n.id}>
                  <Link href={`/aktuality/#${n.id}`} className="group block">
                    <span className="block font-mono text-[13px] text-grey">{n.datum}</span>
                    <span className="mt-1.5 block text-[18px] font-semibold leading-snug underline-offset-4 group-hover:underline">{n.nadpis}</span>
                    <span className="mt-1.5 block text-[16px] leading-relaxed text-grey">{n.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
