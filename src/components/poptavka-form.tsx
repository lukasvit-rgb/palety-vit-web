"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Camera, Check, Plus } from "lucide-react";
import { B } from "@/lib/base";

/* Jeden poptávkový formulář pro celý web (prodej, ohrádky, atypy, výkup, kontakt; opravy jen na své stránce).
   Zadání Lukáše 8. 12. 2026: co nejméně psaní. Druh a počet se vybírá klikáním, píše se jen jméno a e-mail
   (povinné), telefon a firma jsou nepovinné, místo a poznámka jsou schované pod odkazem.
   Názvy polí zůstávají stejné jako dřív (co, palety, misto, frekvence, jmeno, firma, email, telefon, poznamka,
   fotka, souhlas), aby je Netlify Forms poznal jako jeden formulář „poptavka“. Vybraný druh a počet se
   skládají do pole „palety“. Výchozí volba podle stránky, nebo z adresy ?co=… a ?paleta=….
   Klik na odkaz s data-paleta="…" (varianta na stránce produktu) nastaví konkrétní produkt.
   Odeslání řeší OdeslaniFormulare. */

/* zakázková výroba nových palet: volba se ukáže jen na stránce výroby (doplňková služba, Company DNA) */
const VYROBA = "Nové na míru";
const OSETRENI = ["Ošetřené IPPC (ISPM 15)", "Sušené", "Čerstvé řezivo, bez ošetření"];

export type Co = "palety" | "ohradky" | "atypy" | "opravy" | "vykup" | "vyroba";
/* Rozhodnutí Lukáše 8. 12. 2026: formulář má dva směry, koupit a prodat. Opravy jako službu aktivně nenabízíme,
   volba „Opravit palety“ se ukáže jen na stránce oprav. Co (z adresy nebo stránky) jen předvybere směr a druh. */
type Smer = "koupit" | "prodat" | "opravit";
const SMERY: { id: Smer; label: string }[] = [
  { id: "koupit", label: "Koupit palety" },
  { id: "prodat", label: "Prodat palety" },
  { id: "opravit", label: "Opravit palety" },
];
const SMER_Z: Record<Co, Smer> = { palety: "koupit", ohradky: "koupit", atypy: "koupit", vykup: "prodat", opravy: "opravit", vyroba: "koupit" };
const DRUH_Z: Partial<Record<Co, string>> = { ohradky: "Ohrádky", atypy: "Atypické", vyroba: VYROBA };

/* druhy na výběr: t = popisek, m = náhled z /foto/3d/m/. U prodeje celé palety, stav se volí zvlášť. */
type Druh = { t: string; m?: string };
const DRUHY: Record<Smer, { otazka: string; volby: Druh[] }> = {
  koupit: {
    otazka: "Jaké palety?",
    volby: [
      { t: "EUR palety", m: "eur-paleta-trida-a" },
      { t: "Jednorázové", m: "paleta-1200x800-latova" },
      { t: "1200 × 1000", m: "paleta-1200x1000-klasicka" },
      { t: "Atypické", m: "paleta-cp3-1140x1140" },
      { t: "Ohrádky", m: "paletovy-nastavec-1200x800" },
    ],
  },
  prodat: {
    otazka: "Jaké palety máte?",
    volby: [
      { t: "EUR palety", m: "eur-paleta-trida-b" },
      { t: "Jednorázové", m: "paleta-1200x800-latova" },
      { t: "1200 × 1000", m: "paleta-1200x1000-klasicka" },
      { t: "CP a čtvercové", m: "paleta-cp3-1140x1140" },
      { t: "Mix, nevím přesně", m: "krok-dvur" },
    ],
  },
  opravit: { otazka: "", volby: [] },
};
/* dlaždice druhů v jedné řadě, ať žádná nezůstane sama */
const SLOUPCE: Record<number, string> = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 5: "sm:grid-cols-5", 6: "sm:grid-cols-3" };
const POCTY = ["Do 100 ks", "100–300 ks", "300–600 ks", "Víc než 600 ks"];
const STAVY = ["Celé", "Část poškozených", "Rozbité"];
const KOLIK: Record<Smer, string> = {
  koupit: "Kolik jich potřebujete?",
  prodat: "Kolik jich asi je?",
  opravit: "Kolik palet je k opravě?",
};
const POZNAMKA: Record<Smer, string> = {
  koupit: "Na sobě, nebo v zámku? Termín? Cokoli dalšího.",
  prodat: "Přijedeme si pro ně, nebo je přivezete? Cokoli dalšího.",
  opravit: "Co je na paletách poškozené? Svezeme je, nebo je přivezete?",
};
const SHRNUTI: Record<Smer, string> = { koupit: "Poptáváte:", prodat: "Nabízíte:", opravit: "K opravě:" };
const FOTKA = (smer: Smer) => smer !== "koupit";

