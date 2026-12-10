"use client";
import { useState } from "react";

/* Skutečné fotky na kartě produktu: velká fotka a pod ní náhledy. Produktové fotky (paleta na bílém)
   mají kolem sebe hodně místa, proto se ukazují přiblížené. */
export function Galerie({ fotky }: { fotky: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  if (!fotky.length) return null;
  const f = fotky[Math.min(i, fotky.length - 1)];
  const naBilem = (src: string) => src.includes("/foto/produkty/");
  // Menší verze (-600, -800) vyrábí AI tým při přidání fotky, viz PRAVIDLA-WEBU.md. Fotka je na počítači v půlce šířky.
  const mensi = (src: string, w: number) => src.replace(/\.webp$/, `-${w}.webp`);
  const sada = (src: string) => `${mensi(src, 600)} 600w, ${mensi(src, 800)} 800w, ${src} 1200w`;
  return (
    <figure className="m-0">
      <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-black/10 bg-white">
        <img key={f.src} src={f.src} srcSet={sada(f.src)} sizes="(min-width: 768px) 50vw, 100vw" alt={f.alt} loading="lazy" decoding="async" className={naBilem(f.src) ? "h-full w-full scale-[1.35] object-contain" : "h-full w-full object-cover"} />
      </div>
      {fotky.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {fotky.map((x, k) => (
            <button
              key={x.src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Fotka ${k + 1} z ${fotky.length}: ${x.alt}`}
              aria-pressed={k === i}
              className={`aspect-[4/3] overflow-hidden rounded-[6px] border bg-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${k === i ? "border-ink" : "border-black/10 hover:border-black/40"}`}
            >
              <img src={mensi(x.src, 600)} alt="" className={naBilem(x.src) ? "h-full w-full scale-[1.35] object-contain" : "h-full w-full object-cover"} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <figcaption className="mt-2 font-mono text-[13px] text-grey">{fotky.length > 1 ? `Skutečné fotky · ${Math.min(i, fotky.length - 1) + 1} / ${fotky.length}` : "Skutečná fotka"}</figcaption>
    </figure>
  );
}
