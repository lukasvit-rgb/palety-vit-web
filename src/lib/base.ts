// Podsložka webu (GitHub Pages: /palety-vit-web), lokálně prázdná.
export const B = process.env.NEXT_PUBLIC_BASE || "";

/* Produktové fotky (paleta na bílém) se ukazují celé, ostatní fotky vyplní rámeček. */
export const fotoTrida = (src: string) =>
  src.includes("/foto/produkty/") ? "h-full w-full bg-white object-contain p-3" : "h-full w-full object-cover";
