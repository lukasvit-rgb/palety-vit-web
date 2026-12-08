"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { brandEase, DUR } from "@/lib/motion.config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Jemné odhalení obsahu při rolování. Výchozí stav v HTML je plně viditelný,
   pod prefers-reduced-motion se nic nehýbe. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const items = ref.current?.querySelectorAll("[data-rv]");
      if (!items || !items.length) return;
      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: DUR.base,
        ease: brandEase,
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
