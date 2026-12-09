"use client";
import { useEffect, useRef } from "react";
import { B } from "@/lib/base";

/* 3D předmět v úvodu stránky (paleta, ohrádka) se stejnými texturami jako 3D paleta v katalogu.
   Kód v public/3d/predmet3d.js, kóty kreslí do SVG přes plátno. Bez WebGL zůstane prázdné místo pevné velikosti. */
export type Ton = "top" | "svetla" | "pouzita" | "tmava" | "mix";
export type Predmet = { typ: "ohradka" | "paleta" | "stoh" | "vykup" | "oprava" | "viko" | "tridy" | "stohy" | "gitterbox" | "mars"; rozmer: [number, number]; epal?: boolean; ram?: boolean; vyskaKota?: boolean; koty?: boolean; kusu?: number; zoom?: number; zpozdeni?: number; jednorazova?: boolean; horni?: number; fit?: boolean; pul?: boolean; jine?: [number, Ton]; ton?: Ton; tony?: Ton[]; tonOhradky?: Ton; seed?: number; tl?: number; sirka?: number; sirky?: number[]; cp?: boolean; cp3?: boolean; presah?: number; spaliky?: "drevo"; vynechat?: number | number[]; stohy?: Record<string, unknown>[]; rez?: number; mala?: boolean; slaky?: number; lizin?: number; spalik?: number[]; tlHorni?: number; tlSlak?: number; tlLizina?: number; sirkaSlak?: number; sirkaLizina?: number };

/* Rychlost: 3D se spouští až po načtení stránky a po prvním pohybu návštěvníka (myš, posun, dotyk, klávesa),
   nejpozději 4 s po načtení. Předměty se spouštějí jeden po druhém ve volném čase prohlížeče, ať žádný krok neblokuje. */
let pripraveno: Promise<void> | undefined;
function az3d(): Promise<void> {
  if (pripraveno) return pripraveno;
  pripraveno = new Promise<void>((hotovo) => {
    const poNacteni = () => {
      let t = 0;
      const udalosti = ["pointermove", "pointerdown", "scroll", "wheel", "touchstart", "keydown"];
      const jdi = () => { clearTimeout(t); udalosti.forEach((u) => window.removeEventListener(u, jdi)); hotovo(); };
      udalosti.forEach((u) => window.addEventListener(u, jdi, { once: true, passive: true }));
      t = window.setTimeout(jdi, 4000);
    };
    if (document.readyState === "complete") poNacteni(); else window.addEventListener("load", poNacteni, { once: true });
  });
  return pripraveno;
}
let fronta: Promise<void> = Promise.resolve();
function vFronte(f: () => Promise<void>) {
  const volno = () => new Promise<void>((r) => {
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(() => r(), { timeout: 1000 }); else setTimeout(r, 50);
  });
  fronta = fronta.then(volno).then(f).catch(() => {});
}

export function Predmet3D({ predmet, label, className = "", rozmer = "aspect-[4/3]" }: { predmet: Predmet; label: string; className?: string; rozmer?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let konec: (() => void) | undefined, zruseno = false;
    const el = cv.current;
    const url = B + "/3d/predmet3d.js";
    const spust = () => az3d().then(() => vFronte(() =>
      zruseno ? Promise.resolve() : import(/* webpackIgnore: true */ url).then((m) => {
        if (!zruseno && cv.current) konec = m.mount(cv.current, svg.current, predmet);
      })));
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io?.disconnect(); spust(); } }, { rootMargin: "300px 0px" });
      io.observe(el);
    } else spust();
    return () => { zruseno = true; io?.disconnect(); konec?.(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(predmet)]);
  return (
    <div className={`relative ${rozmer} w-full ${className}`}>
      <canvas ref={cv} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />
      <svg ref={svg} aria-hidden className="k3 pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
