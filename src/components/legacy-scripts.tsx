"use client";
import { useEffect } from "react";

/* Načte původní skripty výkupní stránky (3D příběhy, kalkulačka, našeptávač obcí) ve správném pořadí.
   Při opuštění stránky je odstraní; 3D scény si drží vlastní stav, proto se po návratu stránka obnoví celá. */
export function LegacyScripts({ scripts }: { scripts: { src: string; module?: boolean }[] }) {
  useEffect(() => {
    const added: HTMLScriptElement[] = [];
    let cancelled = false;
    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        await new Promise<void>((res) => {
          const el = document.createElement("script");
          el.src = s.src + "?v=7"; // pevná verze: prohlížeč si skripty uloží, při změně zvýšit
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
