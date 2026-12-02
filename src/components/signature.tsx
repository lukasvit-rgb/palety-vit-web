"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Tři podpisové pohyby z brand kitu: razítko dopadne, zvýrazňovač se natáhne, výkres se dokreslí.
   Každý se přehraje jednou, když prvek přijede do obrazu. Bez JS nebo při vypnutých animacích
   je vše rovnou v hotovém stavu (výchozí CSS). */
export function Signature() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("sig");
    const els = [...document.querySelectorAll<HTMLElement>(".stamp, .mark, .draw")]
      // zvýraznění v hlavním nadpisu spouští nástup nadpisu, ne rolování
      .filter((el) => !(el.classList.contains("mark") && el.closest('[data-motion="words"]')));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-on");
          io.unobserve(e.target);
        }),
      { threshold: 0.4 },
    );
    els.forEach((el) => {
      el.classList.remove("is-on");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);
  return null;
}
