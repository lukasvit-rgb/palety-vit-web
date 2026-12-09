import type { Metadata } from "next";
import { B } from "./base";

/* Plná adresa webu. Na zkušebním webu GitHub, při spuštění se nastaví
   NEXT_PUBLIC_WEB=https://paletyvit.cz (nebo s www), podle domény. */
export const ORIGIN = process.env.NEXT_PUBLIC_WEB || "https://lukasvit-rgb.github.io";
export const WEB = ORIGIN + B;

/* Náhled odkazu při sdílení (WhatsApp, Facebook, LinkedIn, e-mail):
   titulek, popis a obrázek 1200 × 630 z public/og/<obrazek>.jpg. */
export function sdileni(titulek: string, popis: string | undefined, obrazek: string, cesta: string): Metadata {
  const img = `${WEB}/og/${obrazek}.jpg`;
  const url = `${WEB}${cesta}`;
  return {
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "cs_CZ",
      siteName: "Palety Vít",
      title: titulek,
      description: popis,
      url,
      images: [{ url: img, width: 1200, height: 630, alt: titulek }],
    },
    twitter: { card: "summary_large_image", title: titulek, description: popis, images: [img] },
  };
}

/* Popis stránky + náhled při sdílení. Titulek do náhledu: „<title> | Palety Vít“. */
export function stranka(obrazek: string, cesta: string, m: Metadata & { title: string; description?: string }): Metadata {
  /* Titulek, který už jméno firmy obsahuje (Kdo jsme, Kontakt), se použije celý, bez přípony. */
  const plny = m.title.includes("Palety Vít");
  const t = plny ? m.title : `${m.title} | Palety Vít`;
  return { ...m, title: plny ? { absolute: m.title } : m.title, ...sdileni(t, m.description ?? undefined, obrazek, cesta) };
}
