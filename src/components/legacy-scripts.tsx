"use client";
import { useEffect } from "react";

/* Načte původní skripty výkupní stránky (3D příběhy, kalkulačka, našeptávač obcí) ve správném pořadí.
   Při opuštění stránky je odstraní; 3D scény si drží vlastní stav, proto se po návratu stránka obnoví celá. */
/* when: selektor prvku – skript (3D scéna) se stáhne až ve chvíli, kdy se k prvku doroluje (s předstihem jedné obrazovky). */
const near = (sel: string) =>
  new Promise<void>((res) => {
    const el = document.querySelector(sel);
    if (!el || location.search.includes("p=")) return res();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); res(); } }, { rootMargin: "120% 0px" });
    io.observe(el);
  });

const runs: Record<string, number> = {};

export function LegacyScripts({ scripts }: { scripts: { src: string; module?: boolean; when?: string }[] }) {
  useEffect(() => {
    const added: HTMLScriptElement[] = [];
    let cancelled = false;
    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        if (s.when) await near(s.when);
        if (cancelled) return;
        await new Promise<void>((res) => {
          const el = document.createElement("script");
          const k = (runs[s.src] = (runs[s.src] || 0) + 1);
          // pevná verze: prohlížeč si skripty uloží, při změně zvýšit. Modul se podruhé nespustí,
          // proto při návratu na stránku (bez obnovení) dostane jinou adresu.
          el.src = s.src + "?v=23" + (s.module && k > 1 ? "&n=" + k : "");
          if (s.module) el.type = "module";
          el.onload = () => res();
          el.onerror = () => res();
          document.body.appendChild(el);
          added.push(el);
        });
      }
    })();
    return () => {
      cancelled = true;
      added.forEach((el) => el.remove());
    };
  }, [scripts]);
  return null;
}
