import type { Metadata } from "next";
import { PageHero, PoptavkaSekce, H2, WRAP } from "@/components/blocks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { B, fotoTrida } from "@/lib/base";

export const metadata: Metadata = {
  title: "Použité EUR palety na prodej: třídy Top, A a B i nové",
  description: "EUR palety 1200 × 800 nové a použité ve třídách Top, A a B, skladem. Jednorázové palety, 1200 × 1000, atypické palety, ohrádky a opravené palety. Nabídka nejpozději další pracovní den.",
};

/* Třídy EUR palet: 3D model v odstínu třídy + skutečná fotka. Fakta z katalogu a Product DNA (použité EUR palety). */
const TRIDY = [
  { t: "Nová", stav: "Nepoužitá", d: "Z čistého světlého dřeva, se značkou EPAL nebo EUR/UIC.", m: "eur-nova", foto: B + "/foto/produkty/eur-nova.jpg", alt: "Nová EUR paleta" },
  { t: "Top", stav: "Nejvýš dva cykly", d: "Jako nová, skladovaná v suchu. Bývá jich méně.", m: "eur-top", foto: B + "/foto/lv-41.jpg", alt: "Světlé palety v top kvalitě ve skladu" },
  { t: "Třída A, světlá", stav: "Menší známky použití", d: "Převážně světlé dřevo. Dřevo smí být lehce naštípnuté.", m: "eur-a", foto: B + "/foto/produkty/eur-a-svetla.jpg", alt: "Použitá EUR paleta třídy A, světlá" },
  { t: "Třída B, tmavá", stav: "Víc cyklů", d: "Tmavší dřevo, plně funkční. Unese stejně jako áčko a dá se dál měnit.", m: "eur-b", foto: B + "/foto/produkty/eur-b-tmava.jpg", alt: "Použitá EUR paleta třídy B, tmavší" },
];

