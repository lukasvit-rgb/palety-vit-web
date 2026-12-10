import Link from "next/link";
import type { ReactNode } from "react";
import { PalletDrawing } from "./pallet-drawing";
import { PalletSketch } from "./pallet-sketch";
import { Vykres, type Model } from "./vykres";
import { Predmet3D, type Predmet } from "./predmet-3d";
import type { Kind } from "@/content/katalog";
import { PoptavkaForm, type Co } from "./poptavka-form";
import { B, velka } from "@/lib/base";

/* Hlavní nadpis: malý řádek nad ním je jeho součástí, aby vyhledávač četl i hledané slovo
   („Prodej a výkup použitých palet · …“ + slogan). Vzhled beze změny (SEO texty, schválil Lukáš 9. 12. 2026).
   Animace slov běží jen na velkém textu; jméno nadpisu pro čtečky dává aria-label. */
export function Nadpis1({ eyebrow, label, className, children }: { eyebrow: string; label: string; className: string; children: ReactNode }) {
  return (
    <h1 aria-label={`${eyebrow}: ${label}`}>
      <span className="block text-[16px] font-normal leading-normal tracking-normal text-grey-light">{eyebrow}</span>
      <span data-motion="words" className={`mt-5 block ${className}`}>{children}</span>
    </h1>
  );
}

/* Sdílené bloky podstránek ve stylu úvodu: černý úvod, výzva na konci. */

