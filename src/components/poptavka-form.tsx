"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { B } from "@/lib/base";

/* Jeden poptávkový formulář pro celý web (prodej, ohrádky, atypy, opravy, kontakt).
   Pole jsou všude stejná, aby je Netlify Forms poznal jako jeden formulář „poptavka“.
   Výchozí volba podle stránky, nebo z adresy ?co=… a ?paleta=…. Na stránce produktu se předvyplní jeho název,
   klik na odkaz s data-paleta="…" (varianta) přepíše pole Druh a počet. Odeslání řeší OdeslaniFormulare. */

export type Co = "palety" | "ohradky" | "atypy" | "opravy" | "vykup";
const VOLBY: { id: Co; label: string }[] = [
  { id: "palety", label: "Palety" },
  { id: "ohradky", label: "Ohrádky" },
  { id: "atypy", label: "Atypické palety" },
  { id: "opravy", label: "Opravu palet" },
  { id: "vykup", label: "Prodat vám palety" },
];
const NAPOVEDA: Record<Co, string> = {
  palety: "např. EUR A, 561 ks na sobě",
  ohradky: "např. použité světlé, 300 ks",
  atypy: "např. CP3 1140 × 1140, 200 ks",
  opravy: "např. 150 EUR palet, prasklá prkna",
  vykup: "např. 250 EUR palet, část poškozených",
};
const POZNAMKA: Record<Co, string> = {
  palety: "Na sobě, nebo v zámku? Termín? Cokoli dalšího.",
  ohradky: "Termín? Cokoli dalšího.",
  atypy: "Co na paletách vozíte? Termín? Cokoli dalšího.",
  opravy: "Co je na paletách poškozené? Svezeme je, nebo je přivezete?",
  vykup: "Přijedeme si pro ně, nebo je přivezete? Máte i jiné palety?",
};
const FOTKA = (co: Co) => co === "vykup" || co === "opravy";

const field =
  "w-full rounded-[3px] border border-black/25 bg-white px-4 py-3 text-[16px] transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink";

export function PoptavkaForm({ co: vychozi = "palety", paleta }: { co?: Co; paleta?: string }) {
  const [co, setCo] = useState<Co>(vychozi);
  const [palety, setPalety] = useState(paleta ? paleta + ", počet ks: " : "");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const z = q.get("co") as Co | null;
    if (z && VOLBY.some((v) => v.id === z)) setCo(z);
    const p = q.get("paleta");
    if (p) setPalety(p + ", počet ks: ");
    // varianta vybraná na stránce produktu
    const klik = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-paleta]");
      if (a?.dataset.paleta) setPalety(a.dataset.paleta + ", počet ks: ");
    };
    document.addEventListener("click", klik);
    return () => document.removeEventListener("click", klik);
  }, []);

  return (
    <form name="poptavka" method="POST" encType="multipart/form-data" data-netlify="true" netlify-honeypot="bot-field" action={B + "/dekujeme/"} className="grid gap-4 rounded-[8px] border border-black/10 bg-white p-6 md:p-8">
      <input type="hidden" name="form-name" value="poptavka" />
      <input type="hidden" name="stranka" value="" />
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label>Nevyplňujte <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 text-[16px] text-grey">Chci</legend>
        {VOLBY.map((v) => (
          <label key={v.id} className="cursor-pointer">
            <input type="radio" name="co" value={v.label} checked={co === v.id} onChange={() => setCo(v.id)} className="peer sr-only" />
            <span className="inline-block rounded-[3px] border border-black/25 px-4 py-2.5 text-[16px] peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-pink">{v.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="grid gap-1.5 text-[16px]">
        Druh a počet
        <input className={field} name="palety" value={palety} onChange={(e) => setPalety(e.target.value)} placeholder={NAPOVEDA[co]} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[16px]">
          Místo
          <input className={field} name="misto" placeholder="obec nebo PSČ" />
        </label>
        <label className="grid gap-1.5 text-[16px]">
          Jak často
          <select className={field} name="frekvence" defaultValue="Jednorázově">
            <option>Jednorázově</option>
            <option>Pravidelně</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[16px]">Jméno<input className={field} name="jmeno" required autoComplete="name" /></label>
        <label className="grid gap-1.5 text-[16px]">Firma<input className={field} name="firma" autoComplete="organization" /></label>
        <label className="grid gap-1.5 text-[16px]">E-mail<input className={field} name="email" type="email" required autoComplete="email" /></label>
        <label className="grid gap-1.5 text-[16px]">Telefon<input className={field} name="telefon" type="tel" autoComplete="tel" /></label>
      </div>
      <label className="grid gap-1.5 text-[16px]">
        Poznámka
        <textarea className={`${field} min-h-[110px]`} name="poznamka" placeholder={POZNAMKA[co]} />
      </label>
      {/* pole je ve formuláři vždy (Netlify ho musí znát na každé stránce), vidět je jen u výkupu a oprav */}
      <label className={`${FOTKA(co) ? "grid" : "hidden"} gap-1.5 text-[16px]`}>
        Fotka palet
        <input className={`${field} file:mr-4 file:rounded-[3px] file:border-0 file:bg-sand file:px-4 file:py-2 file:text-[15px] file:font-medium`} name="fotka" type="file" accept="image/*" disabled={!FOTKA(co)} />
        <span className="text-[15px] text-grey">Nemusíte, ale podle fotky řekneme cenu přesněji.</span>
      </label>
      <label className="flex items-start gap-3 text-[15px] leading-snug text-grey">
        <input type="checkbox" name="souhlas" value="ano" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#161314]" />
        <span>
          Souhlasím se zpracováním údajů kvůli vyřízení poptávky.{" "}
          <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4">Jak s údaji zacházíme</Link>
        </span>
      </label>
      <button type="submit" className="mt-2 rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark disabled:opacity-60">
        {co === "vykup" ? "Chci nabídku výkupu" : "Poslat poptávku"}
      </button>
      <p className="text-[15px] text-grey">Ozveme se a nabídku pošleme nejpozději další pracovní den.</p>
    </form>
  );
}
