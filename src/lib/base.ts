// Podsložka webu (GitHub Pages: /palety-vit-web), lokálně prázdná.
export const B = process.env.NEXT_PUBLIC_BASE || "";

/* Produktové fotky (paleta na bílém) se ukazují celé, ostatní fotky vyplní rámeček. */
export const fotoTrida = (src: string) =>
  src.includes("/foto/produkty/") ? "h-full w-full bg-white object-contain p-3" : "h-full w-full object-cover";

/* Velká fotka (public/foto/<jméno>.webp): telefon stáhne menší verzi, počítač větší.
   Menší verze vyrábí nastroje/webp.mjs. sizes = jak široká je fotka na obrazovce. */
export const velka = (src: string, sizes = "100vw") => {
  if (!/\/foto\/[^/]+\.webp$/.test(src)) return { src };
  const z = src.replace(/\.webp$/, "");
  return { src: `${z}-1600.webp`, srcSet: `${z}-600.webp 600w, ${z}-800.webp 800w, ${z}-1200.webp 1200w, ${z}-1600.webp 1600w`, sizes };
};

/* 3D obrázek palety: malá verze 600 px (foto/3d/s/) pro karty, plná 1200 px pro velké displeje.
   Malé verze dělá scripts-zmensi-fotky.mjs. */
export const obraz3d = (jmeno: string, sizes = "(min-width: 768px) 30vw, 90vw") => ({
  src: `${B}/foto/3d/s/${jmeno}.webp`,
  srcSet: `${B}/foto/3d/s/${jmeno}.webp 600w, ${B}/foto/3d/${jmeno}.webp 1200w`,
  sizes,
});
