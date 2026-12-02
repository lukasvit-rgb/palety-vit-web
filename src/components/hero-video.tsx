"use client";
import { useEffect, useState } from "react";
import { B } from "@/lib/base";

/* Úvodní video z profi natáčení (kratší verze, úsek bez nápisů): kamion, sklad, oprava, nakládka.
   Na mobilu a při vypnutých animacích zůstává fotka, video se vůbec nestahuje. */
export function HeroVideo() {
  const [video, setVideo] = useState(false);
  useEffect(() => {
    const ok = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    setVideo(ok);
  }, []);
  const poster = B + "/foto/lv-03.jpg";
  return video ? (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      src={B + "/video/palety-vit-praxe.mp4"}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      aria-label="Záběry z areálu Palety Vít: nakládka kamionu, sklad palet, oprava a vozík"
    />
  ) : (
    <img src={poster} alt="Vozík převáží stoh palet v areálu Palety Vít" className="absolute inset-0 h-full w-full object-cover object-[40%_50%]" />
  );
}
