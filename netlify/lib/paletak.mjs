// netlify/lib/paletak.mjs — zápis poptávky z webu do Paleťáku (interní aplikace, Obchod). Lukáš 16. 12. 2026.
//
// Volá ho lead.mjs AŽ PO uložení kontaktu do CRM, přes context.waitUntil: zákazník nečeká
// a chyba Paleťáku nikdy neshodí poptávku ani zápis do CRM.
//
// Zapisuje přes databázovou funkci uloz_poptavku_z_webu (migrace 76) s vlastním klíčem. Ten klíč umí jen
// založit poptávku a doplnit k ní AI shrnutí; nic nečte ani nemaže. Žádný hlavní klíč databáze tu není.
//
// Nastavení prostředí na Netlify (zakládá Lukáš):
//   PALETAK_POPTAVKY_KLIC   tajný klíč pro zápis (otisk je v Paleťáku v tajne_otisky, klic 'web_poptavky').
//                           Bez klíče se do Paleťáku nezapisuje (vypínač = smazat klíč).
//   PALETAK_URL             adresa databáze Paleťáku; výchozí je zkušební projekt, při ostrém startu změnit.
//   PALETAK_VEREJNY_KLIC    veřejný klíč aplikace (smí být vidět); výchozí je ten zkušební.

const URL_VYCHOZI = "https://ihgvnzbshedgsueysnzc.supabase.co";
const VEREJNY_VYCHOZI = "sb_publishable_s0hVdj683Z-vvizsOsQu2w_VKgY5pCh";

export const paletakZapnuto = () => Boolean(process.env.PALETAK_POPTAVKY_KLIC);

/** Pošle poptávku (případně s AI shrnutím v `ai`) do Paleťáku. Nikdy nehází; vrací výsledek, nebo null. */
export async function zapisDoPaletaku(data) {
  if (!paletakZapnuto()) return null;
  const verejny = process.env.PALETAK_VEREJNY_KLIC || VEREJNY_VYCHOZI;
  try {
    const odpoved = await fetch(`${process.env.PALETAK_URL || URL_VYCHOZI}/rest/v1/rpc/uloz_poptavku_z_webu`, {
      method: "POST",
      headers: { apikey: verejny, Authorization: `Bearer ${verejny}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_klic: process.env.PALETAK_POPTAVKY_KLIC, p_data: data }),
      signal: AbortSignal.timeout(8000),
    });
    // Do logu jen stav, nikdy tělo (nese osobní údaje).
    if (!odpoved.ok) { console.error("[paletak] zápis selhal", odpoved.status); return null; }
    const v = await odpoved.json().catch(() => null);
    console.log("[paletak]", v?.vysledek ?? "?");
    return v;
  } catch (e) {
    console.error("[paletak] chyba:", e?.name ?? "neznámá");
    return null;
  }
}
