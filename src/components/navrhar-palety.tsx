"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, CircleAlert, FileDown } from "lucide-react";
import { odeslatData } from "@/components/odeslani-formulare";
import { udalost } from "@/components/mereni";
import { icoPlatne, najdiFirmu } from "@/lib/ares";
import { Predmet3D } from "@/components/predmet-3d";
import { navrhni, popis, vRozsahu, zVlastniho, vlastniZ, LIMITY, MEZE, type Nosnost, type Vlastni } from "@/lib/navrhar";

/* Návrhář palety na míru: zákazník zadá rozměr a nosnost, uvidí 3D paletu a orientační konstrukci.
   Nápad Lukáše 9. 12. 2026 (nikdo z paletářů to nemá). Pravidla v lib/navrhar.ts. Vždy jen orientační návrh.
   „Poptat tuhle paletu“ vloží popis návrhu do poptávky (formulář poslouchá klik na data-paleta). */

const ROZMERY: [number, number, string][] = [
  [600, 400, "čtvrtpaleta"],
  [800, 600, "půlpaleta"],
  [1200, 800, "EUR rozměr"],
  [1200, 1000, ""],
  [2000, 1000, "velkoformát"],
];
const NOSNOSTI: [Nosnost, string][] = [[500, "do 500 kg"], [1000, "do 1 000 kg"], [1500, "do 1 500 kg"]];

const field = "w-full rounded-[3px] border border-black/25 bg-white px-4 py-3 text-[16px] tabular transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink";
const chip = "inline-flex min-h-11 items-center rounded-[3px] border border-black/25 px-4 py-2 text-[16px] transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink";
const cislo = (n: number) => n.toLocaleString("cs-CZ");

/* vodoznak přes 3D náhled (přání Lukáše 9. 12.: ať si návrh nikdo nevydává za svůj, když si ho vyfotí) */
const VODOZNAK = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="150"><text x="130" y="80" text-anchor="middle" transform="rotate(-24 130 75)" font-family="Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="4" fill="#161314" fill-opacity="0.09">PALETY VÍT</text></svg>',
)}")`;

/* ukázka výkresu u nabídky: obecná europaleta 1200 × 800, ne návrh zákazníka (přání Lukáše 9. 12.).
   Zjednodušeno: horní prkna stejně široká (skutečná europaleta má 145 a 100 mm). */
const VZOR_ZADANI = { delka: 1200, sirka: 800, nosnost: 1500 as Nosnost };
const VZOR = zVlastniho(navrhni(VZOR_ZADANI), { horni: 5, sirkaPrkna: 120, tl: 22, slaky: 3, sirkaSlak: 145, tlSlak: 22, lizin: 3, sirkaLizina: 100, tlLizina: 22, spalik: [145, 100, 78] });

/* výkresová dokumentace v PDF výměnou za kontakt (lead magnet, přání Lukáše 9. 12.). Údaje zákazníka jsou přímo v listu:
   firma (podle IČO z ARES), sídlo, jméno a příjmení, e-mail, telefon. Kontakt jde do poptávek a CRM jako poptávka,
   list se stáhne hned v prohlížeči i tehdy, když se odeslání nepovede. */
