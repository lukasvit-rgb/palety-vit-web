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
    let konec: (() => void) | undefined, zruseno = false, idle: number | undefined;
    const el = cv.current;
    const url = B + "/3d/predmet3d.js";
    /* Rychlost na mobilu: 3D (three.js, textury) se nahraje až když je předmět blízko obrazovky
       a prohlížeč má volno. Nad ohybem (karta katalogu) až po načtení stránky. Vzhled stejný. */
    const spust = () => {
      if (zruseno) return;
      import(/* webpackIgnore: true */ url).then((m) => {
        if (!zruseno && cv.current) konec = m.mount(cv.current, svg.current, predmet);
      }).catch(() => {});
    };
    const volno = () => {
      const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) idle = ric(spust, { timeout: 1500 }); else idle = window.setTimeout(spust, 200);
    };
    const poNacteni = (f: () => void) => (document.readyState === "complete" ? f() : window.addEventListener("load", f, { once: true }));
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver((e) => {
        if (e.some((x) => x.isIntersecting)) { io?.disconnect(); poNacteni(volno); }
      }, { rootMargin: "300px 0px" });
      io.observe(el);
    } else poNacteni(volno);
    return () => { zruseno = true; io?.disconnect(); if (idle) { (window as Window & { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback?.(idle); clearTimeout(idle); } konec?.(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(predmet)]);
  return (
    <div className={`relative ${rozmer} w-full ${className}`}>
      <canvas ref={cv} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />
      <svg ref={svg} aria-hidden className="k3 pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
