import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TextMotion } from "@/components/text-motion";
import { Signature } from "@/components/signature";
import { OdeslaniFormulare } from "@/components/odeslani-formulare";
import { B } from "@/lib/base";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-archivo" });
const plex = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: { default: "Prodej a výkup použitých palet | Palety Vít, Tišnov – Brno", template: "%s | Palety Vít" },
  description:
    "Použité dřevěné palety pro firmy. Prodej a výkup palet, třídění do tříd A a B. Opravujeme s licencí EPAL a UIC. Nabídka nejpozději další pracovní den. Lomnička u Tišnova, celá ČR.",
  robots: { index: false, follow: false },
  icons: { icon: B + "/brand/palety_logo_black.svg" },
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
        <a href="#obsah" className="sr-only z-[100] rounded-[3px] bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Přeskočit na obsah</a>
        <Header />
        <main id="obsah">{children}</main>
        <Footer />
        <TextMotion />
        <Signature />
        <OdeslaniFormulare />
      </body>
    </html>
  );
}
