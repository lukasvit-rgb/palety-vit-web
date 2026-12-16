// netlify/functions/lead.mjs — příjem kontaktu z landingu magnetu do GoHighLevel.
//
// Vystaví se jako POST /api/lead (viz netlify.toml níže v komentáři). Stránka
// je statická, proto NIKDY nevolá CRM přímo z prohlížeče: klíč patří sem, do
// prostředí funkce, ne do HTML.
//
//   Klíč NIKDY nepředávej argumentem příkazu (zůstal by v historii procesů).
//   Klient ho vloží do Control Centra, publisher ho propíše do prostředí webu:
//   Příkazy ber z načteného netlify-publisher skillu a volej je přes
//   python3 <publisherBaseDir>/scripts/netlify_publish.py env-set …
//   Povinné klíče: GHL_API_KEY, GHL_LOCATION_ID, LEAD_GUARD_SECRET.
//   Volitelné: MAGNET_TAG, MAGNET_SOURCE, SOUHLAS_FIELD_ID, GHL_TIMEOUT_MS — viz
//   `15-lead-magnet-pages.md` (tabulka obsahuje význam i default každé proměnné).
//
// V netlify.toml:
//   [functions]
//     directory = "netlify/functions"
//   [[redirects]]
//     from = "/api/lead"
//     to = "/.netlify/functions/lead"
//     status = 200
//
// Ověřeno naživo 7. 8. 2026 proti GHL v2.0.

import { getStore } from "@netlify/blobs";
import { createHmac, randomUUID } from "node:crypto";
import { zpracujPoptavku } from "../lib/poptavka-ai.mjs";
import { zapisDoPaletaku, paletakZapnuto } from "../lib/paletak.mjs";

const GHL = "https://services.leadconnectorhq.com";
const OKNO_S = 10 * 60;
const LIMIT_NA_IP = 10;
const IDEMPOTENCE_S = 10 * 60;
const LEASE_S = 60;
const NEURCITY_VYSLEDEK_S = 24 * 60 * 60;
const POCET_STRID = 32;
const MAX_IDENTIT_NA_STRIDU = 64;
const POKUSU_O_ZAPIS = 5;

const ochranaStore = () => getStore({ name: "lead-ochrana", consistency: "strong" });

function konfigurace() {
  const chybi = ["GHL_API_KEY", "GHL_LOCATION_ID", "LEAD_GUARD_SECRET"]
    .filter((k) => !process.env[k]);
  if (chybi.length || process.env.LEAD_GUARD_SECRET.length < 32)
    throw new Error("neúplná konfigurace lead endpointu");
}

function timeoutMs() {
  const zadano = Number.parseInt(process.env.GHL_TIMEOUT_MS ?? "8000", 10);
  return Number.isFinite(zadano) ? Math.min(15_000, Math.max(250, zadano)) : 8_000;
}

// Bez plného prohlížečového User-Agenta vrací Cloudflare 403 „Error 1010".
// Vypadá to jako špatný klíč, ale není — nezkracovat.
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

async function ghl(cesta, telo) {
  const odpoved = await fetch(GHL + cesta, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GHL_API_KEY}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
    body: JSON.stringify(telo),
    signal: AbortSignal.timeout(timeoutMs()),
  });
  const data = await odpoved.json().catch(() => ({}));
  if (!odpoved.ok) {
    // Do odpovědi klientovi ani do logu nejde tělo chyby — nese e-maily,
    // telefony i kusy klíče. Logujeme jen stav a cestu.
    console.error("[lead] GHL selhalo", cesta, odpoved.status);
    throw new Error(`GHL ${odpoved.status}`);
  }
  return data;
}

/** Vyhledá kontakt podle e-mailu. Vrací objekt kontaktu, nebo null.
 *  Čtení, ne zápis — proto GET a ne `upsert`. */
