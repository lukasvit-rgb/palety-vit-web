import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Produkt } from "@/content/katalog";
import { B } from "@/lib/base";

/* Dlaždice produktu v rozcestníku: obrázek 3D předmětu, štítek, název, jedna věta a odkaz na kartu produktu.
   Skutečné fotky jsou až na kartě. */
export function ProduktKarta({ p }: { p: Produkt }) {
  return (
    <Link href={`/katalog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-[8px] border border-black/10 bg-white transition-colors hover:border-black/40">
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <img src={`${B}/foto/3d/${p.slug}.webp`} alt={`${p.nazev}, 3D model`} className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {p.stav && <p className="font-mono text-[13px] text-grey">{p.stav}</p>}
        <h3 className={`${p.stav ? "mt-1" : ""} text-[22px] font-semibold tracking-[-0.01em]`}>{p.k ?? p.nazev}</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-grey">{p.kratce}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[16px] font-medium underline-offset-4 group-hover:underline">
          Fotky a parametry <ArrowRight size={16} strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
