/* Přepínač pro vyhledávače. Výchozí stav: web je skrytý (zkušební web, náhledy).
   Ostrý web se sestaví s NEXT_PUBLIC_INDEXOVAT=ano a NEXT_PUBLIC_WEB=<adresa domény>.
   Bez adresy domény se ostrá verze nesestaví: odkazy pro vyhledávače by jinak
   mířily na zkušební web. Postup je v SPUSTENI.md. */
export const INDEXOVAT = process.env.NEXT_PUBLIC_INDEXOVAT === "ano";

if (INDEXOVAT && !/^https:\/\/(www\.)?paletyvit\.cz$/.test(process.env.NEXT_PUBLIC_WEB || "")) {
  throw new Error("NEXT_PUBLIC_INDEXOVAT=ano vyžaduje NEXT_PUBLIC_WEB=https://www.paletyvit.cz (nebo bez www).");
}
if (INDEXOVAT && process.env.NEXT_PUBLIC_BASE) {
  throw new Error("Ostrý web se staví bez NEXT_PUBLIC_BASE (podsložka je jen pro zkušební web na GitHubu).");
}

/* Stránka, která do vyhledávání nepatří (prázdná, pomocná). */
export const skryt = { index: false, follow: true } as const;