async function najdiKontakt(email) {
  const url = new URL(GHL + "/contacts/search/duplicate");
  url.searchParams.set("locationId", process.env.GHL_LOCATION_ID ?? "");
  url.searchParams.set("email", email);
  const odpoved = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.GHL_API_KEY}`,
      Version: "2021-07-28",
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
    signal: AbortSignal.timeout(timeoutMs()),
  });
  if (odpoved.status === 404) return null;
  if (!odpoved.ok) {
    console.error("[lead] GHL hledání selhalo", odpoved.status);
    throw new Error(`GHL ${odpoved.status}`);
  }
  const data = await odpoved.json().catch(() => ({}));
  return data?.contact ?? null;
}

/* ── cesta poptávky (Lukáš 10. 12. 2026): odkud člověk přišel a co na webu dělal ──
   Posílá ji prohlížeč jen s odeslanou poptávkou (src/lib/cesta.ts). Do AI CRM jde jako
   štítek zdroje a poznámka u kontaktu. Pravidla zdroje drží v souladu se zdrojLidsky v src/lib/cesta.ts. */
const text = (v, max) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

function cistCestu(c) {
  if (!c || typeof c !== "object") return null;
  const utm = {};
  for (const k of ["source", "medium", "campaign", "term", "content"]) if (c.utm?.[k]) utm[k] = text(c.utm[k], 80);
  const stranky = Array.isArray(c.stranky) ? c.stranky.slice(-20).map((x) => ({ p: text(x?.p, 120), s: Math.max(0, Math.min(86400, Number(x?.s) || 0)) })).filter((x) => x.p.startsWith("/")) : [];
  const akce = Array.isArray(c.akce) ? c.akce.slice(-12).map((a) => text(a, 120)).filter(Boolean) : [];
  const t0 = Number(c.t0);
  return {
    t0: Number.isFinite(t0) && Math.abs(Date.now() - t0) < 7 * 86400e3 ? t0 : null,
    vstup: text(c.vstup, 120), ref: text(c.ref, 80).toLowerCase(), utm,
    gclid: c.gclid === true, fbclid: c.fbclid === true,
    navstev: Number.isInteger(c.navstev) && c.navstev > 0 && c.navstev < 10000 ? c.navstev : null,
    stranky, akce,
  };
}

function zdrojLidsky(c) {
  if (!c) return "Neznámý";
  const s = (c.utm.source ?? "").toLowerCase(), m = (c.utm.medium ?? "").toLowerCase(), r = c.ref;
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

/* štítek pro filtr v CRM: zdroj-google-reklama, zdroj-instagram, zdroj-primo, zdroj-jiny-web… */
function stitekZdroje(zdroj) {
  const z = zdroj.startsWith("Jiný web") ? "jiny web" : zdroj.startsWith("Kampaň") ? "kampan" : zdroj;
  return "zdroj-" + z.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const TYPY = { prodej: "poptávka prodej palet", vykup: "poptávka výkup palet", ohradky: "poptávka ohrádky", vykres: "výkres z návrháře palet", navrhar: "poptávka z návrháře palet" };
const cas = (ms) => new Intl.DateTimeFormat("cs-CZ", { timeZone: "Europe/Prague", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(ms));
const trvani = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function poznamka({ cesta, zdroj, typ, poptavka, firma }) {
  const r = [];
  const kampan = cesta?.utm.campaign ? ` (kampaň ${cesta.utm.campaign})` : "";
  const kdy = cesta?.t0 ? cas(cesta.t0) : cas(Date.now());
  r.push(`Web: přišel ${kdy}, zdroj ${zdroj}${kampan}${cesta?.vstup ? `, vstup ${cesta.vstup}` : ""}${cesta?.navstev ? `, ${cesta.navstev}. návštěva` : ""}.`);
  if (cesta?.stranky.length) r.push(`Prošel: ${cesta.stranky.map((x) => `${x.p} ${trvani(x.s)}`).join(" → ")}`);
  if (cesta?.akce.length) r.push(`Na webu: ${cesta.akce.join("; ")}.`);
  r.push(`Odeslal: ${TYPY[typ] ?? "poptávka"}${firma ? ` (${firma})` : ""}.`);
  if (poptavka) r.push(`Poptávka: ${poptavka}`);
  if (cesta?.utm.source || cesta?.utm.medium) r.push(`UTM: ${Object.entries(cesta.utm).map(([k, v]) => `${k}=${v}`).join(", ")}`);
  return r.join("\n");
}

/* ── potvrzovací e-mail (Lukáš 11. 12. 2026): oslovení v 5. pádě a shrnutí poptávky ──
   Ukládá se do vlastních polí kontaktu podle klíče; e-mail z AI CRM je vkládá jako {{contact.osloveni}}
   a {{contact.shrnuti_poptavky}}. Když si skloňováním nejsme jistí, oslovení je jen „Dobrý den,“. */
// ID polí v AI CRM (Oslovení = {{contact.osloveni}}, Shrnutí poptávky = {{contact.shrnuti_poptavky}}); podle klíče CRM nezapisovalo
const ID_OSLOVENI = "iyWdlca9gTJo37NBxASW", ID_SHRNUTI = "BITyjCVYsvnn9bkT0Qya";
const OSLOVENI_OBECNE = "Dobrý den,";

/* „roman julínek“ → „Roman Julínek“; jména psaná normálně nechá být */
function velkaPismena(s) {
  if (!s || s !== s.toLowerCase() && s !== s.toUpperCase()) return s;
  return s.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
}

const CESKE_DOMENY = /\.(cz|sk|com|eu|net|org|info|biz)$/i;
const MEKKE = /[žščřcjťďň]$/;

/* 5. pád příjmení u muže; null = nejisté, raději obecné oslovení */
function vokativMuz(p) {
  const m = p.toLowerCase();
  if (/(ý|í|é|o|u|e|ě|i|y|ec|el)$/.test(m)) return /(ý|í)$/.test(m) ? p : null; // Novotný, Krejčí beze změny; Němec, Havel… radši ne
  if (/ek$/.test(m)) return p.slice(0, -2) + "ku";                // Julínek → Julínku
  if (/a$/.test(m)) return p.slice(0, -1) + "o";                  // Svoboda → Svobodo
  if (/(k|h|g|ch)$/.test(m)) return p + "u";                      // Novák → Nováku
  if (MEKKE.test(m)) return p + "i";                              // Kovář → Kováři, Bartoš → Bartoši
  if (/[bcdfghjklmnpqstvwz]r$/.test(m)) return p.slice(0, -1) + "ře"; // Petr → Petře
  if (/[dtnlrmpbvszf]$/.test(m)) return p + "e";                  // Navrátil → Navrátile, Kocián → Kociáne
  return null;
}

function osloveni(krestni, prijmeni, email) {
  if (!krestni || !prijmeni || prijmeni.includes(" ")) return OSLOVENI_OBECNE;
  if (!/^\p{L}[\p{L}-]+$/u.test(prijmeni) || !/^\p{L}+$/u.test(krestni)) return OSLOVENI_OBECNE;
  if (!CESKE_DOMENY.test(email.split("@")[1] ?? "")) return OSLOVENI_OBECNE; // cizinec: česky neskloňovat
  const P = velkaPismena(prijmeni);
  if (/á$/i.test(P)) return `Dobrý den, paní ${P},`;               // Nováková, Šejnohová
  if (/[ae]$/i.test(krestni)) return OSLOVENI_OBECNE;              // žena s mužským příjmením, nebo Nikola, Saša…
  const v = vokativMuz(P);
  return v ? `Dobrý den, pane ${v},` : OSLOVENI_OBECNE;
}

/* „20 ks Čtvercová paleta 1000 × 1000, dodat do Horažďovic, pravidelně“ */
function shrnuti({ typ, palety, misto, frekvence, poptavka }) {
  const kde = misto ? (typ === "vykup" ? `místo nakládky: ${misto}` : `místo dodání: ${misto}`) : "";
  const s = [palety, kde, frekvence.toLowerCase()].filter(Boolean).join(", ");
  return (s || poptavka || "").slice(0, 250);
}

/* PUT s vlastními poli; ostatní údaje kontaktu nemění */
async function ulozPole(id, pole) {
  try {
    const odpoved = await fetch(GHL + `/contacts/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${process.env.GHL_API_KEY}`, Version: "2021-07-28",
        "Content-Type": "application/json", Accept: "application/json", "User-Agent": USER_AGENT,
      },
      body: JSON.stringify({ customFields: pole }),
      signal: AbortSignal.timeout(timeoutMs()),
    });
    if (!odpoved.ok) console.error("[lead] pole se neuložila", odpoved.status);
  } catch (e) { console.error("[lead] pole se neuložila:", e?.message ?? "chyba"); }
}

/* Štítek typu poptávky nejdřív sundat, ať automatika v CRM poběží i u zákazníka, který už poptával
   (spouštěč „štítek přidán“ jinak u známého kontaktu nezareaguje). */
async function sundejStitek(id, stitek) {
  try {
    await fetch(GHL + `/contacts/${encodeURIComponent(id)}/tags`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${process.env.GHL_API_KEY}`, Version: "2021-07-28",
        "Content-Type": "application/json", Accept: "application/json", "User-Agent": USER_AGENT,
      },
      body: JSON.stringify({ tags: [stitek] }),
      signal: AbortSignal.timeout(timeoutMs()),
    });
  } catch (e) { console.error("[lead] štítek se nesundal:", e?.message ?? "chyba"); }
}

