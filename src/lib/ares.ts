/* Dohledání firmy podle IČO ve veřejném rejstříku ARES (Ministerstvo financí). API povoluje volání přímo z prohlížeče.
   Použití: technický list palety z návrháře (zákazník zadá IČO, doplní se název a sídlo). */

export type Firma = { firma: string; sidlo: string; dic?: string };

export const icoPlatne = (ico: string) => {
  if (!/^\d{8}$/.test(ico)) return false;
  const c = ico.split("").map(Number);
  const s = c.slice(0, 7).reduce((a, d, i) => a + d * (8 - i), 0);
  const k = (11 - (s % 11)) % 10;
  return k === c[7];
};

export async function najdiFirmu(ico: string): Promise<Firma | null> {
  if (!icoPlatne(ico)) return null;
  const r = await fetch(`https://ares.gov.cz/ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty/${ico}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) return null;
  const d = await r.json();
  if (!d?.obchodniJmeno) return null;
  return { firma: d.obchodniJmeno, sidlo: d.sidlo?.textovaAdresa ?? "", dic: d.dic };
}
