import Link from "next/link";
import { NastaveniCookies } from "@/components/mereni";
import { B } from "@/lib/base";
import { SITE } from "@/content/videa";
import { IkonaSite } from "./ikony-siti";

/* Patička: kontakt velkým písmem, menu ve třech pojmenovaných sloupcích, sítě jako tlačítka.
   Všechno v plné bílé, ať se na černé neztrácí (připomínka Lukáše 8. 12. 2026). */

const MENU: { t: string; odkazy: [string, string][] }[] = [
  { t: "Palety", odkazy: [["Prodej palet", "/prodej-palet/"], ["EUR palety", "/katalog/eur-paleta/"], ["Atypické palety", "/atypicke-palety/"], ["Paletové ohrádky", "/paletove-ohradky/"], ["Zakázková výroba", "/zakazkova-vyroba/"]] },
  { t: "Služby", odkazy: [["Výkup palet", "/vykup-palet/"], ["Výkup od soukromníků", "/vykup-palet/soukromnici/"], ["Licence EPAL a UIC", "/opravene-palety/"], ["Prohlášení o shodě (PPWR)", "/prohlaseni-o-shode/"]] },
  { t: "Firma", odkazy: [["Kdo jsme", "/kdo-jsme/"], ["Hledáme opraváře palet", "/prace/"], ["Aktuality", "/aktuality/"], ["Blog", "/blog/"], ["Kontakt", "/kontakt/"]] },
];

const NADPIS = "text-[14px] text-grey-light";
const ODKAZ = "underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink text-white" data-anchor="patička">
      <div className="mx-auto max-w-[1280px] px-6 pb-10 pt-16 md:px-12 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-8">
          <div className="col-span-2 lg:col-span-1">
            <img src={B + "/brand/palety_logo_white.svg"} alt="Palety Vít" width={96} height={36} className="h-9 w-auto" />
            <a href="tel:+420730154501" className={`tabular mt-8 block text-[28px] font-semibold leading-tight tracking-[-0.01em] ${ODKAZ}`}>+420 730 154 501</a>
            <a href="mailto:info@paletyvit.cz" className={`mt-2 block text-[18px] ${ODKAZ}`}>info@paletyvit.cz</a>
            <p className="mt-4 text-[16px] leading-relaxed text-grey-soft">
              Pondělí až pátek 7:00–15:30<br />
              Lomnička 187, 666 01 Tišnov
            </p>
          </div>
          {MENU.map((s) => (
            <nav key={s.t} aria-label={s.t}>
              <h2 className={NADPIS}>{s.t}</h2>
              <ul className="mt-4 grid gap-3 text-[17px] font-medium">
                {s.odkazy.map(([t, href]) => (
                  <li key={href}><Link href={href} className={ODKAZ}>{t}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-8 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[18px] font-semibold">Sledujte, co se u nás děje</h2>
          <ul className="flex flex-wrap gap-3" aria-label="Sociální sítě">
            {SITE.map((s) => (
              <li key={s.t}>
                <a href={s.href} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2.5 rounded-[3px] border border-white/60 px-4 text-[16px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink">
                  <IkonaSite sit={s.t} /> {s.t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-[13px] text-grey-light md:flex-row md:justify-between">
          <span>Palety Vít s.r.o. · Lomnička 187, 666 01 Tišnov · IČO 17811422 · DIČ CZ17811422 · C 131622 vedená u Krajského soudu v Brně · <Link href="/kontakt/#firma" className="underline underline-offset-4 hover:text-white">Údaje o firmě</Link> · <Link href="/obchodni-podminky/" className="underline underline-offset-4 hover:text-white">Obchodní podmínky</Link> · <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4 hover:text-white">Ochrana osobních údajů</Link><NastaveniCookies className="underline underline-offset-4 hover:text-white" /></span>
          <details className="md:max-w-[50%] md:text-right">
            <summary className="cursor-pointer list-none hover:text-white">Autoři textur</summary>
            <p className="mt-2 leading-relaxed">Textury 3D palety: Oliver Eltinger, Wikimedia Commons, CC BY-SA 4.0. Bankovka: Wikimedia Commons, public domain. Obloha a povrchy: Poly Haven, CC0.</p>
          </details>
        </div>
        {/* přiznání AI (Lukáš 8. 12. 2026): krátce a viditelně, ne schované v rozbalovacím odkazu */}
        <p className="mt-4 max-w-[52rem] text-[13px] leading-relaxed text-grey-light">
          Texty webu a 3D modely palet jsme připravili s pomocí umělé inteligence a každý jsme zkontrolovali. Fotky a videa jsou skutečné, z našeho provozu.
        </p>
      </div>
    </footer>
  );
}