function VykresZaKontakt({ zadani, n, text }: { zadani: Parameters<typeof navrhni>[0]; n: ReturnType<typeof navrhni>; text: string }) {
  const [stav, setStav] = useState<"" | "pracuji" | "hotovo">("");
  const [chyba, setChyba] = useState("");
  const [ico, setIco] = useState("");
  const [firma, setFirma] = useState("");
  const [sidlo, setSidlo] = useState("");
  const [ares, setAres] = useState<"" | "hledam" | "nalezeno" | "nenalezeno" | "spatne">("");
  const [jmeno, setJmeno] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const nahled = useRef<HTMLCanvasElement>(null);
  // ukázka výkresu na europaletě; v záhlaví se hned objevují údaje, které zákazník píše (zástupné texty, dokud nic nenapíše)
  const klicNahledu = JSON.stringify([firma, ico, sidlo, jmeno, email, telefon]);
  useEffect(() => {
    const t = setTimeout(async () => {
      if (!nahled.current) return;
      const { kresliVykres } = await import("@/lib/vykres-pdf");
      await kresliVykres(nahled.current, VZOR_ZADANI, VZOR, {
        firma: firma.trim() || "Vaše firma s.r.o.", ico: ico.length === 8 ? ico : "", sidlo: sidlo || "Sídlo doplníme podle IČO",
        jmeno: jmeno.trim() || "Jméno a příjmení", email: email.trim() || "e-mail", telefon: telefon.trim() || "telefon",
      }, 0.2, "Vzor výkresu · europaleta 1 200 × 800 mm · váš výkres bude podle vašeho návrhu");
    }, 250);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [klicNahledu]);

  const zmenIco = async (v: string) => {
    const x = v.replace(/\D/g, "").slice(0, 8);
    setIco(x);
    if (x.length < 8) { setAres(""); return; }
    if (!icoPlatne(x)) { setAres("spatne"); return; }
    setAres("hledam");
    try {
      const f = await najdiFirmu(x);
      if (f) { setFirma(f.firma); setSidlo(f.sidlo); setAres("nalezeno"); } else setAres("nenalezeno");
    } catch { setAres("nenalezeno"); }
  };

  const stahni = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (String(f.get("bot-field") ?? "").trim()) return;
    setStav("pracuji"); setChyba("");
    const kdo = {
      firma: firma.trim(), ico, sidlo,
      jmeno: jmeno.trim(), email: email.trim(), telefon: telefon.trim(),
    };
    const data = new FormData();
    Object.entries({
      "form-name": "poptavka", stranka: location.pathname, co: "Výkresová dokumentace z návrháře",
      palety: `${text} · stáhl si výkresovou dokumentaci`, jmeno: kdo.jmeno, email: kdo.email, telefon: kdo.telefon,
      firma: kdo.firma, poznamka: [ico && `IČO ${ico}`, sidlo && `sídlo ${sidlo}`].filter(Boolean).join(", "), souhlas: "ano",
    }).forEach(([k, v]) => data.set(k, v));
    odeslatData(data).catch(() => undefined);
    try {
      const { vykresPdf } = await import("@/lib/vykres-pdf");
      const pdf = await vykresPdf(zadani, n, kdo);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(pdf);
      a.download = `vykresova-dokumentace-palety-${zadani.delka}x${zadani.sirka}.pdf`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      setStav("hotovo");
      void udalost("navrhar_vykres_stazen", { delka: zadani.delka, sirka: zadani.sirka, nosnost: zadani.nosnost, vlastni: !!n.vlastni });
    } catch {
      setStav(""); setChyba("Výkresovou dokumentaci se nepodařilo připravit. Zkuste to prosím znovu, nebo zavolejte +420 730 154 501.");
    }
  };

  const ARES = { hledam: "Hledám v rejstříku ARES…", nalezeno: "Doplněno z rejstříku ARES", nenalezeno: "V ARES jsme firmu nenašli, vyplňte název ručně", spatne: "Zkontrolujte prosím IČO", "": "Název a sídlo doplníme z rejstříku ARES" } as const;

  return (
    <section className="mt-16 overflow-hidden rounded-[8px] border border-black/10 bg-white" aria-labelledby="vykres-nadpis">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="border-b border-black/10 bg-sand/60 p-6 md:border-b-0 md:border-r md:p-10">
          <p className="font-mono text-[13px] uppercase tracking-wide text-grey">PDF hned ke stažení</p>
          <h3 id="vykres-nadpis" className="mt-2 text-[28px] font-semibold leading-tight md:text-[34px]">Stáhněte si orientační výkresovou dokumentaci vaší palety</h3>
          <div className="mt-6 overflow-hidden rounded-[4px] border border-black/15 bg-white shadow-[0_8px_24px_rgba(22,19,20,0.08)]">
            <canvas ref={nahled} className="block h-auto w-full" aria-label="Vzor výkresové dokumentace na europaletě s údaji vaší firmy" role="img" />
          </div>
          <p className="mt-2 text-[13px] text-grey">Vzor na europaletě. Váš výkres bude mít rozměry a konstrukci podle návrhu výše.</p>
          <p className="mt-6 text-[16px] font-semibold">Co dostanete</p>
          <ul className="mt-2 grid gap-2 text-[16px] leading-relaxed">
            {["Výkres na A4 s vaší firmou v záhlaví, připravený k poslání kolegům nebo do nákupu", "Pohled shora, z boku a z čela s kótami v mm", "Rozpis materiálu: kolik prken, svlaků, ližin a špalíků a v jakých rozměrech", "PDF se stáhne hned po odeslání, bez čekání na e-mail"].map((t) => (
              <li key={t} className="flex gap-2.5"><Check size={18} strokeWidth={2} className="mt-1 shrink-0 text-pink-dark" aria-hidden />{t}</li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] leading-relaxed text-grey">Výkres je orientační. Konečnou konstrukci a nosnost potvrdíme v nabídce. Palety pro export dodáme ošetřené podle ISPM 15 a označené naší značkou CZ-0753 HT.</p>
        </div>
        <form onSubmit={stahni} className="grid content-start gap-4 p-6 md:p-10">
          <p className="text-[16px] font-semibold">Co potřebujeme od vás</p>
          <p className="-mt-2 text-[16px] leading-relaxed text-grey">Údaje vaší firmy. Objeví se přímo ve výkresu, a když budete chtít cenu, máme vše po ruce.</p>
          {stav === "hotovo" ? (
            <div className="grid gap-3 rounded-[4px] bg-sand p-5" role="status">
              <p className="text-[18px] font-semibold">Výkres máte stažený. Co dál?</p>
              <p className="text-[16px] leading-relaxed text-grey">Pošlete nám návrh v poptávce. Cenu ověříme ve výrobě a podíváme se i po alternativách.</p>
              <a href="#poptavka" data-paleta={text} className="inline-flex w-fit items-center gap-2 rounded-[3px] bg-pink px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat tuhle paletu <ArrowRight size={18} strokeWidth={1.5} aria-hidden /></a>
            </div>
          ) : (
            <>
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}><label>Nevyplňujte <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
              <div className="grid gap-3 sm:grid-cols-[170px_1fr]">
                <label className="grid gap-1.5 text-[15px]"><span>IČO <span className="text-grey">(nepovinné)</span></span>
                  <input className={`${field} tabular`} inputMode="numeric" value={ico} onChange={(e) => zmenIco(e.target.value)} aria-describedby="ares-stav" />
                </label>
                <label className="grid gap-1.5 text-[15px]">Firma
                  <input className={field} name="firma" required autoComplete="organization" value={firma} onChange={(e) => { setFirma(e.target.value); if (ares === "nalezeno") { setAres(""); setSidlo(""); } }} />
                </label>
                <p id="ares-stav" className={`text-[14px] sm:col-span-2 ${ares === "spatne" ? "text-[#B3261E]" : "text-grey"}`} aria-live="polite">
                  {ARES[ares]}{ares === "nalezeno" && sidlo ? `: ${sidlo}` : ""}
                </p>
                <label className="grid gap-1.5 text-[15px] sm:col-span-2">Jméno a příjmení<input className={field} name="jmeno" required autoComplete="name" value={jmeno} onChange={(e) => setJmeno(e.target.value)} /></label>
                <label className="grid gap-1.5 text-[15px] sm:col-span-2">E-mail<input className={field} name="email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                <label className="grid gap-1.5 text-[15px] sm:col-span-2"><span>Telefon <span className="text-grey">(nepovinné)</span></span><input className={field} name="telefon" type="tel" inputMode="tel" autoComplete="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} /></label>
              </div>
              <label className="flex items-start gap-3 text-[15px] leading-snug text-grey">
                <input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#161314]" />
                <span>Souhlasím se zpracováním údajů kvůli vyřízení poptávky. <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4">Jak s údaji zacházíme</Link></span>
              </label>
              <button type="submit" disabled={stav === "pracuji"} className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark disabled:opacity-60 sm:w-fit">
                <FileDown size={18} strokeWidth={1.5} aria-hidden /> {stav === "pracuji" ? "Připravuji výkresovou dokumentaci…" : "Stáhnout výkresovou dokumentaci"}
              </button>
              {chyba && <p className="text-[15px] text-[#B3261E]" role="alert">{chyba}</p>}
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export function NavrharPalety() {
  const [delka, setDelka] = useState("1200");
  const [sirka, setSirka] = useState("800");
  const [nosnost, setNosnost] = useState<Nosnost>(1000);

  const zadani = { delka: Number(delka) || 0, sirka: Number(sirka) || 0, nosnost };
  const zakladni = navrhni(zadani);
  // přesné zadání zákazníka: pole jako text (ať jde psát), do výpočtu jdou čísla stažená do rozumných mezí
  const [presne, setPresne] = useState<Record<string, string> | null>(null);
  const [otevreno, setOtevreno] = useState(false);
  const cisloZ = (k: string) => { const [a, b] = MEZE[k]; const x = Math.round(Number(presne?.[k])); return Math.min(b, Math.max(a, x || a)); };
  const vlastni: Vlastni | null = otevreno && presne ? {
    horni: cisloZ("horni"), sirkaPrkna: cisloZ("sirkaPrkna"), tl: cisloZ("tl"), slaky: cisloZ("slaky"), sirkaSlak: cisloZ("sirkaSlak"), tlSlak: cisloZ("tlSlak"),
    lizin: cisloZ("lizin"), sirkaLizina: cisloZ("sirkaLizina"), tlLizina: cisloZ("tlLizina"), spalik: [cisloZ("spalikD"), cisloZ("spalikS"), cisloZ("spalikV")],
  } : null;
  // „podle vašeho zadání“ jen tehdy, když zákazník opravdu něco změnil
  const zmeneno = !!vlastni && JSON.stringify(vlastni) !== JSON.stringify(vlastniZ(zakladni));
  const n = vlastni && zmeneno ? zVlastniho(zakladni, vlastni) : zakladni;
  const otevriPresne = () => {
    setOtevreno(true);
    if (presne) return;
    const v = vlastniZ(zakladni);
    setPresne({ horni: `${v.horni}`, sirkaPrkna: `${v.sirkaPrkna}`, tl: `${v.tl}`, slaky: `${v.slaky}`, sirkaSlak: `${v.sirkaSlak}`, tlSlak: `${v.tlSlak}`, lizin: `${v.lizin}`, sirkaLizina: `${v.sirkaLizina}`, tlLizina: `${v.tlLizina}`, spalikD: `${v.spalik[0]}`, spalikS: `${v.spalik[1]}`, spalikV: `${v.spalik[2]}` });
  };
  const malePole = (k: string, popisek: string) => {
    const v = presne?.[k] ?? "", [a, b] = MEZE[k], x = Number(v), spatne = v !== "" && (x < a || x > b);
    return (
      <label key={k} className="grid gap-0.5 text-[11px] leading-none text-grey">
        {popisek}
        <input className={`w-full min-w-0 rounded-[3px] border bg-white px-2 py-1.5 text-[15px] text-ink tabular transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink ${spatne ? "border-pink-dark" : "border-black/25"}`}
          inputMode="numeric" value={v} aria-invalid={spatne}
          onChange={(e) => setPresne((p) => ({ ...p!, [k]: e.target.value.replace(/\D/g, "") }))} />
      </label>
    );
  };
  const nevejdou = !!vlastni && n.horni * n.sirkaPrkna > n.W;

  // 3D se překreslí až chvíli po psaní, ať se plátno nestaví po každé číslici
  const klic = JSON.stringify(n);
  const [vykres, setVykres] = useState({ klic, m: n });
  useEffect(() => {
    const t = setTimeout(() => setVykres({ klic, m: n }), 350);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [klic]);
  const { m } = vykres;

  /* Měření návrháře (GA4, jen po souhlasu s cookies): první změna = navrhar_otevren,
     další změny navrhar_zmena nejvýš 1× za 10 s. Výchozí stav po načtení se nepočítá. */
  const mereni = useRef({ prvni: vykres.klic, otevren: false, posledni: 0 });
  useEffect(() => {
    const r = mereni.current;
    if (vykres.klic === r.prvni && !r.otevren) return;
    const par = { delka: m.L, sirka: m.W, nosnost, vlastni: !!m.vlastni };
    if (!r.otevren) {
      r.otevren = true; r.posledni = Date.now();
      try { sessionStorage.setItem("pv-navrhar", "ano"); } catch { /* soukromé okno */ }
      void udalost("navrhar_otevren", par);
    } else if (Date.now() - r.posledni >= 10000) {
      r.posledni = Date.now();
      void udalost("navrhar_zmena", par);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vykres.klic]);

  const vyplneno = delka !== "" && sirka !== "";
  const ok = vyplneno && vRozsahu(zadani);
  const mimoRozsah = vyplneno && !ok;
  const mimo = (v: string) => v !== "" && mimoRozsah;

  return (
    <>
    <div className="grid gap-8 md:grid-cols-[1fr_1.25fr] md:gap-10">
      <div className="grid content-start gap-7 rounded-[8px] border border-black/10 bg-white p-6 md:p-8">
        <fieldset>
          <legend className="mb-3 text-[18px] font-semibold">Rozměr</legend>
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
            <label className="grid gap-1.5 text-[15px] text-grey">Délka, mm
              <input className={field} inputMode="numeric" value={delka} onChange={(e) => setDelka(e.target.value.replace(/\D/g, ""))} aria-invalid={mimo(delka)} />
            </label>
            <span className="pb-3.5 text-grey" aria-hidden>×</span>
            <label className="grid gap-1.5 text-[15px] text-grey">Šířka, mm
              <input className={field} inputMode="numeric" value={sirka} onChange={(e) => setSirka(e.target.value.replace(/\D/g, ""))} aria-invalid={mimo(sirka)} />
            </label>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {ROZMERY.map(([l, w, t]) => (
              <button key={`${l}x${w}`} type="button" onClick={() => { setDelka(String(l)); setSirka(String(w)); }}
                className={`min-h-9 rounded-[3px] border px-3 py-1.5 text-[14px] tabular transition-colors hover:border-ink ${Number(delka) === l && Number(sirka) === w ? "border-ink bg-ink text-white" : "border-black/25"}`}>
                {l} × {w}{t && <span className={Number(delka) === l && Number(sirka) === w ? "text-white/70" : "text-grey"}> · {t}</span>}
              </button>
            ))}
          </div>
          {vyplneno && !ok ? (
            <p className="mt-3 flex items-start gap-2 rounded-[3px] bg-pink/15 px-3 py-2 text-[15px] font-medium text-ink"><CircleAlert size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-pink-dark" aria-hidden />Tenhle rozměr návrhář nenakreslí, nejvíc {cislo(LIMITY.maxDelka)} × {cislo(LIMITY.maxSirka)} mm.</p>
          ) : (
            <p className="mt-2 text-[14px] text-grey">Od {cislo(LIMITY.min)} mm, delší strana do {cislo(LIMITY.maxDelka)} mm, kratší do {cislo(LIMITY.maxSirka)} mm.</p>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-[18px] font-semibold">Nosnost</legend>
          <div className="flex flex-wrap gap-2">
            {NOSNOSTI.map(([v, t]) => (
              <label key={v} className="cursor-pointer">
                <input type="radio" name="navrh-nosnost" checked={nosnost === v} onChange={() => setNosnost(v)} className="peer sr-only" />
                <span className={`${chip} tabular`}>{t}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-[14px] text-grey">Těžší náklad? Napište nám, konstrukci navrhneme zvlášť.</p>
        </fieldset>

        {/* přesné zadání: rozbalovací menu (Lukáš 9. 12.: ať to nevypadá moc velké). Otevřené = platí čísla zákazníka,
            zavřené = náš návrh; zadané hodnoty se při zavření nezahodí. */}
        <div className="border-t border-black/10 pt-5">
          <button type="button" onClick={() => (otevreno ? setOtevreno(false) : otevriPresne())} aria-expanded={otevreno} aria-controls="presne-zadani"
            className="flex w-full items-center justify-between gap-3 text-left text-[16px] font-semibold">
            Znáte přesné rozměry vaší palety?
            <ChevronDown size={20} strokeWidth={1.5} className={`shrink-0 transition-transform ${otevreno ? "rotate-180" : ""}`} aria-hidden />
          </button>
          {!otevreno && <p className="mt-1 text-[14px] text-grey">Zadejte prkna, svlaky, ližiny a špalíky po svém.</p>}
          {otevreno && (
            <div id="presne-zadani" className="mt-3 grid gap-2.5">
              <p className="text-[13px] text-grey">Rozměry v mm. Délku svlaků a ližin dává rozměr palety.</p>
              {[
                ["Horní prkna", [["horni", "ks"], ["sirkaPrkna", "šířka"], ["tl", "síla"]]],
                ["Svlaky", [["slaky", "ks"], ["sirkaSlak", "šířka"], ["tlSlak", "síla"]]],
                ["Ližiny", [["lizin", "ks"], ["sirkaLizina", "šířka"], ["tlLizina", "síla"]]],
                ["Špalíky", [["spalikD", "délka"], ["spalikS", "šířka"], ["spalikV", "výška"]]],
              ].map(([nazev, pole]) => (
                <div key={nazev as string} className="grid grid-cols-[84px_1fr] items-end gap-2 sm:grid-cols-[96px_1fr]">
                  <span className="pb-2 text-[14px] font-medium">{nazev as string}</span>
                  <div className="grid grid-cols-3 gap-1.5">{(pole as [string, string][]).map(([k, t]) => malePole(k, t))}</div>
                </div>
              ))}
              {nevejdou && (
                <p className="flex items-start gap-2 rounded-[3px] bg-pink/15 px-3 py-2 text-[13px] font-medium" role="status"><CircleAlert size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-pink-dark" aria-hidden />Horní prkna se na šířku {cislo(n.W)} mm nevejdou. Uberte počet nebo šířku.</p>
              )}
              <p className="text-[13px] text-grey">Po zavření se vrátí náš návrh.</p>
            </div>
          )}
        </div>
      </div>

      <div>
        {mimoRozsah ? (
          <div className="grid aspect-[4/3] content-center gap-4 rounded-[8px] border-2 border-pink bg-white p-8 md:p-10" role="status">
            <span className="grid size-14 place-items-center rounded-full bg-pink text-ink"><CircleAlert size={30} strokeWidth={2} aria-hidden /></span>
            <p className="tabular text-[28px] font-semibold leading-tight md:text-[34px]">{cislo(zadani.delka)} × {cislo(zadani.sirka)} mm</p>
            <p className="text-[18px] leading-relaxed">Tenhle rozměr návrhář nenakreslí. Ukazuje palety od {cislo(LIMITY.min)} mm do {cislo(LIMITY.maxDelka)} × {cislo(LIMITY.maxSirka)} mm.</p>
            <p className="text-[18px] leading-relaxed text-grey">Pošlete nám rozměr v poptávce, konstrukci navrhneme zvlášť.</p>
          </div>
        ) : (
          <>
          <div className="relative overflow-hidden rounded-[8px] border border-black/10 bg-sand">
            <div className="pointer-events-none absolute inset-0 z-10" style={{ backgroundImage: VODOZNAK }} aria-hidden />
            <Predmet3D
              key={vykres.klic}
              rozmer="aspect-[4/3]"
              label={`3D návrh palety ${cislo(m.L)} × ${cislo(m.W)} mm`}
              predmet={{ typ: "paleta", rozmer: [m.L, m.W], jednorazova: true, epal: false, ton: "top", slaky: m.slaky, lizin: m.lizin, spalik: [m.spalik[0] / 100, m.spalik[1] / 100, m.spalik[2] / 100], tlHorni: m.tl / 100, tlSlak: m.tlSlak / 100, tlLizina: m.tlLizina / 100, sirkaSlak: m.sirkaSlak / 100, sirkaLizina: m.sirkaLizina / 100, horni: m.horni, sirka: m.sirkaPrkna / 100, vyskaKota: false }}
            />
          </div>
          <dl className="mt-6 border-t border-ink" aria-live="polite">
            {[
              ["Horní prkna", `${n.horni} × ${n.sirkaPrkna} × ${n.tl} mm, mezera ${n.mezera} mm`],
              ["Svlaky", `${n.slaky} × ${n.sirkaSlak} × ${n.tlSlak} mm`],
              ["Ližiny", `${n.lizin} × ${n.sirkaLizina} × ${n.tlLizina} mm`],
              ["Špalíky", `${n.spaliku} × ${n.spalik.join(" × ")} mm`],
              ["Výška palety", `${n.vyska} mm`],
              ["Hmotnost", `asi ${n.hmotnost} kg`],
            ].map(([a, b]) => (
              <div key={a} className="grid grid-cols-[130px_1fr] gap-4 border-b border-black/10 py-3 text-[16px] sm:grid-cols-[160px_1fr]">
                <dt className="text-grey">{a}</dt>
                <dd className="tabular font-semibold">{b}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] leading-relaxed text-grey">{n.vlastni ? "Konstrukce podle vašeho zadání. Návrh je orientační, nosnost posoudíme v nabídce." : "Orientační návrh. Konečnou konstrukci a nosnost potvrdíme v nabídce."}</p>
          </>
        )}
        <a href="#poptavka" data-paleta={ok ? popis(zadani, n) : `Nová paleta na míru ${vyplneno ? `${cislo(zadani.delka)} × ${cislo(zadani.sirka)} mm` : ""}, nosnost do ${cislo(nosnost)} kg, konstrukci navrhnout zvlášť`} className="mt-6 inline-flex items-center gap-2 rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">
          {mimoRozsah ? "Poslat rozměr v poptávce" : "Poptat tuhle paletu"} <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
        </a>
      </div>
    </div>
    {!mimoRozsah && <VykresZaKontakt zadani={zadani} n={n} text={popis(zadani, n)} />}
    </>
  );
}
