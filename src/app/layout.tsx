import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TextMotion } from "@/components/text-motion";
import { Signature } from "@/components/signature";
import { OdeslaniFormulare } from "@/components/odeslani-formulare";
import { B } from "@/lib/base";
import { WEB, sdileni } from "@/lib/sdileni";
import { UdajeFirmy } from "@/components/udaje-firmy";
import { INDEXOVAT } from "@/lib/indexace";
import { Mereni } from "@/components/mereni";
import { Pruvodce } from "@/components/pruvodce";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-archivo" });
const plex = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-plex-mono" });

const TITULEK = "Prodej a výkup použitých palet po celé ČR | Palety Vít";
const POPIS =
  "Použité dřevěné palety pro firmy po celé ČR: prodej, výkup a třídění. Opravujeme s licencí EPAL a UIC. Nabídka nejpozději další pracovní den.";

export const metadata: Metadata = {
  metadataBase: new URL(WEB + "/"),
  title: { default: TITULEK, template: "%s | Palety Vít" },
  description: POPIS,
  ...sdileni(TITULEK, POPIS, "uvod", "/"),
  robots: INDEXOVAT ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: B + "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: B + "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: B + "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: B + "/apple-touch-icon.png", sizes: "180x180" },
  },
  /* ověření webu v Seznam Webmasteru (Lukáš 9. 12. 2026) */
  other: { "seznam-wmt": "3XeJ1SI8HxpTnUlUzzKNnqfzLqydkNwJ" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={`${archivo.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        {/* Hlavní nadpis se před nástupem neukáže a pak nezmizí (žádné probliknutí).
            Pojistka v CSS ho ukáže nejpozději po 1,2 s, i kdyby skript nedoběhl. */}
        <script dangerouslySetInnerHTML={{ __html: `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.mp="1"` }} />
      </head>
      <body>
        <UdajeFirmy />
        <a href="#obsah" className="sr-only z-[100] rounded-[3px] bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Přeskočit na obsah</a>
        <Header />
        <main id="obsah">{children}</main>
        <Footer />
        <TextMotion />
        <Signature />
        <OdeslaniFormulare />
        <Pruvodce />
        <Mereni />
      </body>
    </html>
  );
}