/* Poznámka k vyřízení poptávky; selhání poznámky poptávku nezastaví (je i v e-mailu).
   Vrací ID poznámky (značka poptávky pro Paleťák), nebo null. */
async function pridejPoznamku(id, telo) {
  try { const d = await ghl(`/contacts/${encodeURIComponent(id)}/notes`, { body: telo }); return d?.note?.id ?? d?.id ?? null; }
  catch (e) { console.error("[lead] poznámka se neuložila:", e?.message ?? "chyba"); return null; }
}

/* ── bounded anti-abuse + idempotence v existujících Netlify Blobs ───── */

function identita(typ, hodnota) {
  const digest = createHmac("sha256", process.env.LEAD_GUARD_SECRET)
    .update(`lead\0${typ}\0${hodnota}`).digest("hex");
  const strida = Number.parseInt(digest.slice(0, 8), 16) % POCET_STRID;
  return { digest, klic: `v1/${typ}/${strida}` };
}

async function zmenStridu(id, zmena) {
  const store = ochranaStore();
  for (let i = 0; i < POKUSU_O_ZAPIS; i++) {
    const ted = Math.floor(Date.now() / 1000);
    const nacteno = await store.getWithMetadata(id.klic, { type: "json" });
    const existuje = nacteno?.data != null;
    const polozky = { ...(existuje && nacteno.data?.polozky || {}) };
    for (const [digest, z] of Object.entries(polozky)) {
      if (!z || typeof z.do !== "number" || z.do <= ted) delete polozky[digest];
    }
    const rozhodnuti = zmena(polozky, ted);
    if (!rozhodnuti.zapsat) return rozhodnuti.vysledek;
    const podminka = existuje ? { onlyIfMatch: nacteno.etag } : { onlyIfNew: true };
    let vysledek;
    try {
      vysledek = await store.setJSON(id.klic, { verze: 1, polozky }, podminka);
    } catch { continue; }
    if (vysledek?.modified) return rozhodnuti.vysledek;
  }
  return { stav: "blok" }; // konflikt nebo výpadek guardu nesmí ochranu otevřít
}

