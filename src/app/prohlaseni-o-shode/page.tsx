import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import { B } from "@/lib/base";
import { stranka } from "@/lib/sdileni";
import { WRAP } from "@/components/blocks";

/* Prohlášení o shodě EPAL palet podle PPWR (přání Lukáše 9. 12. 2026).
   Prohlášení vydává EPAL, ne my. Podle podmínek EPAL ho smí předávat výrobci a opravci s licencí EPAL,
   Palety Vít mají licenci CZ-326 (opravy EPAL 1). Zdroj: epal-pallets.org/eu-en/ppwr/declaration-of-conformity.
   Kopie PDF je verze 1.2 (červenec 2026). EPAL ho bude měnit, proto vždy i odkaz na aktuální verzi u EPAL. */

export const metadata: Metadata = stranka("uvod", "/prohlaseni-o-shode/", {
  title: "Prohlášení o shodě EPAL palet (PPWR)",
  description: "EU prohlášení o shodě podle článku 39 PPWR pro EPAL europalety ke stažení, s QR kódem EPAL na dodací list.",
});

const EPAL_PPWR = "https://ppwr.epal.eu";
const SOUBORY = "https://www.epal-pallets.org/fileadmin/user_upload/ntg_package/PPWR/Sprachen/CZ";
const DALSI: [string, string][] = [
  ["EPAL 2 paleta (1200 × 1000)", `${SOUBORY}/EPAL2/EU-DoC-PPWR_EPAL-2-pallets_CZ_Marked.pdf`],
  ["EPAL 3 paleta (1000 × 1200)", `${SOUBORY}/EPAL3/EU-DoC-PPWR_EPAL-3-pallets_CZ.pdf`],
  ["EPAL CP palety 1 až 9", `${SOUBORY}/CP/EU-DoC-PPWR_EPAL-CP1-9-pallets_CZ.pdf`],
  ["EPAL ohradová paleta", `${SOUBORY}/Gitterbox/EU-DoC-PPWR_EPAL-Box-pallets_CZ_marked.pdf`],
];

const TLACITKO = "inline-flex items-center gap-2 rounded-[3px] px-6 py-4 font-semibold transition-colors";

export default function ProhlaseniOShode() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className={`${WRAP} pb-14 pt-14 md:pb-20 md:pt-20`}>
          <p className="text-[16px] text-grey-light">Prohlášení o shodě (PPWR)</p>
          <h1 className="mt-5 max-w-[46rem] text-[clamp(2.3rem,4.6vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.02em]">Prohlášení o shodě pro EPAL palety</h1>
          <p className="mt-6 max-w-[42rem] text-[19px] leading-relaxed text-grey-soft">
            EPAL palety splňují požadavky nařízení EU o obalech a obalových odpadech (PPWR). Potvrzuje to EU prohlášení o shodě podle článku 39 PPWR, které vydává Evropská paletová asociace EPAL. Stáhněte si ho tady, nebo použijte QR kód.
          </p>
        </div>
      </section>

      <section className={`${WRAP} py-16 md:py-24`} data-anchor="ke-stazeni">
        <div className="grid gap-10 rounded-[6px] border border-black/10 bg-white p-6 md:grid-cols-[1fr_auto] md:gap-14 md:p-10">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight">EPAL europalety 1200 × 800</h2>
            <p className="mt-3 max-w-[36rem] text-[18px] leading-relaxed text-grey">EU prohlášení o shodě podle článku 39 PPWR pro nové i použité EPAL europalety (EPAL 1). Vydal EPAL, verze 1.2 z července 2026, česky.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={B + "/dokumenty/EPAL-europalety-prohlaseni-o-shode-PPWR-CZ-1.2.pdf"} download className={`${TLACITKO} bg-pink text-ink hover:bg-pink-dark`}>
                <FileDown size={18} strokeWidth={1.5} aria-hidden /> Stáhnout prohlášení (PDF, 3,7 MB)
              </a>
              <a href={EPAL_PPWR} target="_blank" rel="noopener" className={`${TLACITKO} border border-black/25 text-ink hover:border-ink`}>
                Aktuální verze u EPAL <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden />
              </a>
            </div>
            <p className="mt-6 max-w-[36rem] text-[15px] leading-relaxed text-grey">EPAL prohlášení průběžně upravuje podle toho, jak Evropská komise doplňuje prováděcí předpisy. Nejnovější verzi najdete vždy na webu EPAL.</p>
          </div>
          <figure className="w-full max-w-[220px] justify-self-start md:justify-self-end">
            <img src={B + "/dokumenty/EPAL-QR-prohlaseni-o-shode.png"} alt="QR kód EPAL, odkaz na prohlášení o shodě EPAL palet" width={220} height={220} className="h-auto w-full rounded-[3px] border border-black/10 bg-white p-3" />
            <figcaption className="mt-3 text-[14px] leading-snug text-grey">QR kód vede na stránku EPAL s prohlášeními. Můžete ho vytisknout na dodací list. <a href={B + "/dokumenty/EPAL-QR-prohlaseni-o-shode.png"} download className="font-medium text-ink underline underline-offset-4">Stáhnout QR kód</a></figcaption>
          </figure>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-[24px] font-semibold">Na které palety platí</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Jen na palety EPAL. Poznáte je podle značky EPAL v oválu na rohových špalcích, u novějších palet může být místo ní QR kód EPAL. Na palety bez značky EPAL, atypické palety a nové palety na míru se prohlášení nevztahuje.</p>
          </div>
          <div>
            <h2 className="text-[24px] font-semibold">Proč ho předáváme my</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Jsme licencovaný opravce EUR palet EPAL s licencí CZ-326. Podle podmínek EPAL proto smíme prohlášení i QR kód EPAL předávat zákazníkům. <Link href="/opravene-palety/" className="font-medium text-ink underline underline-offset-4">Naše licence EPAL a UIC</Link></p>
          </div>
        </div>

        <div className="mt-14 border-t border-black/10 pt-10">
          <h2 className="text-[24px] font-semibold">Další EPAL palety</h2>
          <p className="mt-3 text-[18px] text-grey">Česká prohlášení na webu EPAL:</p>
          <ul className="mt-5 grid gap-x-10 gap-y-3 text-[18px] sm:grid-cols-2">
            {DALSI.map(([t, href]) => (
              <li key={t}><a href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4">{t} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden /></a></li>
            ))}
          </ul>
          <p className="mt-8 max-w-[44rem] text-[15px] leading-relaxed text-grey">S dotazem k prohlášení se ozvěte nám na <a href="mailto:info@paletyvit.cz" className="underline underline-offset-4">info@paletyvit.cz</a>, nebo přímo EPAL na <a href="mailto:ppwr@epal-pallets.org" className="underline underline-offset-4">ppwr@epal-pallets.org</a>.</p>
        </div>
      </section>
    </>
  );
}