/* Další sortiment. Atypy jsou na objednávku podle zásob z výkupu: nikdy nepsat „skladem“. */
const DALSI: { t: string; d: string; kvalita: string; dostupnost?: string; m: string; href: string }[] = [
  { t: "Jednorázové palety 1200 × 800", d: "Bez značky EUR, pro zboží, které se vám nevrací. Ve třech nosnostech, nejsilnější unese 1 300 kg.", kvalita: "Použité, mix světlých a tmavých", dostupnost: "Skladem", m: "jednorazova-karta", href: "/katalog/paleta-1200x800-jednorazova/" },
  { t: "Palety 1200 × 1000", d: "Klasická, CP1 nebo rámová, nosnost od 1 000 kg. Každé provedení třídíme zvlášť.", kvalita: "Použité, světlé i tmavé", dostupnost: "Skladem", m: "paleta-1200x1000", href: "/katalog/paleta-1200x1000/" },
  { t: "Atypické palety", d: "Chemické palety CP, čtvercové 1000 až 1150 mm a půlpalety 800 × 600.", kvalita: "Použité, z našeho výkupu", dostupnost: "Na objednávku", m: "paleta-cp3-1140x1140", href: "/atypicke-palety/" },
  { t: "Paletové ohrádky a víka", d: "Skládací dřevěné ohrádky 1200 × 800 na europaletu a víka.", kvalita: "Použité světlé i tmavé, nové", dostupnost: "Použité ohrádky skladem, nové na objednávku", m: "paletovy-nastavec-1200x800", href: "/paletove-ohradky/" },
  { t: "Opravené EUR palety", d: "Vyměněná prkna a špalíky. Opravujeme s licencí EPAL i UIC.", kvalita: "Opravené, s licencí", m: "opravena", href: "/opravene-palety/" },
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
        title="Použité palety"
        mark="skladem"
        text="EUR palety a další rozměry pro výrobu, sklady a expedici. Řekněte nám, kolik jich potřebujete a kam, nabídku pošleme nejpozději další pracovní den."
        cta={{ label: "Poptat palety", href: "#poptavka" }}
        img={B + "/foto/lv-87.jpg"}
        alt="Stoh použitých EUR palet v areálu Palety Vít"
        variant="photo"
      />

      <section className="bg-sand" data-anchor="tridy" id="tridy">
        <div className={`${WRAP} py-20 md:py-28`}>
          <div className="beat grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div>
              <h2 className={H2}>EUR palety ve čtyřech třídách</h2>
              <p className="mt-3 max-w-xl text-[18px] leading-relaxed text-grey">Každou paletu projdeme ručně a zařadíme do třídy. Dostanete tu, kterou jste objednali, a platíte jen za kvalitu, kterou potřebujete.</p>
            </div>
            <p className="font-mono text-[14px] leading-relaxed text-grey md:text-right">1200 × 800 × 144 mm<br />nosnost až 1 500 kg<br />značka EPAL nebo EUR/UIC</p>
          </div>
          <div className="mt-10 border-t border-ink">
            {TRIDY.map((c) => (
              <div key={c.t} className="grid grid-cols-2 items-center gap-x-6 gap-y-4 border-b border-black/10 py-6 md:grid-cols-[280px_1fr_220px] md:gap-x-10">
                {/* 3D model v odstínu třídy, pozadí splývá se sekcí */}
                <img src={`${B}/foto/3d/${c.m}.jpg`} alt={`${c.t}: 3D model EUR palety`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figure className="m-0 md:order-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-black/10 bg-white">
                    <img src={c.foto} alt={c.alt} className={`${fotoTrida(c.foto)} ${c.foto.includes("/foto/produkty/") ? "scale-[1.5]" : ""}`} loading="lazy" />
                  </div>
                  <figcaption className="mt-1.5 font-mono text-[12px] text-grey">Skutečná fotka</figcaption>
                </figure>
                <div className="col-span-2 md:order-2 md:col-span-1">
                  <p className="font-mono text-[13px] text-grey">{c.stav}</p>
                  <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.01em]">{c.t}</h3>
                  <p className="mt-2 max-w-lg text-[18px] leading-relaxed text-grey">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-start">
            <p className="max-w-xl text-[16px] leading-relaxed text-grey">U tříd A a B má každá paleta aspoň jedno čitelné označení EPAL nebo EUR/UIC na každé straně. Kvalitu třídění každý měsíc kontroluje nezávislý inspektor.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-medium md:justify-end">
              <Link href="/katalog/eur-paleta/" className="inline-flex items-center gap-1.5 underline underline-offset-4">Parametry EUR palety <ArrowRight size={16} strokeWidth={1.5} /></Link>
              <a href="#poptavka" className="inline-flex items-center gap-1.5 underline underline-offset-4">Poptat EUR palety <ArrowRight size={16} strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${WRAP} py-20 md:py-28`} data-anchor="dalsi-palety">
        <div className="beat flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className={H2}>Co dalšího prodáváme</h2>
            <p className="mt-3 max-w-xl text-[18px] leading-relaxed text-grey">Další rozměry, ohrádky a opravené palety. U každého vidíte, v jaké kvalitě je máme a jestli jsou skladem.</p>
          </div>
          <Link href="/katalog/" className="inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">Celý katalog s parametry <ArrowRight size={16} strokeWidth={1.5} /></Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DALSI.map((x) => (
            <Link key={x.t} href={x.href} className="group flex flex-col overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40">
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img src={`${B}/foto/3d/${x.m}.jpg`} alt={`${x.t}: 3D model`} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] font-semibold">{x.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{x.d}</p>
                <dl className="mt-5 border-t border-black/10 text-[15px]">
                  <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-black/10 py-2.5">
                    <dt className="text-grey">Kvalita</dt>
                    <dd className="font-medium">{x.kvalita}</dd>
                  </div>
                  {x.dostupnost && (
                    <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-black/10 py-2.5">
                      <dt className="text-grey">Dostupnost</dt>
                      <dd className="font-medium">{x.dostupnost}</dd>
                    </div>
                  )}
                </dl>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[16px] font-medium underline-offset-4 group-hover:underline">
                  Zjistit víc <ArrowRight size={16} strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          ))}
          <div className="flex flex-col justify-between rounded-[8px] bg-ink p-8 text-white">
            <div>
              <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.01em]">Nevíte, kterou třídu nebo rozměr vybrat?</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#d8d1c6]">Napište nám, co na paletách vozíte a kam. Poradíme a nabídku pošleme nejpozději další pracovní den.</p>
            </div>
            <a href="#poptavka" className="mt-8 inline-block self-start rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat palety</a>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="kamion">
        <div className={`${WRAP} py-20 md:py-28`}>
        <div className="beat grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className={H2}>Kolik palet se vejde do kamionu</h2>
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
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2" data-anchor="doprava">
        <div className="relative min-h-[300px]"><img src={B + "/foto/lv-38.jpg"} alt="Palety naložené v kamionu" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className={H2}>Dovezeme je, nebo si pro ně přijeďte</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Vozíme po celé ČR, ideálně plný kamion. Menší množství domluvíme podle vzdálenosti. Termín dodání vám napíšeme v nabídce a ten platí.</p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">Můžete si pro palety přijet do Lomničky. Po domluvě vás naložíme do 30 minut. Pondělí až pátek 7:00–15:00.</p>
        </div>
      </section>

      <PoptavkaSekce co="palety" title="Napište, co potřebujete" text="Druh palet, počet, kam je vezeme a jestli na sobě, nebo v zámku. Nabídku pošleme nejpozději další pracovní den." />
    </>
  );
}
