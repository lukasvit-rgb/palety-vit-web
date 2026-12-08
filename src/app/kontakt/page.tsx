import type { Metadata } from "next";
import { H2, WRAP } from "@/components/blocks";
import { PoptavkaForm } from "@/components/poptavka-form";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Zavolejte nebo napište. Pondělí až pátek 7:00–15:30. Lomnička 187, 666 01 Tišnov.",
};


export default function Kontakt() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <p className="text-[16px] text-grey-light">Kontakt</p>
          <h1 data-motion="words" className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            Zavolejte, nebo napište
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
              <div className="mt-1 text-[22px] font-semibold">Po–Pá 7:00–15:30</div>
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
        <PoptavkaForm />
      </section>
    </>
  );
}
