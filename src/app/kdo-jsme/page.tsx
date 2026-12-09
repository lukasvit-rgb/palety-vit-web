import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stranka } from "@/lib/sdileni";
import { CtaBand, H2, WRAP, PageHero } from "@/components/blocks";
import { B, velka } from "@/lib/base";

export const metadata: Metadata = stranka("kdo-jsme", "/kdo-jsme/", {
  title: "Kdo jsme | Palety Vít, Lomnička u Tišnova",
  description: "Bráchové Lukáš a Ondřej Vítovi a parta deseti lidí. Palety vykupujeme, třídíme, opravujeme a prodáváme v Lomničce u Tišnova.",
});

const OSA = [
  ["2019", "První kamiony palet v Lomničce."],
  ["2020", "První zaměstnanec."],
  ["2021", "Nová střecha haly."],
  ["2022", "Přes 300 000 palet ročně. Nová podlaha v hale. Vzniká Palety Vít s.r.o."],
  ["2023", "Licence ISPM 15. Do firmy přichází Ondřej."],
  ["2024", "Licence EUR/UIC a EPAL CZ-326. Pásová pila na recyklaci. Nový pozemek a nový vjezd."],
  // 2025 se navenek neuvádí (rozhodnutí Lukáše); osa končí letoškem, ať nepůsobí neaktuálně (bod 14 Ondřeje)
  ["2026", "Nový web: palety na výkup si vyberete předem, paletu na míru si navrhnete sami."],
];

export default function KdoJsme() {
  return (
    <>
      {/* areál z dronu; bratři až níž (prodáváme palety, ne bratry) */}
      <PageHero
        eyebrow="Kdo stojí za Palety Vít"
        title="Jsme Lukáš a Ondřej, bráchové"
        mark="od palet"
        text="Palety Vít jsme založili na konci roku 2019 v Lomničce u Tišnova. Dnes je nás deset. Pořád ale jednáme napřímo: zvedneme telefon, řekneme cenu a termín na rovinu a pak to dodržíme."
        img={B + "/foto/dji-0002.webp"}
        alt="Areál Palety Vít v Lomničce z dronu"
        variant="photo"
      />

      <section className={`${WRAP} grid items-center gap-10 py-20 md:grid-cols-[1fr_1.2fr] md:py-28`} data-anchor="slovo">
        <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
          <img {...velka(B + "/foto/lv-58.webp", "(min-width: 768px) 50vw, 100vw")} alt="Lukáš a Ondřej Vítovi mezi paletami v hale" className="h-full w-full object-cover object-[50%_30%]" loading="lazy" />
        </div>
        <div className="beat">
        <h2 className={H2}>Co řekneme, to platí</h2>
        <p className="mt-6 text-[clamp(1.3rem,2.2vw,1.7rem)] leading-[1.45]">
          V oboru se často slibuje hodně. My radši méně, a to pak platí. Nabídka nejpozději další pracovní den, palety skladem a kamion, který přijede, jak jsme se domluvili.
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
          <Link href="/aktuality/" className="mt-8 inline-flex items-center gap-2 text-[18px] font-semibold underline underline-offset-4">Co je u nás nového <ArrowRight size={18} strokeWidth={1.5} aria-hidden /></Link>
        </div>
      </section>

      <section className="grid md:grid-cols-2" data-anchor="areal">
        <div className="relative min-h-[320px]"><img {...velka(B + "/foto/dji-0004.webp", "(min-width: 768px) 50vw, 100vw")} alt="Sklad palet v areálu Palety Vít z dronu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Vlastní areál se skladem a halou</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Díky němu držíme skladem kolem 30 000 palet.</p>
        </div>
      </section>

      <CtaBand title="Zavolejte nám" text="+420 730 154 501 · info@paletyvit.cz" />
    </>
  );
}
