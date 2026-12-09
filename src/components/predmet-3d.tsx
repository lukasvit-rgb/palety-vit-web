"use client";
import { useEffect, useRef } from "react";
import { B } from "@/lib/base";

/* 3D předmět v úvodu stránky (paleta, ohrádka) se stejnými texturami jako 3D paleta v katalogu.
   Kód v public/3d/predmet3d.js, kóty kreslí do SVG přes plátno. Bez WebGL zůstane prázdné místo pevné velikosti. */
export type Ton = "top" | "svetla" | "pouzita" | "tmava" | "mix";
export type Predmet = { typ: "ohradka" | "paleta" | "stoh" | "vykup" | "oprava" | "viko" | "tridy" | "stohy" | "gitterbox" | "mars"; rozmer: [number, number]; epal?: boolean; ram?: boolean; vyskaKota?: boolean; koty?: boolean; kusu?: number; zoom?: number; zpozdeni?: number; jednorazova?: boolean; horni?: number; fit?: boolean; pul?: boolean; jine?: [number, Ton]; ton?: Ton; tony?: Ton[]; tonOhradky?: Ton; seed?: number; tl?: number; sirka?: number; sirky?: number[]; cp?: boolean; cp3?: boolean; presah?: number; spaliky?: "drevo"; vynechat?: number | number[]; stohy?: Record<string, unknown>[]; rez?: number; mala?: boolean; slaky?: number; lizin?: number; spalik?: number[]; tlHorni?: number; tlSlak?: number; tlLizina?: number; sirkaSlak?: number; sirkaLizina?: number };

export function Predmet3D({ predmet, label, className = "", rozmer = "aspect-[4/3]" }: { predmet: Predmet; label: string; className?: string; rozmer?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let konec: (() => void) | undefined, zruseno = false;
    const url = B + "/3d/predmet3d.js";
    import(/* webpackIgnore: true */ url).then((m) => {
      if (!zruseno && cv.current) konec = m.mount(cv.current, svg.current, predmet);
    }).catch(() => {});
    return () => { zruseno = true; konec?.(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(predmet)]);
  return (
    <div className={`relative ${rozmer} w-full ${className}`}>
      <canvas ref={cv} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />
      <svg ref={svg} aria-hidden className="k3 pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
