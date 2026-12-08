import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { LegacyScripts } from "@/components/legacy-scripts";
import { B } from "@/lib/base";

export const metadata: Metadata = {
  title: "Výkup palet, i poškozených",
  description: "Vykoupíme použité i poškozené dřevěné palety. Firmám přijedeme kamionem, soukromníkům zaplatíme hotově na místě. Lomnička u Tišnova.",
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/vykup-firmy.html"), "utf8")
  .replace(/(["'(])\/(vykup\/|vykup-palet\/|dekujeme\/|ochrana-osobnich-udaju\/)/g, `$1${B}/$2`)
  .replace(/href="\/"/g, `href="${B}/"`);
const SCRIPTS = [{ src: B + "/vykup/js/site.js" }, { src: B + "/vykup/js/obce.js" }, { src: B + "/vykup/js/story3d.js", module: true, when: "#pribeh" }];

export default function Vykup() {
  return (
    <>
      <link rel="stylesheet" href={B + "/vykup/vykup.css?v=15"} />
      {/* ROZCESTNÍK – černý rám, palety v hlavní roli */}
      <section className="relative overflow-hidden bg-ink text-white" data-anchor="rozcestnik">
        <div className="absolute inset-y-0 right-0 w-full md:w-[56%]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img src={B + "/foto/lv-80.jpg"} alt="Vykoupené palety v areálu Palety Vít" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#161314_0%,rgba(22,19,20,.55)_35%,rgba(22,19,20,.1)_75%)] md:bg-[linear-gradient(90deg,#161314_0%,rgba(22,19,20,0)_35%)]" />
        </div>
        <div className="relative mx-auto max-w-[1280px] px-6 pb-14 pt-16 md:px-12 md:pb-16 md:pt-24">
          <div className="beat max-w-[44rem]">
            <p className="text-[16px] text-grey-light">Výkup palet · Lomnička u Tišnova</p>
            <h1 data-motion="words" className="mt-5 text-[clamp(2.8rem,6.4vw,5.2rem)] font-semibold leading-[1.03] tracking-[-0.025em]">
              Vykoupíme vaše palety, <span className="mark">i ty rozbité.</span>
            </h1>
            <p className="mt-8 text-[18px] text-grey-light">Kolik jich máte?</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Link href="/vykup-palet/soukromnici/" className="rounded-[8px] bg-white p-7 text-ink transition-colors hover:bg-sand">
              <span className="text-[16px] text-grey">Soukromník</span>
              <b className="mt-1 block text-[28px] font-semibold">Mám pár palet</b>
              <p className="mt-2 text-[16px] leading-relaxed text-grey">Přivezete je k nám, před vámi je přebereme a zaplatíme hotově.</p>
              <span className="mt-4 inline-block font-semibold underline underline-offset-4">Jak to chodí →</span>
            </Link>
            <a href="#firma" className="rounded-[8px] bg-white p-7 text-ink transition-colors hover:bg-sand">
              <span className="text-[16px] text-grey">Firma</span>
              <b className="mt-1 block text-[28px] font-semibold">Máme jich stovky</b>
              <p className="mt-2 text-[16px] leading-relaxed text-grey">Přijedeme si pro ně kamionem. Nabídka, třídicí protokol a faktura.</p>
              <span className="mt-4 inline-block font-semibold underline underline-offset-4">Chci nabídku pro firmu →</span>
            </a>
          </div>
        </div>
      </section>
      <div className="vk" dangerouslySetInnerHTML={{ __html: html }} />
      <LegacyScripts scripts={SCRIPTS} />
    </>
  );
}
