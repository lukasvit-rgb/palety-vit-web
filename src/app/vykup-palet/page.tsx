import Link from "next/link";
import { stranka } from "@/lib/sdileni";
import type { Metadata } from "next";
import { PoptavkaSekce, H2, WRAP, Nadpis1 } from "@/components/blocks";
import { Kroky, Otazky, type Krok } from "@/components/kroky";
import { B, velka } from "@/lib/base";
import { JsonLd, FIRMA, CR, drobecky } from "@/lib/jsonld";
import { WEB } from "@/lib/sdileni";

/* Výkup palet pro firmy ve stejných blocích jako Prodej (přestavba 8. 12. 2026, dřív vložená samostatná stránka s animací).
   Fakta z Product DNA výkupu verze 3 (schválil Lukáš 7. 12. 2026): jedna konečná cena u vás, protokol do 5 pracovních dnů,
   první obchod placený ihned. Termín svozu neslibovat napevno (jezdí externí dopravci), slib „vezmeme celý dvůr“ nepoužívat,
   dojezd 40 km / 100 ks je interní údaj. Ukázku protokolu zatím neukazovat, jen popsat, co obsahuje. */

export const metadata: Metadata = stranka("vykup-palet", "/vykup-palet/", {
  title: "Výkup palet a europalet, i poškozených, celá ČR",
  description: "Vykoupíme europalety, jednorázové palety, atypy, gitterboxy a MARS bedny, i poškozené, po celé ČR. Nabídka s konečnou cenou nejpozději další pracovní den.",
});

const KROKY: Krok[] = [
  { kdy: "začínáte vy", t: "Fotka a počet", d: "Vyfotíte palety a napíšete nám druh, počet a místo. Stačí fotka z mobilu.", img: "krok-dvur", alt: "Stohy použitých palet různých druhů, 3D model" },
  { kdy: "další pracovní den", t: "Nabídka s cenou u vás", d: "Dostanete jednu konečnou cenu za palety u vás na dvoře. Doprava už je v ní, nic se neodečítá.", img: "krok-nabidka", alt: "Tři palety různého druhu a stavu vedle sebe, 3D model" },
  { kdy: "v domluveném termínu", t: "Odvoz kamionem", d: "Kamion vezme najednou všechny druhy, které vykupujeme. Naložíte ho svým vozíkem.", img: "krok-odvoz", alt: "Sloupce palet připravené k nakládce, 3D model" },
  { kdy: "do 5 pracovních dnů", t: "Protokol a peníze", d: "Palety roztřídíme kus po kusu. V protokolu vidíte, kolik kusů bylo jakých a za kolik. Podle něj vystavíte fakturu.", img: "krok-protokol", alt: "Palety roztříděné do tří stohů: světlé, tmavé a k opravě, 3D model" },
];

const BEREME: [string, string, string?][] = [
  ["EUR palety A i B", "1200 × 800"],
  ["Poškozené EUR palety", "opravíme", "/opravene-palety/"],
  ["Standardní palety, i jednorázové", "1200 × 800"],
  ["Palety 1200 × 1000 a chemické CP", "CP1, CP2, CP3, CP9"],
  ["Čtvercové palety", "1000 až 1150 mm"],
  ["Paletové ohrádky a půlpalety", "", "/paletove-ohradky/"],
  ["Gitterboxy a MARS bedny", "i poškozené"],
];

const CISLA = [
  ["300 000", "palet ročně projde naším areálem"],
  ["30 000", "palet držíme skladem"],
  ["5", "pracovních dnů nejdéle trvá třídění"],
  ["od 2019", "vykupujeme palety"],
];

const FOTKY = [
  { src: "/foto/dji-0002.webp", alt: "Areál Palety Vít v Lomničce u Tišnova z dronu", t: "Náš areál v Lomničce u Tišnova", velka: true },
  { src: "/foto/lv-38.webp", alt: "Palety naložené v kamionu", t: "Naložený kamion" },
  { src: "/foto/lv-27.webp", alt: "Nové špalíky se značkou CZ-0753 HT připravené na opravy palet", t: "Co jde opravit, opravíme" },
];

const DUVODY = [
  ["Jeden odběratel na všechny druhy", "EUR palety, jednorázové, atypy, ohrádky i gitterboxy odvezeme jedním svozem. Bereme i poškozené. Co nevykupujeme, řekneme předem podle fotek."],
  ["Vidíte, za co platíme", "Ke každému svozu dostanete třídicí protokol po druzích a stavech. Podle něj vystavíte fakturu."],
  ["Jeden člověk, jeden telefon", "Nabídku, termín i platbu s vámi řeší Lukáš Vít. Voláte rovnou jemu."],
];

/* Za kolik palety vykoupíme (SEO texty, schválil Lukáš 9. 12. 2026): bez čísel, ceny jen v nabídce. */
const CENA_ZAVISI = [
  ["Druh palet", "europalety, jednorázové, atypy, gitterboxy"],
  ["Stav", "celé, k opravě, nebo jen na materiál"],
  ["Počet kusů", ""],
  ["Vzdálenost", "od Lomničky u Tišnova"],
];

