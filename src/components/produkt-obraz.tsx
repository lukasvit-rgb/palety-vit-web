import type { Produkt } from "@/content/katalog";
import { PalletSketch } from "./pallet-sketch";
import { fotoTrida } from "@/lib/base";

/* Fotka palety, a když ji nemáme ověřenou, technická kresba s rozměry. */
export function ProduktObraz({ p, className = "" }: { p: Produkt; className?: string }) {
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
