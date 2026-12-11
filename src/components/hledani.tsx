"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, Phone, ArrowRight } from "lucide-react";
import { B } from "@/lib/base";
import { udalost } from "@/components/mereni";

/* Vyhledávání na webu. Rejstřík stránek (hledani.json) vyrábí nastroje/hledani-index.mjs po sestavení
   a načte se až při prvním otevření. Hledá bez diakritiky a podle začátku slova, takže „paleta“ najde
   i „palety“ a „paletu“. Synonyma doplňují slova, kterými lidi hledají jinak, než je napsáno na webu. */

type Stranka = { u: string; t: string; d: string; h: string[]; x: string };
type Pripravena = Stranka & { nu: string; nt: string; nd: string; nh: string; nx: string };

const BEZ_VYZNAMU = new Set("a i v ve na s se z ze do pro je jak co kde kdy mate mam chci nejaky nejake jsou u o k od po za by to ten ta".split(" "));
const SYNONYMA: Record<string, string[]> = {
  eur: ["europal", "epal"], euro: ["europal", "epal"], europaleta: ["eur"], europalety: ["eur"], epal: ["eur"],
  ohradka: ["nastav"], ohradky: ["nastav"], nastavec: ["ohrad"], nastavce: ["ohrad"], bedna: ["ohrad"],
  vykup: ["vykoup", "prodat"], prodat: ["vykup"], odkup: ["vykup"], zbavit: ["vykup", "odvez"],
  cena: ["cen"], cenik: ["cen"], kolik: ["cen"], stoji: ["cen"],
  doprava: ["dovez", "dovoz", "doprav"], dovoz: ["doprav", "dovez"], kamion: ["kamion"],
  prace: ["prace", "oprav"], brigada: ["prace"], zamestnani: ["prace"],
  mira: ["zakazk", "atyp"], miru: ["zakazk", "atyp"], atypicka: ["atyp", "zakazk"], vyroba: ["vyrob", "zakazk"],
  oprava: ["oprav"], rozbite: ["poskoz", "oprav"], poskozene: ["oprav", "poskoz"],
  rozmer: ["rozmer"], rozmery: ["rozmer"], nosnost: ["nosnost"], fumigace: ["ispm"], export: ["ispm"],
};

const norm = (s: string) => {
  let o = "";
  for (const c of s) o += (c.normalize("NFD")[0] ?? c).toLowerCase();
  return o.replace(/(\d\s*)x(?=\s*\d)/g, "$1 ").replace(/[^a-z0-9]/g, " "); // 1200x1000 = 1200 × 1000
};
const kmen = (t: string) => (/^\d+$/.test(t) ? t : t.length > 5 ? t.slice(0, t.length - 2) : t.length > 3 ? t.slice(0, t.length - 1) : t);

function dotaz(q: string) {
  return norm(q)
    .split(/\s+/)
    .filter((t) => t.length > 1 && !BEZ_VYZNAMU.has(t))
    .map((t) => [kmen(t), ...(SYNONYMA[t] ?? [])]);
}

/* slovo v textu začíná některým z kmenů (hledá se na hranici slova) */
const najdi = (text: string, kmeny: string[]) => {
  for (const k of kmeny) {
    const i = (" " + text).indexOf(" " + k);
    if (i >= 0) return i;
  }
  return -1;
};

function vyhledej(stranky: Pripravena[], q: string) {
  const slova = dotaz(q);
  if (!slova.length) return [];
  return stranky
    .map((s) => {
      let shod = 0, skore = 0;
      for (const k of slova) {
        const v = (najdi(s.nu, k) >= 0 ? 6 : 0) + (najdi(s.nt, k) >= 0 ? 8 : 0) + (najdi(s.nh, k) >= 0 ? 3 : 0) + (najdi(s.nd, k) >= 0 ? 2 : 0) + (najdi(s.nx, k) >= 0 ? 1 : 0);
        if (v) { shod++; skore += v; }
      }
      return { s, shod, skore: skore - s.u.split("/").length * 0.1 };
    })
    .filter((r) => r.shod === slova.length || (slova.length > 2 && r.shod >= slova.length - 1))
    .sort((a, b) => b.shod - a.shod || b.skore - a.skore)
    .slice(0, 8)
    .map((r) => ({ ...r.s, ukazka: ukazka(r.s, slova) }));
}