const field =
  "w-full rounded-[3px] border border-black/25 bg-white px-4 py-3 text-[16px] transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink";
const chip =
  "inline-flex min-h-11 items-center rounded-[3px] border border-black/25 px-4 py-2 text-[16px] transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink";

/* nadpis kroku: číslo jako u ostatních kroků na webu, fajfka po vyplnění */
function Krok({ n, t, hotovo }: { n: number; t: string; hotovo: boolean }) {
  return (
    <legend className="mb-3 flex w-full items-center gap-3 text-[18px] font-semibold">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[13px] font-normal transition-colors ${hotovo ? "bg-ink text-white" : "border border-black/25 text-grey"}`}>
        {hotovo ? <Check size={14} strokeWidth={2} aria-hidden /> : n}
      </span>
      {t}
    </legend>
  );
}

export function PoptavkaForm({ co: vychozi = "palety", paleta }: { co?: Co; paleta?: string }) {
  const [smer, setSmer] = useState<Smer>(SMER_Z[vychozi]);
  const [produkt, setProdukt] = useState(paleta ?? "");
  const [druhy, setDruhy] = useState<string[]>(DRUH_Z[vychozi] ? [DRUH_Z[vychozi]!] : []);
  const [pocet, setPocet] = useState("");
  const [presne, setPresne] = useState("");
  const [stavPalet, setStavPalet] = useState("");
  const [casto, setCasto] = useState("Jednorázově");
  const [osetreni, setOsetreni] = useState("");
  const [kontakt, setKontakt] = useState({ jmeno: "", email: "" });
  const [vic, setVic] = useState(vychozi === "vyroba");
  const [soubor, setSoubor] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const z = q.get("co") as Co | null;
    if (z && z in SMER_Z) { setSmer(SMER_Z[z]); setDruhy(DRUH_Z[z] ? [DRUH_Z[z]!] : []); }
    const p = q.get("paleta");
    if (p) setProdukt(p);
    // varianta vybraná na stránce produktu
    const klik = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-paleta]");
      if (a?.dataset.paleta) { setProdukt(a.dataset.paleta); setSmer("koupit"); }
    };
    document.addEventListener("click", klik);
    return () => document.removeEventListener("click", klik);
  }, []);

  const zmenSmer = (id: Smer) => {
    setSmer(id);
    setDruhy(id === SMER_Z[vychozi] && DRUH_Z[vychozi] ? [DRUH_Z[vychozi]!] : []);
    if (id !== "koupit") setProdukt("");
    else if (paleta) setProdukt(paleta);
  };
  const SAMOSTATNE = ["Mix, nevím přesně"];
  const prepni = (t: string) => {
    if (t === "Atypické" || t === VYROBA) setVic(true);
    setDruhy((d) => {
      if (d.includes(t)) return d.filter((x) => x !== t);
      if (SAMOSTATNE.includes(t)) return [t];
      return [...d.filter((x) => !SAMOSTATNE.includes(x)), t];
    });
  };

  const d = vychozi === "vyroba" && smer === "koupit" ? { ...DRUHY.koupit, volby: [...DRUHY.koupit.volby, { t: VYROBA }] } : DRUHY[smer];
  const nabidka = vychozi === "opravy" ? SMERY : SMERY.filter((x) => x.id !== "opravit");
  const coJe = produkt || druhy.join(" + ");
  const kolik = presne ? `${presne} ks` : pocet;
  const stav = smer === "prodat" && stavPalet ? stavPalet.toLowerCase() : "";
  const maDruh = d.volby.length > 0;
  const vykres = druhy.includes(VYROBA);
  // ošetření dřeva jen u výroby na míru (přání Lukáše 9. 12.); jde do pole „palety“, Netlify nepotřebuje nové pole
  const palety = [coJe, kolik, stav, vykres && osetreni ? `dřevo: ${osetreni.toLowerCase()}` : ""].filter(Boolean).join(", ");
  const priloha = FOTKA(smer) || vykres;
  let n = 0;

  return (
    <form name="poptavka" method="POST" encType="multipart/form-data" data-netlify="true" netlify-honeypot="bot-field" action={B + "/dekujeme/"} className="grid gap-8 rounded-[8px] border border-black/10 bg-white p-6 md:p-8">
      <input type="hidden" name="form-name" value="poptavka" />
      <input type="hidden" name="stranka" value="" />
      <input type="hidden" name="palety" value={palety} />
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label>Nevyplňujte <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <fieldset>
        <Krok n={++n} t="Co potřebujete?" hotovo />
        <div className="flex flex-wrap gap-2">
          {nabidka.map((v) => (
            <label key={v.id} className="cursor-pointer">
              <input type="radio" name="co" value={v.label} checked={smer === v.id} onChange={() => zmenSmer(v.id)} className="peer sr-only" />
              <span className={`${chip} font-medium`}>{v.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {maDruh && (
        <fieldset>
          <Krok n={++n} t={d.otazka} hotovo={!!coJe} />
          {produkt ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[3px] border border-ink bg-sand px-4 py-3 text-[16px]">
              <span className="font-semibold">{produkt}</span>
              <button type="button" onClick={() => setProdukt("")} className="text-[15px] underline underline-offset-4">Vybrat jiné</button>
            </div>
          ) : (
            <>
              <div className={`grid grid-cols-2 gap-2 ${SLOUPCE[d.volby.length] ?? "sm:grid-cols-3"}`}>
                {d.volby.map((v) => (
                  <label key={v.t} className="cursor-pointer">
                    <input type="checkbox" checked={druhy.includes(v.t)} onChange={() => prepni(v.t)} className="peer sr-only" />
                    <span className="flex h-full flex-col gap-2 rounded-[6px] border border-black/25 p-1.5 pb-2.5 text-[15px] font-medium leading-tight transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink">
                      {v.m ? (
                        <img src={`${B}/foto/3d/m/${v.m}.webp`} alt="" width={288} height={216} loading="lazy" className="aspect-[4/3] w-full rounded-[4px] bg-sand object-cover" />
                      ) : (
                        <span className="flex aspect-[4/3] w-full items-center justify-center rounded-[4px] bg-sand font-mono text-[22px] text-grey" aria-hidden>?</span>
                      )}
                      <span className="px-1.5">{v.t}</span>
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-[14px] text-grey">Můžete vybrat víc druhů.</p>
            </>
          )}
        </fieldset>
      )}

      <fieldset>
        <Krok n={++n} t={KOLIK[smer]} hotovo={!!kolik} />
        <div className="flex flex-wrap items-center gap-2">
          {POCTY.map((p) => (
            <label key={p} className="cursor-pointer">
              <input type="radio" checked={!presne && pocet === p} onChange={() => { setPocet(p); setPresne(""); }} className="peer sr-only" />
              <span className={`${chip} tabular`}>{p}</span>
            </label>
          ))}
          <label className="flex items-center gap-2 whitespace-nowrap text-[15px] text-grey">
            nebo přesně
            <input className="tabular w-24 rounded-[3px] border border-black/25 bg-white px-3 py-2 text-[16px] transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink" inputMode="numeric" pattern="[0-9 ]*" value={presne} onChange={(e) => setPresne(e.target.value.replace(/[^0-9 ]/g, ""))} aria-label="Přesný počet kusů" />
            ks
          </label>
        </div>
        {smer === "prodat" && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="w-full text-[15px] text-grey sm:mr-1 sm:w-auto">V jakém jsou stavu?</span>
            {STAVY.map((x) => (
              <label key={x} className="cursor-pointer">
                <input type="radio" checked={stavPalet === x} onChange={() => setStavPalet(x)} className="peer sr-only" />
                <span className={chip}>{x}</span>
              </label>
            ))}
          </div>
        )}
        {vykres && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="w-full text-[15px] text-grey sm:mr-1 sm:w-auto">Jaké dřevo?</span>
            {OSETRENI.map((x) => (
              <label key={x} className="cursor-pointer">
                <input type="radio" checked={osetreni === x} onChange={() => setOsetreni(x)} className="peer sr-only" />
                <span className={chip}>{x}</span>
              </label>
            ))}
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="w-full text-[15px] text-grey sm:mr-1 sm:w-auto">Jak často?</span>
          {["Jednorázově", "Pravidelně"].map((f) => (
            <label key={f} className="cursor-pointer">
              <input type="radio" name="frekvence" value={f} checked={casto === f} onChange={() => setCasto(f)} className="peer sr-only" />
              <span className={chip}>{f}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <Krok n={++n} t="Kam poslat nabídku?" hotovo={kontakt.jmeno.trim().length > 1 && /\S+@\S+\.\S+/.test(kontakt.email)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[16px]">Jméno<input className={field} name="jmeno" required autoComplete="name" value={kontakt.jmeno} onChange={(e) => setKontakt((k) => ({ ...k, jmeno: e.target.value }))} /></label>
          <label className="grid gap-1.5 text-[16px]">E-mail<input className={field} name="email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false} value={kontakt.email} onChange={(e) => setKontakt((k) => ({ ...k, email: e.target.value }))} /></label>
          <label className="grid gap-1.5 text-[16px]"><span>Telefon <span className="text-grey">(nepovinné)</span></span><input className={field} name="telefon" type="tel" inputMode="tel" autoComplete="tel" /></label>
          <label className="grid gap-1.5 text-[16px]"><span>Firma <span className="text-grey">(nepovinné)</span></span><input className={field} name="firma" autoComplete="organization" /></label>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {/* pole je ve formuláři vždy (Netlify ho musí znát na každé stránce), vidět je jen u výkupu, oprav a výroby na míru (výkres) */}
          <label className={`${priloha ? "inline-flex" : "hidden"} min-h-11 cursor-pointer items-center gap-2 rounded-[3px] border border-black/25 px-4 py-2 text-[16px] font-medium transition-colors hover:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pink`}>
            <Camera size={18} strokeWidth={1.5} aria-hidden />
            {soubor || (vykres ? "Přidat výkres nebo fotku" : "Přidat fotku palet")}
            <input className="sr-only" name="fotka" type="file" accept={vykres ? "image/*,.pdf,.dwg,.dxf,.step,.stp" : "image/*"} disabled={!priloha} onChange={(e) => setSoubor(e.target.files?.[0]?.name ?? "")} />
          </label>
          {!vic && (
            <button type="button" onClick={() => setVic(true)} className="inline-flex min-h-11 items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
              <Plus size={16} strokeWidth={1.5} aria-hidden /> Přidat místo a poznámku
            </button>
          )}
        </div>
        {/* místo a poznámka jsou ve formuláři vždy, ukážou se až na kliknutí */}
        <div className={`${vic ? "grid" : "hidden"} mt-4 gap-4`}>
          <label className="grid gap-1.5 text-[16px]">
            <span>{smer === "koupit" ? "Kam je vezeme" : "Kde palety jsou"} <span className="text-grey">(nepovinné)</span></span>
            <input className={field} name="misto" placeholder="obec nebo PSČ" autoComplete="postal-code" />
          </label>
          <label className="grid gap-1.5 text-[16px]">
            <span>Poznámka <span className="text-grey">(nepovinné)</span></span>
            <textarea className={`${field} min-h-[96px]`} name="poznamka" placeholder={druhy.includes(VYROBA) ? "Rozměr, nosnost a konstrukce. Např. 1100 × 900 mm, do 1 000 kg, na ližinách." : druhy.includes("Atypické") ? "Jaký rozměr? Např. CP3 1140 × 1140 nebo 1000 × 1000 mm." : POZNAMKA[smer]} />
          </label>
        </div>
      </fieldset>

      <div className="grid gap-4">
        {palety && (
          <p className="rounded-[3px] bg-sand px-4 py-3 text-[16px]" aria-live="polite">
            <span className="text-grey">{SHRNUTI[smer]}</span>{" "}
            <b className="font-semibold">{palety}</b>
            <span className="text-grey"> · {casto.toLowerCase()}</span>
          </p>
        )}
        <label className="flex items-start gap-3 text-[15px] leading-snug text-grey">
          <input type="checkbox" name="souhlas" value="ano" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#161314]" />
          <span>
            Souhlasím se zpracováním údajů kvůli vyřízení poptávky.{" "}
            <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4">Jak s údaji zacházíme</Link>
          </span>
        </label>
        <button type="submit" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark disabled:opacity-60">
          {smer === "prodat" ? "Chci nabídku výkupu" : "Poslat poptávku"}
        </button>
        <p className="text-[15px] text-grey">{vykres ? "Cenu výroby na míru ověřujeme ve výrobě a hledáme i alternativy, proto nabídka trvá déle než u palet skladem." : "Ozveme se a nabídku pošleme nejpozději další pracovní den."}</p>
      </div>
    </form>
  );
}
