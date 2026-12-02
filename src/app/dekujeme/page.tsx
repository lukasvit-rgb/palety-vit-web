import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Děkujeme", robots: { index: false } };

export default function Dekujeme() {
  return (
    <section className="bg-ink text-white" data-anchor="dekujeme">
      <div className="beat mx-auto max-w-[1280px] px-6 py-28 md:px-12">
        <h1 data-motion="words" className="text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.02em]">
          Děkujeme, <span className="mark">máme to.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-grey-light">Ozveme se a nabídku pošleme nejpozději další pracovní den.</p>
        <Link href="/" className="mt-8 inline-block rounded-[3px] bg-white px-6 py-4 font-semibold text-ink">Zpět na úvod</Link>
      </div>
    </section>
  );
}
