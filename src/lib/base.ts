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
  return { src: `${z}-1600.webp`, srcSet: `${z}-800.webp 800w, ${z}-1200.webp 1200w, ${z}-1600.webp 1600w`, sizes };
};
