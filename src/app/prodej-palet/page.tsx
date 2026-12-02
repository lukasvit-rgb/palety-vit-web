import type { Metadata } from "next";
import { PageHero, CtaBand, H2, WRAP } from "@/components/blocks";
import { B } from "@/lib/base";

export const metadata: Metadata = {
  title: "Použité EUR palety na prodej, třídy A a B",
  description: "Použité EUR palety 1200 × 800 ve třídách top, A a B, většinou skladem. Jednorázové palety, 1200 × 1000, atypy a ohrádky. Nabídka nejpozději další pracovní den.",
};

const TRIDY = [
  { t: "Top kvalita", d: "Jako nové. Nejvýš dva cykly, skladované v suchu. Bývá jich méně.", img: B + "/foto/lv-41.jpg", alt: "Světlé palety v top kvalitě" },
  { t: "EUR A, světlá", d: "Světlé dřevo, menší známky opotřebení.", img: B + "/foto/lv-87.jpg", alt: "Stoh světlých EUR palet" },
  { t: "EUR B, tmavá", d: "Tmavší dřevo, víc použité. Plně funkční.", img: B + "/foto/lv-80.jpg", alt: "Tmavší použité EUR palety" },
];

const KAMION = [
  ["Na sobě", "561", "17 ks ve sloupci, 33 míst"],
  ["Na sobě", "594", "18 ks ve sloupci, 33 míst"],
  ["V zámku", "700", "25 ks ve sloupci, 28 míst"],
  ["V zámku", "756", "27 ks ve sloupci, 28 míst"],
];

export default function Prodej() {
  return (
    <>
      <PageHero
        eyebrow="Prodej palet"
        title="Použité palety,"
        mark="většinou skladem"
        text="EUR palety a další rozměry pro výrobu, sklady a expedici. Řekněte nám, kolik jich potřebujete a kam, nabídku pošleme nejpozději další pracovní den."
        cta={{ label: "Poptat palety", href: "/kontakt/" }}
        img={B + "/foto/lv-87.jpg"}
        alt="Stoh použitých EUR palet v areálu Palety Vít"
        variant="photo"
      />

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="tridy">
        <div className="beat">
          <h2 data-motion="lines" className={H2}>Jakou kvalitu dostanete</h2>
          <p className="mt-3 max-w-2xl text-[18px] text-grey">U tříd A a B má každá paleta čitelné označení EPAL nebo EUR/UIC. Konečné zařazení dělá třídění u nás.</p>
        </div>
        <div className="mt-10 border-t border-ink">
          {TRIDY.map((c) => (
            <div key={c.t} className="grid items-center gap-6 border-b border-black/10 py-6 md:grid-cols-[220px_1fr]">
              <div className="aspect-[4/3] overflow-hidden rounded-[8px]"><img src={c.img} alt={c.alt} className="h-full w-full object-cover" loading="lazy" /></div>
              <div>
                <h3 className="text-[22px] font-semibold">{c.t}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-grey">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand" data-anchor="dalsi-palety">
        <div className={`${WRAP} grid gap-10 py-16 md:grid-cols-[1fr_1.4fr] md:py-20`}>
          <h2 data-motion="lines" className={`beat ${H2}`}>Další palety</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {["Jednorázové palety 1200 × 800", "Palety 1200 × 1000", "Atypické rozměry", "Paletové ohrádky a víka"].map((x) => (
              <li key={x} className="border-b border-black/10 py-4 text-[18px]">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="kamion">
        <div className="beat grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 data-motion="lines" className={H2}>Kolik palet se vejde do kamionu</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-grey">V zámku se jich vejde víc, takže doprava na kus vyjde levněji. Na sobě je ale chce většina firem, protože jdou rovnou do automatického zakladače.</p>
            <p className="mt-6 text-[18px] font-semibold">Používáte automatický zakladač? Pak vám palety naložíme na sobě.</p>
          </div>
          <div className="border-t border-ink">
            {KAMION.map(([z, n, d]) => (
              <div key={n} className="grid grid-cols-[1fr_auto] items-baseline border-b border-black/10 py-4">
                <div>
                  <div className="text-[18px] font-semibold">{z}</div>
                  <div className="font-mono text-[13px] text-grey">{d}</div>
                </div>
                <div className="tabular text-[34px] font-semibold">{n}<span className="ml-1 text-[16px] font-normal text-grey">ks</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2" data-anchor="doprava">
        <div className="relative min-h-[300px]"><img src={B + "/foto/lv-38.jpg"} alt="Palety naložené v kamionu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 data-motion="lines" className={H2}>Dovezeme je, nebo si pro ně přijeďte</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Vozíme po celé ČR, ideálně plný kamion. Menší množství domluvíme podle vzdálenosti. Dodání obvykle do několika dní.</p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Můžete si pro palety přijet do Lomničky. Po domluvě vás naložíme do 30 minut. Pondělí až pátek 7:00–15:00.</p>
        </div>
      </section>

      <CtaBand title="Napište, co potřebujete" text="Druh palet, počet, kam je vezeme a jestli na sobě, nebo v zámku." label="Poslat poptávku" />
    </>
  );
}
