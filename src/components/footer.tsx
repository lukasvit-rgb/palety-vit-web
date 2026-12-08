import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { B } from "@/lib/base";
import { SITE } from "@/content/videa";

export function Footer() {
  return (
    <footer className="bg-ink text-white" data-anchor="patička">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src={B + "/brand/palety_logo_white.svg"} alt="Palety Vít" width={96} height={36} className="h-9 w-auto" />
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-grey-light">
              Licencovaný opravce EUR palet EPAL a UIC. Prodej, výkup, třídění a opravy dřevěných palet.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-[#e3ddd3]" aria-label="Sociální sítě">
              {SITE.map((s) => (
                <li key={s.t}>
                  <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-white">
                    {s.t} <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-[16px] leading-8 text-[#e3ddd3]">
            <a href="tel:+420730154501" className="block hover:text-white">+420 730 154 501</a>
            <a href="mailto:info@paletyvit.cz" className="block hover:text-white">info@paletyvit.cz</a>
            <span className="block text-grey-light">Po–Pá 7:00–15:30</span>
          </div>
          <div className="text-[16px] leading-8 text-[#e3ddd3]">
            <Link href="/prodej-palet/" className="block hover:text-white">Prodej palet</Link>
            <Link href="/katalog/eur-paleta/" className="block hover:text-white">EUR palety</Link>
            <Link href="/paletove-ohradky/" className="block hover:text-white">Paletové ohrádky</Link>
            <Link href="/atypicke-palety/" className="block hover:text-white">Atypické palety</Link>
            <Link href="/vykup-palet/" className="block hover:text-white">Výkup palet</Link>
            <Link href="/opravene-palety/" className="block hover:text-white">Opravy palet</Link>
            <Link href="/vykup-palet/soukromnici/" className="block hover:text-white">Výkup od soukromníků</Link>
            <Link href="/kdo-jsme/" className="block hover:text-white">Kdo jsme</Link>
            <Link href="/kontakt/" className="block hover:text-white">Kontakt</Link>
            <Link href="/blog/" className="block hover:text-white">Blog</Link>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-line-dark pt-6 text-[13px] text-[#8f877b] md:flex-row md:justify-between">
          <span>Palety Vít s.r.o. · Lomnička 187, 666 01 Tišnov · IČO 17811422 · <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4 hover:text-white">Ochrana osobních údajů</Link></span>
          <details className="md:max-w-[60%] md:text-right">
            <summary className="cursor-pointer list-none hover:text-white">Autoři textur</summary>
            <p className="mt-2 leading-relaxed">Textury 3D palety: Oliver Eltinger, Wikimedia Commons, CC BY-SA 4.0. Bankovka: Wikimedia Commons, public domain. Obloha a povrchy: Poly Haven, CC0.</p>
          </details>
        </div>
      </div>
    </footer>
  );
}