async function povolIp(ip) {
  const id = identita("ip", ip);
  return zmenStridu(id, (polozky, ted) => {
    const z = polozky[id.digest];
    if (z?.n >= LIMIT_NA_IP) return { zapsat: false, vysledek: { stav: "blok", za: z.do - ted } };
    if (!z && Object.keys(polozky).length >= MAX_IDENTIT_NA_STRIDU)
      return { zapsat: false, vysledek: { stav: "blok", za: OKNO_S } };
    polozky[id.digest] = { n: (z?.n ?? 0) + 1, do: z?.do ?? ted + OKNO_S };
    return { zapsat: true, vysledek: { stav: "ok" } };
  });
}

async function zaberOdeslani(email) {
  const id = identita("odeslani", `${process.env.MAGNET_TAG ?? ""}\0${email}`);
  const vlastnik = randomUUID();
  const vysledek = await zmenStridu(id, (polozky, ted) => {
    const z = polozky[id.digest];
    if (z?.stav === "hotovo")
      return { zapsat: false, vysledek: { stav: "duplikat" } };
    if (z?.stav === "neurcite" || z?.stav === "odesila"
        || (z?.stav === "overuje" && (z.leaseDo ?? 0) <= ted)) {
      polozky[id.digest] = {
        stav: "overuje", vlastnik, leaseDo: ted + LEASE_S,
        do: Math.max(z.do ?? 0, ted + NEURCITY_VYSLEDEK_S),
      };
      return { zapsat: true, vysledek: { stav: "overit", id, vlastnik } };
    }
    if (z)
      return { zapsat: false, vysledek: { stav: "souběh" } };
    if (Object.keys(polozky).length >= MAX_IDENTIT_NA_STRIDU)
      return { zapsat: false, vysledek: { stav: "blok" } };
    polozky[id.digest] = { stav: "bezi", vlastnik, do: ted + LEASE_S };
    return { zapsat: true, vysledek: { stav: "ok", id, vlastnik } };
  });
  return vysledek;
}

