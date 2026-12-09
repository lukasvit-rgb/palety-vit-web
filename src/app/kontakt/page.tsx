import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import { H2, WRAP } from "@/components/blocks";
import { PoptavkaForm } from "@/components/poptavka-form";
import { B, velka } from "@/lib/base";
import { MapaGoogle } from "@/components/mapa-google";

export const metadata: Metadata = stranka("kontakt", "/kontakt/", {
  title: "Kontakt | Palety Vít, Lomnička 187, Tišnov",
  description: "Zavolejte nebo napište. Pondělí až pátek 7:00–15:30. Lomnička 187, 666 01 Tišnov. Palety Vít s.r.o., IČO 17811422.",
});

/* Kontakt (doplněno 8. 12. 2026 na přání Lukáše): kde nás najdete, otevírací doba a údaje o firmě.
   Údaje o firmě z obchodního rejstříku (ARES, 8. 12. 2026): C 131622 u Krajského soudu v Brně, DIČ CZ17811422.
   Mapa jen jako odkaz: vložená mapa by ukládala cookies třetích stran. */

const ADRESA = "Lomnička 187, 666 01 Tišnov";
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Palety+V%C3%ADt+Lomni%C4%8Dka+187";
const MAPY = "https://mapy.cz/zakladni?q=Lomni%C4%8Dka%20187%2C%20666%2001";

const HODINY: [string, string][] = [
  ["Pondělí až pátek", "7:00–15:30"],
  ["Sobota a neděle", "zavřeno"],
];

const FIRMA: [string, string][] = [
  ["Obchodní firma", "Palety Vít s.r.o."],
  ["Sídlo a provozovna", "Lomnička 187, 666 01 Tišnov"],
  ["IČO", "17811422"],
  ["DIČ", "CZ17811422"],
  ["Zápis", "Obchodní rejstřík vedený Krajským soudem v Brně, oddíl C, vložka 131622"],
  ["Licence", "EPAL CZ-326 · EUR/UIC 008/2024 · ISPM 15 CZ-0753 HT"],
];

/* Lidé (podle dosavadního webu paletyvit.cz, 8. 12. 2026). Fotky: profi focení 2024 (portréty Lukáše a Ondřeje). */
const LIDE = [
  { jmeno: "Bc. Lukáš Vít", role: "jednatel", co: "Nabídky pro firmy, prodej i výkup palet.", tel: "+420 730 154 501", mail: "lukas.vit@paletyvit.cz", foto: "lukas.webp" },
  { jmeno: "Ondřej Vít", role: "obchodní manažer", co: "Prodej a výkup palet. Soukromníci mu můžou psát i přes WhatsApp.", tel: "+420 777 501 656", mail: "ondrej.vit@paletyvit.cz", foto: "ondrej.webp" },
];

export default function Kontakt() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="beat mx-auto max-w-[1280px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
          <p className="text-[16px] text-grey-light">Kontakt</p>
          <h1 data-motion="words" className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
            Zavolejte, nebo <span className="mark">napište</span>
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
            <a href="#kde" className="border-t border-line-dark pt-4">
              <div className="text-[14px] text-grey-light">Otevřeno</div>
              <div className="mt-1 text-[22px] font-semibold">Po–Pá 7:00–15:30</div>
            </a>
          </div>
        </div>
      </section>

      <section className={`${WRAP} py-16 md:py-20`} data-anchor="lide" id="lide">
        <h2 className={`beat ${H2}`}>S kým budete mluvit</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {LIDE.map((l) => (
            <div key={l.mail} className="flex flex-col gap-5 rounded-[8px] border border-black/10 p-6 sm:flex-row md:p-7">
              <img src={`${B}/foto/${l.foto}`} alt={l.jmeno} width={88} height={88} className="h-[88px] w-[88px] shrink-0 rounded-full object-cover" loading="lazy" />
              <div className="min-w-0">
                <p className="text-[22px] font-semibold leading-tight">{l.jmeno}</p>
                <p className="mt-1 text-[16px] text-grey">{l.role}</p>
                <p className="mt-3 text-[16px] leading-relaxed">{l.co}</p>
                <div className="mt-4 grid gap-1 text-[17px]">
                  <a href={`tel:${l.tel.replace(/ /g, "")}`} className="tabular font-semibold underline-offset-4 hover:underline">{l.tel}</a>
                  <a href={`mailto:${l.mail}`} className="break-words underline underline-offset-4">{l.mail}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2" data-anchor="kde" id="kde">
        <div className="relative min-h-[300px] md:order-2">
          {/* asset: brand-assets — dron, areál v Lomničce 17. 10. 2026 */}
          <img {...velka(B + "/foto/dji-0160.webp", "(min-width: 768px) 50vw, 100vw")} alt="Areál Palety Vít v Lomničce u Tišnova z dronu: haly, stohy palet a příjezdová cesta" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Kde nás najdete</h2>
          <p className="mt-4 text-[22px] font-semibold">{ADRESA}</p>
          <p className="mt-2 max-w-lg text-[18px] leading-relaxed text-grey">Areál je v Lomničce u Tišnova, severně od Brna. Pro palety si můžete přijet. Po domluvě vás naložíme do 30 minut.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={GOOGLE} target="_blank" rel="noopener" className="rounded-[3px] bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-ink-2">Navigovat v Google Mapách</a>
            <a href={MAPY} target="_blank" rel="noopener" className="rounded-[3px] border border-ink px-6 py-4 font-semibold transition-colors hover:bg-ink hover:text-white">Otevřít v Mapy.cz</a>
          </div>
          <h3 className="mt-12 text-[22px] font-semibold">Otevírací doba</h3>
          <dl className="mt-3 max-w-md border-t border-ink">
            {HODINY.map(([d, h]) => (
              <div key={d} className="grid grid-cols-[1fr_auto] border-b border-black/10 py-3 text-[18px]">
                <dt>{d}</dt>
                <dd className="tabular font-semibold">{h}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-sand" data-anchor="mapa">
        <div className={`${WRAP} pb-16 pt-16 md:pb-20 md:pt-20`}>
          <MapaGoogle />
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-[1fr_1.3fr] md:py-28`} data-anchor="poptavka" id="poptavka">
        <div className="beat">
          <h2 className={H2}>Co potřebujete?</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-grey">Vyplňte, co víte. Na zbytek se doptáme. Nabídku pošleme nejpozději další pracovní den.</p>
        </div>
        <PoptavkaForm />
      </section>

      <section className="border-t border-black/10" data-anchor="firma" id="firma">
        <div className={`${WRAP} py-16 md:py-20`}>
          <h2 className={`beat ${H2}`}>Údaje o firmě</h2>
          <dl className="mt-8 border-t border-ink">
            {FIRMA.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-black/10 py-4 md:grid-cols-[240px_1fr] md:items-baseline">
                <dt className="text-[16px] text-grey">{k}</dt>
                <dd className="text-[18px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
