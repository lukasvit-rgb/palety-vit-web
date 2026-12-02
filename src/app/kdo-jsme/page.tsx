import type { Metadata } from "next";
import { CtaBand, H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

export const metadata: Metadata = {
  title: "Kdo jsme",
  description: "Bráchové Lukáš a Ondřej Vítovi a parta deseti lidí. Palety děláme od roku 2019 v Lomničce u Tišnova.",
};

const OSA = [
  ["2019", "První kamiony palet v Lomničce."],
  ["2020", "První zaměstnanec."],
  ["2021", "Nová střecha haly."],
  ["2022", "Přes 300 000 palet ročně. Nová podlaha v hale. Vzniká Palety Vít s.r.o."],
  ["2023", "Licence ISPM 15. Do firmy přichází Ondřej."],
  ["2024", "Licence EUR/UIC a EPAL CZ-326. Pásová pila na recyklaci. Nový pozemek a nový vjezd."],
];

export default function KdoJsme() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="mx-auto grid max-w-[1280px] md:grid-cols-[1fr_1.1fr]">
          <div className="beat px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">
            <p className="text-[16px] text-grey-light">Kdo jsme</p>
            <h1 data-motion="words" className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.022em]">
              Jsme Lukáš a Ondřej, <span className="mark">bráchové od palet</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-[#d8d1c6]">
              Palety Vít jsme založili na konci roku 2019 v Lomničce u Tišnova. Dnes je nás deset. Pořád ale jednáme napřímo: zvedneme telefon, řekneme cenu a termín na rovinu a pak to dodržíme.
            </p>
          </div>
          <div className="relative min-h-[340px] md:min-h-[520px]">
            {/* asset: brand-assets — areál z dronu; bratři až níž (prodáváme palety, ne bratry) */}
            <img src={B + "/foto/dji-0002.jpg"} alt="Areál Palety Vít v Lomničce z dronu" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className={`${WRAP} grid items-center gap-10 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="slovo">
        <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
          <img src={B + "/foto/lv-58.jpg"} alt="Lukáš a Ondřej Vítovi mezi paletami v hale" className="h-full w-full object-cover object-[50%_30%]" loading="lazy" />
        </div>
        <div className="beat">
        <h2 className={H2}>Co řekneme, platí</h2>
        <p className="mt-6 text-[clamp(1.3rem,2.2vw,1.7rem)] leading-[1.45]">
          V oboru se často slibuje hodně. My radši méně, a to pak platí. Nabídka nejpozději další pracovní den, palety skoro vždy skladem a kamion, který přijede, jak jsme se domluvili.
        </p>
        </div>
      </section>

      <section className="bg-sand" data-anchor="casova-osa">
        <div className={`${WRAP} py-20 md:py-24`}>
          <h2 className={`beat ${H2}`}>Jak jsme rostli</h2>
          <ol className="mt-10 border-t border-ink">
            {OSA.map(([r, t]) => (
              <li key={r} className="grid grid-cols-[90px_1fr] gap-6 border-b border-black/10 py-5 md:grid-cols-[160px_1fr]">
                <span className="font-mono text-[18px]">{r}</span>
                <span className="text-[18px]">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid md:grid-cols-2" data-anchor="areal">
        <div className="relative min-h-[320px]"><img src={B + "/foto/dji-0004.jpg"} alt="Sklad palet v areálu Palety Vít z dronu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Vlastní areál se skladem a halou</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Díky němu máme skoro vždy dost palet skladem. Kolem 30 000 kusů.</p>
        </div>
      </section>

      <CtaBand title="Zavolejte nám" text="+420 730 154 501 · info@paletyvit.cz" />
    </>
  );
}
