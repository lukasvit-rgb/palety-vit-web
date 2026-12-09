import type { Produkt } from "@/content/katalog";
import { PalletSketch } from "./pallet-sketch";
import { B, fotoTrida } from "@/lib/base";

/* Obrázek produktu na kartě: 3D předmět (obrázek vyrobený z public/3d/predmet3d.js, foto/3d/<slug>.webp),
   ať jsou karty v jednom stylu. Skutečné fotky jsou na detailu produktu. Bez modelu fotka, jinak kresba. */
export function ProduktObraz({ p, className = "" }: { p: Produkt; className?: string }) {
  if (p.model) {
    return (
      <div className={`overflow-hidden bg-sand ${className}`}>
        <img src={`${B}/foto/3d/${p.slug}.webp`} alt={`${p.nazev}, 3D model`} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }
  if (p.foto) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={p.foto.src} alt={p.foto.alt} className={fotoTrida(p.foto.src)} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-center bg-[#f6f3ee] bg-[linear-gradient(rgba(22,19,20,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(22,19,20,.07)_1px,transparent_1px)] bg-[length:16px_16px] ${className}`}>
      <PalletSketch rozmer={p.rozmer} kind={p.kind} label={`Půdorys: ${p.nazev}`} className="h-[86%] max-h-[300px] w-auto" />
    </div>
  );
}
