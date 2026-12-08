"use client";
import { useEffect, useRef } from "react";
import { B } from "@/lib/base";

/* 3D předmět v úvodu stránky (paleta, ohrádka) se stejnými texturami jako 3D paleta v katalogu.
   Kód v public/3d/predmet3d.js, kóty kreslí do SVG přes plátno. Bez WebGL zůstane prázdné místo pevné velikosti. */
export type Predmet = { typ: "ohradka" | "paleta"; rozmer: [number, number]; epal?: boolean; ram?: boolean; vyskaKota?: boolean };

export function Predmet3D({ predmet, label, className = "" }: { predmet: Predmet; label: string; className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let konec: (() => void) | undefined, zruseno = false;
    const url = B + "/3d/predmet3d.js";
    import(/* webpackIgnore: true */ url).then((m) => {
      if (!zruseno && cv.current) konec = m.mount(cv.current, svg.current, predmet);
    }).catch(() => {});
    return () => { zruseno = true; konec?.(); };
  }, [predmet]);
  return (
    <div className={`relative aspect-[4/3] w-full ${className}`}>
      <canvas ref={cv} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />
      <svg ref={svg} aria-hidden className="k3 pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