export function PageHero({
  eyebrow,
  title,
  mark,
  text,
  cta,
  img,
  alt,
  variant = "split",
  sketch,
  imgPos = "",
}: {
  eyebrow: string;
  title: string;
  mark?: string;
  text: string;
  cta?: { label: string; href: string };
  img: string;
  alt: string;
  variant?: "split" | "photo" | "drawing";
  /* Výřez fotky v úvodu (Tailwind object-*), když hlavní motiv nemá být uprostřed. */
  imgPos?: string;
  /* Vlastní kresba místo výkresu EUR palety (ohrádky, atypy). */
  sketch?: { rozmer: [number, number]; kind: Kind; popisek: string; model?: Model; predmet?: Predmet };
}) {
  /* Fotka v úvodu (Lukáš 8. 12. 2026, podle Výkupu): fotka se ztrácí do černé, text klidně leží přes ni.
     Počítač: fotka vpravo přes ~60 % šířky, doleva přechází do černé. Telefon: fotka nahoře, dolů přechází do černé, text pod ní a přes ni. */
  if (variant === "photo" || variant === "split") {
    return (
      <section className="relative overflow-hidden bg-ink text-white" data-anchor="uvod-fotka">
        <div className="absolute inset-x-0 top-0 h-[360px] md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[62%]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img {...velka(img, "(min-width: 768px) 62vw, 100vw")} alt={alt} fetchPriority="high" decoding="async" className={`h-full w-full object-cover ${imgPos}`} />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#161314_0%,rgba(22,19,20,.55)_45%,rgba(22,19,20,.1)_100%)] md:bg-[linear-gradient(90deg,#161314_0%,rgba(22,19,20,.78)_28%,rgba(22,19,20,.2)_62%,rgba(22,19,20,0)_100%)]" />
        </div>
        <div className="beat relative mx-auto max-w-[1280px] px-6 pb-16 pt-[230px] md:px-12 md:pb-28 md:pt-28">
          <Nadpis1 eyebrow={eyebrow} label={`${title}${mark ? " " + mark : ""}`} className="max-w-[40rem] text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            {title} {mark && <span className="mark whitespace-nowrap">{mark}</span>}
          </Nadpis1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">{text}</p>
          {cta && (
            <Link href={cta.href} className="mt-8 inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">
              {cta.label}
            </Link>
          )}
        </div>
      </section>
    );
  }
  if (variant === "drawing") {
    return (
      <section className="bg-ink text-white" data-anchor="uvod-vykres">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-16 pt-14 md:grid-cols-[1fr_1fr] md:px-12 md:pb-20 md:pt-20">
          <div className="beat">
            <Nadpis1 eyebrow={eyebrow} label={`${title}${mark ? " " + mark : ""}`} className="text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
              {title} {mark && <span className="mark whitespace-nowrap">{mark}</span>}
            </Nadpis1>
            <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">{text}</p>
            {cta && (
              <Link href={cta.href} className="mt-8 inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">
                {cta.label}
              </Link>
            )}
          </div>
          {sketch?.predmet ? (
            <figure className="m-0">
              <Predmet3D predmet={sketch.predmet} label={alt} />
              <figcaption className="mt-2 text-center font-mono text-[13px] text-grey-light">{sketch.popisek}</figcaption>
            </figure>
          ) : (
          <div className="rounded-[8px] bg-[#f6f3ee] bg-[linear-gradient(rgba(22,19,20,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(22,19,20,.07)_1px,transparent_1px)] bg-[length:16px_16px] p-6 text-ink">
            <p className="font-mono text-[13px] text-grey">{sketch ? sketch.popisek : "Paleta EUR 1 · 1200 × 800 × 144 mm"}</p>
            {/* asset: brand-assets — výkres z brand kitu, dokreslí se čarou */}
            {sketch?.model ? (
              <Vykres model={sketch.model} label={alt} className="mx-auto mt-2 h-auto w-full max-w-[500px]" />
            ) : sketch ? (
              <PalletSketch rozmer={sketch.rozmer} kind={sketch.kind} label={alt} className="mx-auto h-auto w-full max-w-[460px]" />
            ) : (
              <PalletDrawing label={alt} />
            )}
          </div>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="bg-ink text-white" data-anchor="uvod">
      <div className="mx-auto grid max-w-[1280px] md:grid-cols-[1.15fr_1fr]">
        <div className="beat px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <Nadpis1 eyebrow={eyebrow} label={`${title}${mark ? " " + mark : ""}`} className="text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            {title} {mark && <span className="mark whitespace-nowrap">{mark}</span>}
          </Nadpis1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">{text}</p>
          {cta && (
            <Link href={cta.href} className="mt-8 inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">
              {cta.label}
            </Link>
          )}
        </div>
        <div className="relative min-h-[300px] md:min-h-[460px]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img {...velka(img, "(min-width: 768px) 50vw, 100vw")} alt={alt} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, text, label = "Poptat palety", href = "/kontakt/" }: { title: string; text: string; label?: string; href?: string }) {
  return (
    <section className="bg-ink text-white" data-anchor="vyzva">
      <div className="beat mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <h2 data-motion="lines" className="text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-[-0.02em]">{title}</h2>
          <p className="mt-3 text-[18px] text-grey-light">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+420730154501" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold transition-colors hover:bg-white hover:text-ink">Zavolat</a>
          <Link href={href} className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">{label}</Link>
        </div>
      </div>
    </section>
  );
}

export const H2 = "text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-tight tracking-[-0.015em]";
export const WRAP = "mx-auto max-w-[1280px] px-6 md:px-12";

/* Sekce s poptávkovým formulářem na konci stránky (kotva #poptavka). */
/* osoba: u výkupu je vidět, kdo nabídku řeší (Lukáš Vít, jeden člověk, jeden telefon). */
export function PoptavkaSekce({ co, paleta, osoba, title = "Co potřebujete?", text = "Vyplňte, co víte. Na zbytek se doptáme. Nebo rovnou zavolejte." }: { co?: Co; paleta?: string; osoba?: boolean; title?: string; text?: string }) {
  return (
    <section className="border-t border-black/10 bg-sand" data-anchor="poptavka" id="poptavka">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-[1fr_1.3fr] md:px-12 md:py-28">
        <div className="beat">
          <h2 className={H2}>{title}</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">{text}</p>
          {osoba && (
            <div className="mt-8 flex items-center gap-4">
              <img src={B + "/foto/lukas.webp"} alt="Lukáš Vít" width={64} height={64} className="h-16 w-16 rounded-full object-cover" loading="lazy" />
              <div className="text-[16px] leading-snug"><b className="block text-[18px] font-semibold">Lukáš Vít</b><span className="text-grey">Nabídku, termín i platbu řešíte s ním.</span></div>
            </div>
          )}
          <div className={`${osoba ? "mt-5" : "mt-8"} grid gap-2 text-[18px]`}>
            <a href="tel:+420730154501" className="font-semibold underline underline-offset-4">+420 730 154 501</a>
            <a href="mailto:info@paletyvit.cz" className="underline underline-offset-4">info@paletyvit.cz</a>
            <span className="text-grey">Po–Pá 7:00–15:30</span>
          </div>
        </div>
        <PoptavkaForm co={co} paleta={paleta} />
      </div>
    </section>
  );
}