/** PŘED prvním remote POSTem přepni krátký lease na durable ambiguous stav. */
async function zacniVzdaleneOdeslani(id, vlastnik) {
  return zmenStridu(id, (polozky, ted) => {
    const z = polozky[id.digest];
    if (!z || z.stav !== "bezi" || z.vlastnik !== vlastnik)
      return { zapsat: false, vysledek: { stav: "stary" } };
    polozky[id.digest] = {
      stav: "odesila", vlastnik, do: ted + NEURCITY_VYSLEDEK_S,
    };
    return { zapsat: true, vysledek: { stav: "ok" } };
  });
}

async function dokoncitOdeslani(id, vlastnik) {
  return zmenStridu(id, (polozky, ted) => {
    const z = polozky[id.digest];
    if (!z || z.vlastnik !== vlastnik
        || !["bezi", "odesila", "overuje"].includes(z.stav))
      return { zapsat: false, vysledek: { stav: "stary" } };
    polozky[id.digest] = { stav: "hotovo", do: ted + IDEMPOTENCE_S };
    return { zapsat: true, vysledek: { stav: "ok" } };
  });
}

async function oznacNeurcityVysledek(id, vlastnik) {
  return zmenStridu(id, (polozky, ted) => {
    const z = polozky[id.digest];
    if (!z || z.vlastnik !== vlastnik
        || !["odesila", "overuje"].includes(z.stav))
      return { zapsat: false, vysledek: { stav: "stary" } };
    polozky[id.digest] = { stav: "neurcite", do: ted + NEURCITY_VYSLEDEK_S };
    return { zapsat: true, vysledek: { stav: "ok" } };
  });
}

async function uvolnitOdeslani(id, vlastnik) {
  return zmenStridu(id, (polozky) => {
    const z = polozky[id.digest];
    if (!z || z.stav !== "bezi" || z.vlastnik !== vlastnik)
      return { zapsat: false, vysledek: { stav: "stary" } };
    delete polozky[id.digest];
    return { zapsat: true, vysledek: { stav: "ok" } };
  });
}

/* Po odpovědi zákazníkovi, na pozadí (Lukáš 16. 12. 2026):
   1) poptávka hned do Paleťáku (netlify/lib/paletak.mjs; bez PALETAK_POPTAVKY_KLIC se nezapisuje),
   2) AI shrnutí (netlify/lib/poptavka-ai.mjs; bez ANTHROPIC_API_KEY se nevolá) jednou, výsledek do CRM i do Paleťáku.
   Značka poptávky = ID poznámky v CRM; Paleťák podle ní nic nezdvojí. Chyba nikdy nic neshodí. */
function naPozadi(context, id, data, proPaletak, idPoznamky) {
  if (!context?.waitUntil) return;
  const zaklad = proPaletak && paletakZapnuto() ? {
    ...proPaletak,
    externi_id: idPoznamky ? `crm-note:${idPoznamky}` : `web:${randomUUID()}`,
    crm_contact_id: id,
    odkaz_crm: `https://app.cliqsales.cz/v2/location/${process.env.GHL_LOCATION_ID}/contacts/detail/${id}`,
  } : null;
  context.waitUntil((async () => {
    if (zaklad) await zapisDoPaletaku(zaklad);
    await zpracujPoptavku(data, {
      poznamka: (t) => pridejPoznamku(id, t),
      stitky: (tags) => ghl(`/contacts/${encodeURIComponent(id)}/tags`, { tags }).catch(() => {}),
      // celá data znovu: kdyby první zápis neprošel, poptávka se založí i se shrnutím
      paletak: zaklad ? (ai) => zapisDoPaletaku({ ...zaklad, ai }) : null,
    });
  })());
}