const FAQ: [string, string][] = [
  ["Hledáte, kam dát palety za odvoz?", "Nevyhazujte je. Vykoupíme je, i poškozené, a odvoz zajistíme. Pošlete fotky a počet a nabídku máte nejpozději další pracovní den."],
  ["Kdy dostaneme peníze?", "První obchod platíme hned. U dalších se domluvíme na splatnosti."],
  ["Jinde nám nabízí víc.", "Cena je jedna věc. Druhá je, jestli si pro palety opravdu přijedou, kdy je roztřídí a kdy zaplatí. U nás máte třídění do 5 pracovních dnů, protokol a první obchod placený hned."],
  ["Kdo palety naloží?", "Přijede kamion, naložení je na vás. Potřebujete k tomu vozík a obsluhu. Když je nemáte, řekněte to předem, zkusíme najít řešení."],
  ["Co když přijede něco jiného, než jsme popsali?", "Ozveme se vám dřív, než pošleme protokol. Rozdíl pak vidíte v protokolu po kusech."],
  ["Už palety vozíme někomu jinému.", "V pořádku. Zkusme jeden kamion, nebo palety, které váš výkupce nebere: poškozené, jednorázové, atypy, gitterboxy."],
  ["Máme jich jen pár desítek.", "V okolí Lomničky přijedeme i pro menší množství, domluvíme se. Nebo je přivezte k nám, pondělí až pátek 7:00–15:30."],
];

/* Služba pro vyhledávače a AI asistenty. Bez cen a bez interního dojezdu. */
const LD = {
  "@type": "Service",
  "@id": `${WEB}/vykup-palet/#sluzba`,
  name: "Výkup použitých a poškozených palet pro firmy",
  serviceType: "Výkup palet",
  url: `${WEB}/vykup-palet/`,
  description: "Vykoupíme použité i poškozené dřevěné palety, gitterboxy a MARS bedny. Nabídku s jednou konečnou cenou u vás pošleme nejpozději další pracovní den, odvezeme kamionem a do 5 pracovních dnů dostanete třídicí protokol.",
  provider: FIRMA,
  areaServed: CR,
  audience: { "@type": "BusinessAudience", name: "Firmy" },
};

