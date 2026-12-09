import type { Metadata } from "next";
import Link from "next/link";
import { WRAP } from "@/components/blocks";

export const metadata: Metadata = { title: "Stránka nenalezena", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-ink text-white" data-anchor="nenalezeno">
      <div className={`${WRAP} py-28 md:py-36`}>
        <p className="font-mono text-[14px] text-grey-light">Chyba 404</p>
        <h1 className="mt-5 max-w-[40rem] text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
          Tahle stránka <span className="mark">neexistuje.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">Web jsme přestavěli a některé adresy se změnily. Palety najdete tady:</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/prodej-palet/" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink hover:bg-pink-dark">Prodej palet</Link>
          <Link href="/vykup-palet/" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold hover:bg-white hover:text-ink">Výkup palet</Link>
          <Link href="/" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold hover:bg-white hover:text-ink">Úvod</Link>
        </div>
      </div>
    </section>
  );
}
