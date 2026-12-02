"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import { heroWords, linesMask, scrubText } from "@/lib/text-motion";

gsap.registerPlugin(useGSAP);

/* Vrstva „Text v pohybu“: čte data-motion v markupu.
   words = hlavní nadpis po slovech · lines = nadpisy sekcí po řádcích v masce · scrub = text se dobarví při rolování.
   Engine (lib/text-motion) sám respektuje prefers-reduced-motion. */
export function TextMotion() {
  const path = usePathname();
  useGSAP(
    () => {
      document.querySelectorAll<HTMLElement>('[data-motion="words"]').forEach((el) => heroWords(el));
      document.querySelectorAll<HTMLElement>('[data-motion="lines"]').forEach((el) => linesMask(el));
      document.querySelectorAll<HTMLElement>('[data-motion="scrub"]').forEach((el) => scrubText(el));
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  return null;
}
