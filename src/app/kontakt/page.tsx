import type { Metadata } from "next";
import { H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";
import { PrefillPaleta } from "@/components/prefill-paleta";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Zavolejte nebo napište. Pondělí až pátek 7:00–15:00. Lomnička 187, 666 01 Tišnov.",
};

const field = "w-full rounded-[3px] border border-black/20 bg-white px-4 py-3 text-[16px] transition-colors focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink";

export default function Kontakt() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <p className="text-[16px] text-grey-light">Kontakt</p>
          <h1 data-motion="words" className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            Zavolejte, <span className="mark">nebo napište</span>
          </h1>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <a href="tel:+420730154501" className="border-t border-line-dark pt-4">
              <div className="text-[14px] text-grey-light">Telefon</div>
              <div className="tabular mt-1 text-[22px] font-semibold">+420 730 154 501</div>
            </a>
            <a href="mailto:info@paletyvit.cz" className="border-t border-line-dark pt-4">
              <div className="text-[14px] text-grey-light">E-mail</div>
              <div className="mt-1 text-[22px] font-semibold">info@paletyvit.cz</div>
            </a>
            <div className="border-t border-line-dark pt-4">
              <div className="text-[14px] text-grey-light">Otevřeno</div>
              <div className="mt-1 text-[22px] font-semibold">Po–Pá 7:00–15:00</div>
            </div>
          </div>
          <p className="mt-6 text-[16px] text-grey-light">Výkup od soukromníků: Ondřej, <a className="underline underline-offset-4" href="tel:+420777501656">+420 777 501 656</a></p>
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.3fr] md:py-28`} data-anchor="poptavka" id="poptavka">
        <div className="beat">
          <h2 className={H2}>Co potřebujete?</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">Nabídku pošleme nejpozději další pracovní den.</p>
          <div className="mt-10">
            <h3 className="text-[22px] font-semibold">Kde nás najdete</h3>
            <p className="mt-2 text-[18px] text-grey">Lomnička 187, 666 01 Tišnov</p>
            <a className="mt-3 inline-block font-medium underline underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=Palety+V%C3%ADt+Lomni%C4%8Dka+187" target="_blank" rel="noopener">Navigovat →</a>
          </div>
          <div className="mt-10 font-mono text-[13px] leading-6 text-grey">
            Palety Vít s.r.o. · IČO 17811422<br />EPAL CZ-326 · EUR/UIC 008/2024 · ISPM 15 CZ-0753 HT
          </div>
        </div>
        {/* Netlify Forms: odeslání e-mailem, napojení do CRM později */}
        <form name="poptavka" method="POST" data-netlify="true" netlify-honeypot="bot-field" action={B + "/dekujeme/"} className="grid gap-4 rounded-[8px] border border-black/10 p-6 md:p-8">
          <input type="hidden" name="form-name" value="poptavka" />
          <p className="hidden"><label>Nevyplňujte: <input name="bot-field" /></label></p>
          <fieldset className="flex flex-wrap gap-2">
            <legend className="mb-2 text-[16px] text-grey">Chci</legend>
            {["Koupit palety", "Prodat palety", "Opravit palety"].map((v, i) => (
              <label key={v} className="cursor-pointer">
                <input type="radio" name="typ" value={v} defaultChecked={i === 0} className="peer sr-only" />
                <span className="inline-block rounded-[3px] border border-black/20 px-4 py-2.5 text-[16px] peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-pink">{v}</span>
              </label>
            ))}
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[16px]">Jméno<input className={field} name="jmeno" required autoComplete="name" /></label>
            <label className="grid gap-1.5 text-[16px]">Firma<input className={field} name="firma" autoComplete="organization" /></label>
            <label className="grid gap-1.5 text-[16px]">Telefon<input className={field} name="telefon" type="tel" autoComplete="tel" /></label>
            <label className="grid gap-1.5 text-[16px]">E-mail<input className={field} name="email" type="email" autoComplete="email" /></label>
          </div>
          <label className="grid gap-1.5 text-[16px]">Druh a počet palet<input className={field} name="palety" placeholder="např. EUR A, 561 ks na sobě" /></label>
          <label className="grid gap-1.5 text-[16px]">Místo<input className={field} name="misto" placeholder="obec nebo PSČ" /></label>
          <label className="grid gap-1.5 text-[16px]">Poznámka<textarea className={`${field} min-h-[110px]`} name="poznamka" /></label>
          <button type="submit" className="mt-2 rounded-[3px] bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-black">Poslat poptávku</button>
        </form>
        <PrefillPaleta />
      </section>
    </>
  );
}
