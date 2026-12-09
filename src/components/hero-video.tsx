"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { B, velka } from "@/lib/base";

/* Úvodní video z profi natáčení 2024, Full HD, jen záběry ze skladu (vozíky, stohy, nakládka) a řezání špalku.
   Na mobilu a při vypnutých animacích zůstává fotka, video se vůbec nestahuje.
   Tlačítko pauzy: smyčka delší než 5 s musí jít zastavit (přístupnost). */
export function HeroVideo() {
  const [video, setVideo] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    setVideo(matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches);
  }, []);
  /* Fotka i plakát videa jsou stejný soubor: stahuje se jen jednou. */
  const foto = velka(B + "/foto/lv-03.webp");
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  };
  return (
    <>
      <img {...foto} alt="Vozík převáží stoh palet v areálu Palety Vít" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[40%_50%]" />
      {video && (
        <>
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            src={B + "/video/palety-vit-sklad.mp4"}
            poster={foto.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Záběry ze skladu Palety Vít: vozíky, stohy palet a nakládka kamionu"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? "Spustit video" : "Zastavit video"}
            className="absolute bottom-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-white transition-colors hover:bg-ink"
          >
            {paused ? <Play size={16} strokeWidth={1.5} /> : <Pause size={16} strokeWidth={1.5} />}
          </button>
        </>
      )}
    </>
  );
}
