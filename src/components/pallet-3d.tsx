"use client";
import { useEffect, useRef } from "react";
import { B } from "@/lib/base";

/* 3D model EUR palety, rozklad řízený rolováním. Převzato z výkupní stránky (projects/landing-vykup-v3),
   kód v public/3d/pallet3d.js čte prvky #paleta, #cv3d, .lbl, #bar. */
const LABELS = [
  { b: "78 hřebíků", s: "Přesný obrazec podle EPAL: 51 shora, 27 zespodu." },
  { b: "5 horních prken", s: "Prasklé prkno vyměníme." },
  { b: "3 příčná prkna", s: "Drží celou konstrukci." },
  { b: "9 špalíků", s: "Lisované štěpky. Ovál EPAL na rohových, razítko a svorka na středním." },
  { b: "3 spodní prkna", s: "Co nejde opravit, rozebereme na materiál." },
];

export function Pallet3D({ title = "Každý kus má cenu" }: { title?: string }) {
  /* spustí se při každém zobrazení stránky (i po přechodu z jiné karty EUR palety) a při odchodu uklidí */
  const sekce = useRef<HTMLElement>(null);
  useEffect(() => {
    let konec: (() => void) | undefined, zruseno = false;
    import(/* webpackIgnore: true */ B + "/3d/pallet3d.js").then((m) => {
      if (!zruseno && sekce.current) konec = m.mount(sekce.current);
    }).catch(() => {});
    return () => { zruseno = true; konec?.(); };
  }, []);
  return (
    <section ref={sekce} className="scrub" id="paleta" data-anchor="anatomie-palety">
      <div className="stick">
        <div className="head beat">
          <p className="font-mono text-[14px] text-grey-light">Paleta EUR 1200 × 800</p>
          <h2 className="mt-3 text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.02em]">{title}</h2>
        </div>
        <canvas id="cv3d" aria-label="3D model palety EUR, při rolování se rozloží na jednotlivé díly" role="img" />
        {LABELS.map((l) => (
          <div className="lbl" key={l.b}>
            <i />
            <div>
              <b>{l.b}</b>
              <span>{l.s}</span>
            </div>
          </div>
        ))}
        <div className="legend">78 hřebíků · 5 horních prken · 3 příčná prkna · 9 špalíků · 3 spodní prkna. Co jde, opravíme. Zbytek rozebereme na materiál.</div>
        <div className="bar"><i id="bar" /></div>
      </div>
    </section>
  );
}