/* kousek textu kolem prvního nalezeného slova; pozice v normalizovaném textu odpovídají původnímu */
function ukazka(s: Pripravena, slova: string[][]) {
  if (s.d && slova.every((k) => najdi(s.nt, k) >= 0)) return s.d; // celé v nadpisu: stačí popis stránky
  let i = -1;
  for (const k of slova) { const j = najdi(s.nx, k); if (j >= 0 && (i < 0 || j < i)) i = j; }
  if (i < 0) return s.d;
  const od = Math.max(0, s.x.lastIndexOf(" ", Math.max(0, i - 60)) + 1);
  const kus = s.x.slice(od, od + 170);
  return (od > 0 ? "… " : "") + kus.slice(0, kus.lastIndexOf(" ") > 120 ? kus.lastIndexOf(" ") : undefined) + " …";
}

const RYCHLE = [
  { t: "EUR palety", q: "eur palety" },
  { t: "Výkup palet", q: "výkup" },
  { t: "Ohrádky", q: "ohrádky" },
  { t: "Paleta na míru", q: "na míru" },
  { t: "Rozměry palet", q: "rozměry" },
  { t: "Doprava", q: "doprava" },
];

/* zkratka: klávesa / nebo Cmd+K otevře hledání (jen u jedné instance, v hlavičce pro počítač) */
export function Hledani({ tmave = true, zkratka = false }: { tmave?: boolean; zkratka?: boolean }) {
  const [otevreno, setOtevreno] = useState(false);
  const [q, setQ] = useState("");
  const [data, setData] = useState<Pripravena[] | null>(null);
  const [chyba, setChyba] = useState(false);
  const pole = useRef<HTMLInputElement>(null);
  const tlacitko = useRef<HTMLButtonElement>(null);
  const hledano = useRef("");

  useEffect(() => {
    if (!zkratka) return;
    const klavesa = (e: KeyboardEvent) => {
      const v = e.target as HTMLElement;
      const piseSe = v.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(v.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !piseSe)) { e.preventDefault(); setOtevreno(true); }
    };
    window.addEventListener("keydown", klavesa);
    return () => window.removeEventListener("keydown", klavesa);
  }, [zkratka]);

  /* průvodce (bublina) umí otevřít hledání; otevře se ta lupa, která je zrovna vidět */
  useEffect(() => {
    const otevri = () => { if (tlacitko.current?.offsetParent) setOtevreno(true); };
    window.addEventListener("pv-hledani", otevri);
    return () => window.removeEventListener("pv-hledani", otevri);
  }, []);

  useEffect(() => {
    if (!otevreno) return;
    document.body.style.overflow = "hidden";
    setTimeout(() => pole.current?.focus(), 0);
    if (!data && !chyba) {
      fetch(B + "/hledani.json")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d: Stranka[]) => setData(d.map((s) => ({ ...s, nu: norm(s.u), nt: norm(s.t), nd: norm(s.d), nh: norm(s.h.join(" ")), nx: norm(s.x) }))))
        .catch(() => setChyba(true));
    }
    const esc = (e: KeyboardEvent) => e.key === "Escape" && zavrit();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otevreno]);

  const vysledky = useMemo(() => (data ? vyhledej(data, q) : []), [data, q]);

  function zapsat(pocet: number) {
    const t = q.trim();
    if (t.length > 1 && t !== hledano.current) { hledano.current = t; void udalost("search", { search_term: t.slice(0, 100), vysledky: pocet }); }
  }
  function zavrit() { zapsat(vysledky.length); setOtevreno(false); setQ(""); }

  return (
    <>
      <button
        ref={tlacitko}
        type="button"
        onClick={() => setOtevreno(true)}
        aria-label="Hledat na webu"
        title="Hledat na webu (/)"
        className={`p-2 transition-colors ${tmave ? "text-[#e3ddd3] hover:text-white" : "text-ink hover:text-grey"}`}
      >
        <Search size={22} strokeWidth={1.75} />
      </button>
      {otevreno && (
        <div className="fixed inset-0 z-[60] bg-ink/60 px-4 pt-4 md:pt-24" onMouseDown={(e) => e.target === e.currentTarget && zavrit()}>
          <div role="dialog" aria-modal="true" aria-label="Hledat na webu" className="mx-auto flex max-h-[calc(100dvh-2rem)] max-w-[680px] flex-col overflow-hidden rounded-[8px] bg-white text-ink md:max-h-[calc(100dvh-12rem)]">
            <form
              className="flex items-center gap-3 border-b border-black/10 px-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (vysledky[0]) { zapsat(vysledky.length); location.href = B + vysledky[0].u; }
              }}
            >
              <Search size={20} strokeWidth={1.75} className="shrink-0 text-grey" aria-hidden="true" />
              <input
                ref={pole}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Co hledáte? Třeba europalety, výkup, ohrádky…"
                aria-label="Hledaný výraz"
                enterKeyHint="search"
                className="h-14 w-full bg-transparent text-[18px] outline-none placeholder:text-grey"
              />
              <button type="button" onClick={zavrit} aria-label="Zavřít hledání" className="shrink-0 p-1 text-grey hover:text-ink">
                <X size={22} strokeWidth={1.75} />
              </button>
            </form>

            <div className="overflow-y-auto px-2 py-2" aria-live="polite">
              {chyba && <p className="px-3 py-4 text-[16px] text-grey">Hledání se teď nenačetlo. Zkuste to prosím znovu, nebo nám zavolejte.</p>}

              {!q.trim() && !chyba && (
                <div className="px-3 py-3">
                  <p className="font-mono text-[13px] text-grey">Lidé často hledají</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {RYCHLE.map((r) => (
                      <button key={r.q} type="button" onClick={() => setQ(r.q)} className="rounded-[3px] border border-black/15 px-3 py-1.5 text-[15px] transition-colors hover:border-ink">
                        {r.t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.trim() && data && vysledky.length > 0 && (
                <ul>
                  {vysledky.map((v) => (
                    <li key={v.u}>
                      <Link href={v.u} onClick={() => { zapsat(vysledky.length); setOtevreno(false); setQ(""); }} className="group block rounded-[6px] px-3 py-3 transition-colors hover:bg-sand focus-visible:bg-sand focus-visible:outline-none">
                        <span className="flex items-center gap-2 text-[17px] font-semibold">
                          {v.t}
                          <ArrowRight size={16} strokeWidth={1.75} className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[15px] leading-snug text-grey">{v.ukazka}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {q.trim() && data && vysledky.length === 0 && dotaz(q).length > 0 && (
                <div className="px-3 py-4">
                  <p className="text-[17px] font-semibold">Na webu jsme to nenašli.</p>
                  <p className="mt-1 text-[16px] text-grey">Zeptejte se nás rovnou, poradíme.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href="tel:+420730154501" className="inline-flex items-center gap-2 rounded-[3px] bg-ink px-4 py-2.5 text-[16px] font-semibold text-white">
                      <Phone size={16} strokeWidth={1.75} /> +420 730 154 501
                    </a>
                    <Link href="/kontakt/" onClick={() => { zapsat(0); setOtevreno(false); setQ(""); }} className="inline-flex items-center rounded-[3px] border border-ink px-4 py-2.5 text-[16px] font-semibold">
                      Napsat dotaz
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
