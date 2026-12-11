/* Cesta návštěvníka pro AI CRM (přání Lukáše 10. 12. 2026, „cesta poptávky do CRM“).
   Odkud člověk přišel a co na webu dělal se drží jen v jeho prohlížeči (sessionStorage, zmizí se zavřením
   karty) a nikam se neposílá. Odejde až s poptávkou, kterou sám odešle, do funkce /api/lead → poznámka
   a štítek u kontaktu v AI CRM. Počet předchozích návštěv (localStorage) se počítá jen se souhlasem
   v liště cookies. Žádné cookies. */

const KLIC = "pv-cesta";
const MAX_STRANEK = 20;
const MAX_AKCI = 12;

export type Cesta = {
  t0: number; // první vstup v této návštěvě (ms)
  vstup: string;
  ref: string; // jen doména
  utm: Record<string, string>;
  gclid?: boolean;
  fbclid?: boolean;
  navstev?: number; // kolikátá návštěva (jen se souhlasem)
  stranky: { p: string; s: number }[];
  akce: string[];
  ted?: { p: string; t: number };
};

const ma = () => typeof window !== "undefined";

function cti(): Cesta | null {
  try { return JSON.parse(sessionStorage.getItem(KLIC) ?? "null"); } catch { return null; }
}
function uloz(c: Cesta) {
  try { sessionStorage.setItem(KLIC, JSON.stringify(c)); } catch { /* soukromé okno */ }
}

function souhlas() {
  try { return localStorage.getItem("pv-cookies-2") === "ano"; } catch { return false; }
}

function zacni(): Cesta {
  const q = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const v = q.get(k);
    if (v) utm[k.slice(4)] = v.slice(0, 80);
  }
  let ref = "";
  try {
    const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    if (h && h !== location.hostname.replace(/^www\./, "")) ref = h;
  } catch { /* nic */ }
  let navstev: number | undefined;
  if (souhlas()) {
    try {
      navstev = (Number(localStorage.getItem("pv-navstevy")) || 0) + 1;
      localStorage.setItem("pv-navstevy", String(navstev));
    } catch { /* nic */ }
  }
  return { t0: Date.now(), vstup: location.pathname, ref, utm, gclid: q.has("gclid") || q.has("gbraid") || q.has("wbraid") || undefined, fbclid: q.has("fbclid") || undefined, navstev, stranky: [], akce: [] };
}

function uzavriStranku(c: Cesta) {
  if (!c.ted) return;
  c.stranky.push({ p: c.ted.p, s: Math.max(0, Math.round((Date.now() - c.ted.t) / 1000)) });
  if (c.stranky.length > MAX_STRANEK) c.stranky.splice(0, c.stranky.length - MAX_STRANEK);
  c.ted = undefined;
}

/* volá se při každém zobrazení stránky (i při přechodu uvnitř webu) */
export function stranka(p: string) {
  if (!ma()) return;
  const c = cti() ?? zacni();
  if (c.ted?.p === p) return;
  uzavriStranku(c);
  c.ted = { p, t: Date.now() };
  uloz(c);
}

/* akce důležité pro obchod: návrhář, výkres, telefon, e-mail */
export function akce(text: string) {
  if (!ma()) return;
  const c = cti() ?? zacni();
  const posledni = c.akce[c.akce.length - 1] ?? "";
  if (posledni === text) return;
  // další změna v návrháři přepíše předchozí záznam návrháře (zajímá nás výsledný rozměr)
  if (text.startsWith("Návrhář:") && posledni.startsWith("Návrhář:")) c.akce.pop();
  c.akce.push(text.slice(0, 120));
  if (c.akce.length > MAX_AKCI) c.akce.splice(0, c.akce.length - MAX_AKCI);
  uloz(c);
}

/* stav k odeslání s poptávkou (aktuální stránka se započítá do teď) */
export function cestaKOdeslani(): Cesta | null {
  if (!ma()) return null;
  const c = cti();
  if (!c) return null;
  const kopie: Cesta = JSON.parse(JSON.stringify(c));
  uzavriStranku(kopie);
  return kopie;
}

/* Zdroj lidsky. Stejná pravidla má funkce /api/lead (netlify/functions/lead.mjs), držet v souladu. */
export function zdrojLidsky(c: Pick<Cesta, "utm" | "ref" | "gclid" | "fbclid"> | null): string {
  if (!c) return "Neznámý";
  const s = (c.utm?.source ?? "").toLowerCase(), m = (c.utm?.medium ?? "").toLowerCase(), r = (c.ref ?? "").toLowerCase();
  const placene = /cpc|ppc|paid|ads|reklama/.test(m);
  if (c.gclid || (s.includes("google") && placene)) return "Google reklama";
  if (s.includes("sklik") || (s.includes("seznam") && placene)) return "Seznam reklama";
  if (s.includes("instagram") || s === "ig" || r.includes("instagram.")) return placene ? "Instagram reklama" : "Instagram";
  if (s.includes("facebook") || s === "fb" || c.fbclid || r.includes("facebook.")) return placene ? "Facebook reklama" : "Facebook";
  if (s.includes("linkedin") || r.includes("linkedin.")) return "LinkedIn";
  if (/chatgpt|openai|perplexity|gemini|copilot|claude/.test(s)) return "AI asistent";
  if (s.includes("firmy.cz")) return "Firmy.cz";
  if (s.includes("mapy.cz") || s.includes("mapy.com")) return "Mapy.cz";
  if (s) return `Kampaň: ${c.utm.source}`;
  if (/(^|\.)google\./.test(r)) return "Google vyhledávání";
  if (r.includes("firmy.cz")) return "Firmy.cz";
  if (r.includes("mapy.cz") || r.includes("mapy.com")) return "Mapy.cz";
  if (r.includes("seznam.cz")) return "Seznam vyhledávání";
  if (r.includes("bing.") || r.includes("duckduckgo.")) return "Bing";
  if (/chatgpt|openai|perplexity|gemini|copilot|claude\.ai/.test(r)) return "AI asistent";
  if (r) return `Jiný web: ${r}`;
  return "Přímo";
}
