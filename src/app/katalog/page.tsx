import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

/* Přehled katalogu je sloučený se stránkou Prodej palet (rozhodnutí Lukáše 8. 12. 2026).
   Stránky jednotlivých produktů /katalog/<produkt>/ zůstávají. Stará adresa hned přesměruje. */
export const metadata: Metadata = { title: "Prodej palet", robots: { index: false } };

export default function Katalog() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${B}/prodej-palet/`} />
      <section className={`${WRAP} py-24 md:py-32`}>
        <h1 className={H2}>Katalog najdete na stránce Prodej palet</h1>
        <Link href="/prodej-palet/" className="mt-6 inline-flex items-center gap-1.5 text-[18px] font-medium underline underline-offset-4">
          Vybrat typ palety <ArrowRight size={18} strokeWidth={1.5} />
        </Link>
      </section>
    </>
  );
}