/* Co jde do Paleťáku: kontakt pro obchod, obsah poptávky, odkud přišel. Jen poptávky (s typem nebo textem). */
function poptavkaProPaletak({ typ, telo, firma, jmeno, email, telefon, zdroj, cesta }) {
  const palety = text(telo.palety, 200), misto = text(telo.misto, 80), frekvence = text(telo.frekvence, 40);
  const poptavka = text(telo.poptavka, 2000);
  if (!typ && !poptavka && !palety) return null;
  return {
    druh: typ === "vykup" ? "vykup" : "prodej",
    firma, kontakt: jmeno, email, telefon, ico: text(telo.ico, 20),
    co: [["ohradky", "vykres", "navrhar"].includes(typ) ? TYPY[typ] : null, palety, frekvence,
      misto ? (typ === "vykup" ? `nakládka: ${misto}` : `místo: ${misto}`) : null].filter(Boolean).join(" · "),
    poznamka: poptavka,
    kanal: stitekZdroje(zdroj).slice("zdroj-".length).replace(/-/g, "_"),
    stranka: text(telo.stranka, 300) || cesta?.stranky.at(-1)?.p || cesta?.vstup || "",
  };
}

export default async function (req, context) {
  if (req.method !== "POST") return json({ chyba: "Podporovaná metoda je POST." }, 405);

  // Tělo se čte jako text kvůli stropu velikosti — bez něj sem jde poslat
  // megabajty a platí to klient ve spotřebě funkcí.
  let telo;
  try {
    const surove = await req.text();
    if (surove.length > 12000) return json({ chyba: "Neplatný požadavek." }, 400);
    telo = JSON.parse(surove);
    if (!telo || typeof telo !== "object") throw new Error("nesmysl");
  } catch {
    return json({ chyba: "Neplatný požadavek." }, 400);
  }

  // Past na roboty: pole `web` je ve formuláři skryté a člověk ho nevyplní.
  // Odpovídáme 200, ať si robot nemyslí, že našel filtr — jen nic neuložíme.
  if (String(telo.web ?? "").trim() !== "") return json({ ok: true });

  const email = String(telo.email ?? "").trim().toLowerCase();
  const jmeno = String(telo.jmeno ?? "").trim().slice(0, 120);
  const telefon = String(telo.telefon ?? "").trim().slice(0, 40);
  const cesta = cistCestu(telo.cesta);
  const zdroj = zdrojLidsky(cesta);
  const typ = TYPY[telo.typ] ? telo.typ : "";
  const stitky = [process.env.MAGNET_TAG, stitekZdroje(zdroj), typ && `poptavka-${typ}`].filter(Boolean);
  const textPoznamky = poznamka({ cesta, zdroj, typ, poptavka: text(telo.poptavka, 400), firma: text(telo.firma, 120) });

  if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ chyba: "Zadejte prosím platný e-mail." }, 400);
  }
  if (telo.souhlas !== true) {
    return json({ chyba: "Bez souhlasu se zpracováním údajů to bohužel nejde." }, 400);
  }

  // Starší stránky posílaly „jméno, firma“ v jednom: firmu z jména odřízneme (firma jde zvlášť).
  const firma = text(telo.firma, 120);
  const jenJmeno = velkaPismena(jmeno.split(",")[0].trim());
  const [krestni, ...zbytek] = jenJmeno.split(/\s+/).filter(Boolean);
  const pole = [
    { id: ID_OSLOVENI, field_value: osloveni(krestni, zbytek.join(" "), email) },
    { id: ID_SHRNUTI, field_value: shrnuti({
      typ, palety: text(telo.palety, 200), misto: text(telo.misto, 80),
      frekvence: text(telo.frekvence, 40), poptavka: text(telo.poptavka, 250),
    }) },
  ];
  // Pro AI jen obsah poptávky, oslovení a firma; e-mail ani telefon ne.
  const proAI = {
    typ, firma, zdroj, osloveni: pole[0].field_value,
    palety: text(telo.palety, 200), misto: text(telo.misto, 80),
    frekvence: text(telo.frekvence, 40), poptavka: text(telo.poptavka, 400),
  };
  const proPaletak = poptavkaProPaletak({ typ, telo, firma, jmeno: jenJmeno, email, telefon, zdroj, cesta });
  try { konfigurace(); }
  catch {
    console.error("[lead] chybí povinná konfigurace");
    return json({ chyba: "Formulář teď není dostupný. Zkuste to prosím později." }, 503);
  }

  // Hlavičku nastavuje Netlify; x-forwarded-for je podvrhnutelné. Pevně
  // shardované úložiště omezuje počet Blobů i aktivních identit.
  const ip = req.headers.get("x-nf-client-connection-ip") || "nezname";
  const limit = await povolIp(ip);
  if (limit.stav !== "ok")
    return json({ chyba: "Příliš mnoho pokusů. Zkuste to prosím později." }, 429);

  // Krátký CAS lease zavře race lookup → create. Těsně před remote POSTem se
  // přepne na durable stav: timeout/kill pak vede jen k read-only reconcile,
  // nikdy k druhému create naslepo.
  const zabrano = await zaberOdeslani(email);
  if (zabrano.stav === "duplikat") return json({ ok: true });
  if (zabrano.stav === "souběh")
    return json({ chyba: "Požadavek se právě zpracovává. Počkejte prosím." }, 409);
  if (!["ok", "overit"].includes(zabrano.stav))
    return json({ chyba: "Příliš mnoho souběžných požadavků. Zkuste to prosím později." }, 429);

  if (zabrano.stav === "overit") {
    try {
      // Předchozí POST mohl u poskytovatele uspět a jen ztratit odpověď.
      // Proto už NIKDY znovu nezakládej; pouze hledej a případně doplň tag.
      const nalezeny = await najdiKontakt(email);
      if (!nalezeny) {
        await oznacNeurcityVysledek(zabrano.id, zabrano.vlastnik);
        return json({
          chyba: "Předchozí odeslání ještě ověřujeme. Zkuste to prosím později; kontakt znovu nezakládáme.",
        }, 503);
      }
      await ghl(`/contacts/${encodeURIComponent(nalezeny.id)}/tags`, { tags: stitky });
      const dokonceno = await dokoncitOdeslani(zabrano.id, zabrano.vlastnik);
      if (dokonceno.stav !== "ok") throw new Error("zastaralý reconcile lease");
      return json({ ok: true });
    } catch (err) {
      await oznacNeurcityVysledek(zabrano.id, zabrano.vlastnik);
      console.error("[lead] ověření neurčitého výsledku selhalo:", err?.message ?? "neznámá chyba");
      return json({
        chyba: "Předchozí odeslání ještě ověřujeme. Zkuste to prosím později; kontakt znovu nezakládáme.",
      }, 503);
    }
  }

  let vzdalenaMutaceZajistena = false;
  try {
    // 1) NEJDŘÍV se podíváme, jestli kontakt existuje.
    //    🛑 `upsert` u existujícího kontaktu PŘEPÍŠE profil (jméno, telefon,
    //    zdroj) podle nastavení duplicit v location. Magnet nesmí přepsat
    //    data, která o zákazníkovi klient už má — proto lookup, ne upsert.
    const nalezeny = await najdiKontakt(email);

    if (nalezeny) {
      // Existující kontakt: štítky a poznámka s cestou poptávky. Profil zůstává nedotčený.
      const pripraveno = await zacniVzdaleneOdeslani(zabrano.id, zabrano.vlastnik);
      if (pripraveno.stav !== "ok") throw new Error("zastaralý idempotency lease");
      vzdalenaMutaceZajistena = true;
      // Ruční oslovení u známého kontaktu necháme; shrnutí je vždy k nové poptávce.
      const maOsloveni = (nalezeny.customFields ?? []).some((f) => f?.id === ID_OSLOVENI && String(f.value ?? "").trim());
      await ulozPole(nalezeny.id, maOsloveni ? pole.filter((p) => p.id !== ID_OSLOVENI) : pole);
      if (typ) await sundejStitek(nalezeny.id, `poptavka-${typ}`);
      await ghl(`/contacts/${encodeURIComponent(nalezeny.id)}/tags`, { tags: stitky });
      const idPoznamky = await pridejPoznamku(nalezeny.id, textPoznamky);
      const dokonceno = await dokoncitOdeslani(zabrano.id, zabrano.vlastnik);
      if (dokonceno.stav !== "ok") throw new Error("idempotency stav se nepodařilo dokončit");
      naPozadi(context, nalezeny.id, proAI, proPaletak, idPoznamky);
      return json({ ok: true });
    }

    // 2) Nový kontakt — teprve tady zakládáme profil.
    const pripraveno = await zacniVzdaleneOdeslani(zabrano.id, zabrano.vlastnik);
    if (pripraveno.stav !== "ok") throw new Error("zastaralý idempotency lease");
    vzdalenaMutaceZajistena = true;
    const { contact } = await ghl("/contacts/", {
      locationId: process.env.GHL_LOCATION_ID,
      email,
      firstName: krestni ?? "",
      lastName: zbytek.join(" "),
      ...(firma ? { companyName: firma } : {}),
      ...(telefon ? { phone: telefon } : {}),
      source: `${process.env.MAGNET_SOURCE ?? "lead magnet"} · ${zdroj}`.slice(0, 100),
      // Doklad souhlasu. `fieldValue` je aktuální tvar, `field_value` je
      // zastaralý. Pole musí v location existovat, jinak je vynech.
      ...(process.env.SOUHLAS_FIELD_ID ? {
        customFields: [{
          id: process.env.SOUHLAS_FIELD_ID,
          fieldValue: new Date().toISOString(),
        }],
      } : {}),
    });

    // 3) Oslovení a shrnutí pro potvrzovací e-mail zvlášť (chyba v nich nesmí shodit založení kontaktu),
    //    pak štítky — `tags` v těle by přepsaly celé pole. Nakonec poznámka s cestou.
    await ulozPole(contact.id, pole);
    await ghl(`/contacts/${encodeURIComponent(contact.id)}/tags`, { tags: stitky });
    const idPoznamky = await pridejPoznamku(contact.id, textPoznamky);

    const dokonceno = await dokoncitOdeslani(zabrano.id, zabrano.vlastnik);
    if (dokonceno.stav !== "ok") throw new Error("idempotency stav se nepodařilo dokončit");
    naPozadi(context, contact.id, proAI, proPaletak, idPoznamky);
    return json({ ok: true });
  } catch (err) {
    if (vzdalenaMutaceZajistena)
      await oznacNeurcityVysledek(zabrano.id, zabrano.vlastnik);
    else
      await uvolnitOdeslani(zabrano.id, zabrano.vlastnik);
    // Jen typ chyby, nikdy tělo požadavku — obsahuje osobní údaje.
    console.error("[lead] neúspěch:", err?.message ?? "neznámá chyba");
    return json({ chyba: "Kontakt se nepodařilo uložit. Zkuste to prosím znovu." }, 502);
  }
}

/* --- Strana prohlížeče (do stránky, ne sem) ---------------------------------

const formular = document.querySelector("#magnet-form");
const hlaska = document.querySelector("#magnet-chyba");

formular.addEventListener("submit", async (e) => {
  e.preventDefault();
  const tlacitko = formular.querySelector("button[type=submit]");
  const puvodni = tlacitko.textContent;

  hlaska.textContent = "";
  tlacitko.disabled = true;                 // ať se to neodešle dvakrát
  tlacitko.textContent = "Odesílám…";

  try {
    const data = Object.fromEntries(new FormData(formular));
    const odpoved = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, souhlas: formular.souhlas.checked }),
    });
    const vysledek = await odpoved.json();
    if (!odpoved.ok) throw new Error(vysledek.chyba);
    window.location.href = "dekujeme/";     // až PO úspěchu, nikdy dřív
  } catch (err) {
    hlaska.textContent = err.message || "Něco se nepovedlo. Zkuste to prosím znovu.";
    tlacitko.disabled = false;
    tlacitko.textContent = puvodni;
  }
});

--------------------------------------------------------------------------- */
