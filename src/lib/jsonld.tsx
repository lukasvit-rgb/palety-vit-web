import { ORIGIN, WEB } from "./sdileni";

/* Strojově čitelné údaje pro vyhledávače a AI asistenty (schema.org, JSON-LD).
   Firma (#firma) a web (#web) jsou v udaje-firmy.tsx, stránky na ně jen odkazují. */
export const FIRMA = { "@id": `${WEB}/#firma` };
export const CR = { "@type": "Country", name: "Česká republika", identifier: "CZ" };

/* Adresa obrázku z cesty v src (src už obsahuje podsložku webu). */
export const absolutni = (src: string) => (src.startsWith("http") ? src : ORIGIN + src);

/* Drobečková navigace: [název, cesta]; poslední položka (aktuální stránka) bez cesty. */
export function drobecky(cesta: string, polozky: [string, string?][]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${WEB}${cesta}#drobecky`,
    itemListElement: [["Úvod", "/"] as [string, string?], ...polozky].map(([name, h], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      ...(h ? { item: `${WEB}${h}` } : {}),
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const obsah = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obsah).replace(/</g, "\\u003c") }} />;
}