export default function Vykup() {
  return (
    <>
      <JsonLd data={LD} />
      {/* ROZCESTNÍK – černý rám, palety v hlavní roli */}
      <section className="relative overflow-hidden bg-ink text-white" data-anchor="rozcestnik">
        <div className="absolute inset-y-0 right-0 w-full md:w-[56%]">
          {/* asset: brand-assets — profi focení 2024 */}
          <img {...velka(B + "/foto/lv-80.webp", "(min-width: 768px) 56vw, 100vw")} alt="Vykoupené palety v areálu Palety Vít" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#161314_0%,rgba(22,19,20,.55)_35%,rgba(22,19,20,.1)_75%)] md:bg-[linear-gradient(90deg,#161314_0%,rgba(22,19,20,0)_35%)]" />
        </div>
        <div className="relative mx-auto max-w-[1280px] px-6 pb-14 pt-16 md:px-12 md:pb-16 md:pt-24">
          <div className="beat max-w-[44rem]">
            <Nadpis1 eyebrow="Výkup palet · Lomnička u Tišnova" label="Vykoupíme vaše palety, i ty rozbité." className="text-[clamp(2.8rem,6.4vw,5.2rem)] font-semibold leading-[1.03] tracking-[-0.025em]">
              Vykoupíme vaše palety, <span className="mark">i ty rozbité.</span>
            </Nadpis1>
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

      <section className="bg-sand" data-anchor="firma" id="firma">
        <div className={`${WRAP} py-20 md:py-28`}>
          <div className="beat grid gap-6 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
            <h2 className={H2}>Pro firmy: přijedeme si pro ně</h2>
            <p className="text-[18px] leading-relaxed text-grey">Palety se vám hromadí na dvoře a zabírají místo. Přijedeme pro ně kamionem, váš vozíčkář je naloží, my je roztřídíme a zaplatíme podle třídicího protokolu. Jednorázově i pravidelně.</p>
          </div>
          <div className="mt-10">
            <Kroky kroky={KROKY} />
          </div>
          <div className="beat mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#poptavka" className="inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Chci nabídku pro firmu</a>
            <p className="text-[16px] text-grey">První obchod platíme hned.</p>
          </div>
        </div>
      </section>

      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-2 md:py-28`} data-anchor="co-vykupujeme" id="co">
        <div className="beat">
          <h2 className={H2}>Co vykupujeme: europalety, jednorázové palety i atypy</h2>
          <ul className="mt-6 border-t border-ink">
            {BEREME.map(([t, s, href]) => (
              <li key={t} className="flex items-baseline justify-between gap-4 border-b border-black/10 py-4 text-[18px]">
                {href ? <Link href={href} className="underline decoration-black/25 underline-offset-4 hover:decoration-ink">{t}</Link> : <span>{t}</span>}
                {s && <span className="shrink-0 font-mono text-[13px] text-grey">{s}</span>}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-[22px] font-semibold">Gitterboxy a MARS bedny</h3>
          <p className="mt-2 text-[18px] leading-relaxed text-grey">Vykoupíme je i poškozené. Odvezeme je jedním svozem spolu s paletami.</p>
          <p className="mt-6 text-[18px] leading-relaxed text-grey">Poškozené vykoupíme u všech typů palet, nejen u europalet.</p>
          <p className="mt-4 text-[18px] leading-relaxed text-grey"><b className="font-semibold text-ink">Nebereme:</b> shnilé palety, čínské palety a nic z plastu. Překližkové palety jen po dohodě.</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[8px] md:aspect-auto">
          {/* asset: brand-assets — profi focení 2024 */}
          <img {...velka(B + "/foto/lv-73.webp", "(min-width: 768px) 50vw, 100vw")} alt="Stohy použitých palet na dvoře Palety Vít" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </section>

      <section className="border-t border-black/10" data-anchor="cena">
        <div className={`${WRAP} grid gap-14 py-20 md:grid-cols-2 md:gap-12 md:py-28`}>
          <div className="beat">
            <h2 className={H2}>Za kolik palety vykoupíme</h2>
            <p className="mt-6 text-[18px] leading-relaxed text-grey">Veřejný ceník výkupu nemáme. Cena záleží na tom, co a kolik máte a kam pro palety jedeme:</p>
            <ul className="mt-6 border-t border-ink">
              {CENA_ZAVISI.map(([t, s]) => (
                <li key={t} className="flex items-baseline justify-between gap-4 border-b border-black/10 py-4 text-[18px]">
                  <span>{t}</span>
                  {s && <span className="text-right text-[15px] text-grey">{s}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[18px] leading-relaxed text-grey">Pošlete fotky a počet. Nabídku s jednou konečnou cenou u vás máte nejpozději další pracovní den. Doprava už je v ní. Když palety odpovídají fotkám a popisu, nic se dodatečně neodečítá.</p>
            <a href="#poptavka" className="mt-8 inline-block rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Chci nabídku na výkup</a>
          </div>
          <div className="beat">
            <h2 className={H2}>Vykupujeme po celé republice</h2>
            <p className="mt-6 text-[18px] leading-relaxed text-grey">Pro palety přijedeme kamionem na Moravu, do Čech i do Prahy. Jezdíme do Prahy, Brna, Ostravy, Olomouce, Hradce Králové, Jihlavy, Plzně a jejich okolí. Na delší cestu jezdíme pro plný kamion, v okolí Lomničky u Tišnova, 30 km od Brna, i pro menší množství.</p>
            <p className="mt-4 text-[18px] leading-relaxed text-grey">Pár kusů můžete přivézt k nám, pondělí až pátek 7:00–15:30. <Link href="/vykup-palet/soukromnici/" className="font-semibold text-ink underline underline-offset-4">Jak to chodí</Link></p>
          </div>
        </div>
      </section>
      <section className="border-t border-black/10" data-anchor="proc">
        <div className={`${WRAP} py-20 md:py-28`}>
          <div className="beat grid gap-6 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
            <h2 className={H2}>Co řekneme, to platí</h2>
            <p className="text-[18px] leading-relaxed text-grey">Výkup je pro nás zdroj zboží, ne vedlejší činnost. Proto odpovídáme rychle, cena z nabídky platí a platíme podle toho, co je v protokolu.</p>
          </div>
          <div className="beat mt-10 grid grid-cols-2 border-t border-ink md:grid-cols-4">
            {CISLA.map(([n, t], i) => (
              <div key={n} className={`border-b border-black/10 py-6 pr-4 md:border-b-0 ${i ? "md:border-l md:border-black/10 md:pl-6" : ""}`}>
                <div className="tabular text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-none tracking-[-0.015em]">{n}</div>
                <div className="mt-2 text-[15px] leading-snug text-grey">{t}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]">
            {FOTKY.map((f) => (
              <figure key={f.src} className="beat relative m-0 aspect-[4/3] overflow-hidden rounded-[8px] md:aspect-auto md:h-[300px]">
                {/* asset: brand-assets — profi focení 2024 */}
                <img {...velka(B + f.src, f.velka ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 30vw, 100vw")} alt={f.alt} className="h-full w-full object-cover" loading="lazy" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(22,19,20,.78),rgba(22,19,20,0))] px-4 pb-3 pt-10 text-[15px] text-white">{f.t}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {DUVODY.map(([t, d]) => (
              <div key={t} className="beat border-t border-ink pt-4">
                <h3 className="text-[22px] font-semibold">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand" data-anchor="otazky">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={`beat ${H2}`}>Na co se ptáte</h2>
          <Otazky faq={FAQ} />
        </div>
      </section>

      <PoptavkaSekce co="vykup" osoba title="Kolik palet máte na dvoře?" text="Vyberte druh a počet, napište jméno a e-mail. S fotkou řekneme cenu přesněji. Nabídku s cenou máte nejpozději další pracovní den." />
    </>
  );
}
