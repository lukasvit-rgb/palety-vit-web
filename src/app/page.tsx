import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TYPY } from "@/content/typy";
import { B, velka } from "@/lib/base";
import { HeroVideo } from "@/components/hero-video";
import { Predmet3D, type Predmet } from "@/components/predmet-3d";
import { Kroky, type Krok } from "@/components/kroky";
import { ZProvozu } from "@/components/z-provozu";
import { aktualityVerejne } from "@/content/aktuality";
import { datumCZ } from "@/content/blog";
import { Nadpis1 } from "@/components/blocks";

/* Rozcestník: tři cesty s živým výkresem (obnoveno podle verze z Macu mini, 3. 12. 2026). */
const CESTY = [
  { title: "Koupit palety", text: "EUR palety nové i použité ve třídě A a B, jednorázové, 1200 × 1000 i atypické rozměry. Nabídku pošleme nejpozději další pracovní den.", href: "/prodej-palet/", predmet: { typ: "stoh", rozmer: [1200, 800] as [number, number], epal: true, koty: false, zpozdeni: 0, tony: ["tmava", "svetla", "top"] } as Predmet, label: "Stoh tří EUR palet ve třídě B a A", sub: { t: "Katalog palet", href: "/prodej-palet/#typy" } },
  { title: "Prodat palety", text: "Vykoupíme i rozbité. V okolí Lomničky přijedeme i pro menší množství.", href: "/vykup-palet/", predmet: { typ: "vykup", rozmer: [1200, 800] as [number, number], epal: true, koty: false, zpozdeni: 150 } as Predmet, label: "Použité palety, jedné chybí prkno", sub: { t: "Jste soukromník?", href: "/vykup-palet/soukromnici/" } },
  { title: "Paletové ohrádky", text: "Skládací ohrádky 1200 × 800 na europaletu a víka. Použité světlé i tmavé máme skladem.", href: "/paletove-ohradky/", predmet: { typ: "ohradka", rozmer: [1200, 800] as [number, number], ton: "svetla", tonOhradky: "svetla", koty: false, zpozdeni: 300 } as Predmet, label: "Paletová ohrádka nasazená na europaletě", sub: { t: "Paletová víka", href: "/katalog/paletove-viko/" } },
];

/* Paletový cyklus: pět zastávek s 3D obrázky ve stylu zbytku webu. Nahrazuje animaci řízenou rolováním
   (komponenta obeh-palety.tsx zůstává v projektu, na webu se nepoužívá). */
const CYKLUS: Krok[] = [
  { kdy: "Výkup", t: "Vykoupíme i rozbité", d: "Palety, které vám zabírají dvůr, vykoupíme. V okolí Lomničky přijedeme i pro menší množství.", img: "krok-dvur", alt: "Stohy vykoupených palet různých druhů, 3D model", odkaz: { t: "Prodat palety", href: "/vykup-palet/" } },
  { kdy: "Třídění", t: "Roztřídíme u sebe", d: "Každou paletu projdeme ručně a zařadíme do třídy A nebo B.", img: "krok-protokol", alt: "Palety roztříděné do tří stohů: světlé, tmavé a k opravě, 3D model", odkaz: { t: "Jaké jsou třídy", href: "/katalog/eur-paleta/" } },
  { kdy: "Oprava", t: "Opravíme s licencí", d: "Prasklé prkno nebo špalík vyměníme. EUR palety opravujeme s licencí EPAL i UIC.", img: "opravena", alt: "Použitá EUR paleta s novým světlým prknem, 3D model", odkaz: { t: "Licence EPAL a UIC", href: "/opravene-palety/" } },
  { kdy: "Sklad", t: "30 000 skladem", d: "Roztříděné a opravené palety čekají v Lomničce u Tišnova. Můžete si pro ně i přijet.", img: "krok-sklad", alt: "Vysoké stohy roztříděných palet ve skladu, 3D model", odkaz: { t: "Vybrat typ palety", href: "/prodej-palet/" } },
  { kdy: "Doprava", t: "Přivezeme je k vám", d: "Do kamionu naložíme 561 palet na sobě, nebo 756 v zámku. Nabídku pošleme nejpozději další pracovní den.", img: "krok-odvoz", alt: "Sloupce palet připravené k nakládce, 3D model", odkaz: { t: "Poptat palety", href: "/kontakt/" } },
];

const STEPS = [
  { n: "01", t: "Zavoláte nebo napíšete", d: "Kolik kusů, jaké palety a kam je vezeme." },
  { n: "02", t: "Pošleme nabídku", d: "Nejpozději další pracovní den. Cena bez DPH, buď s odběrem u nás, nebo včetně dopravy k vám." },
  { n: "03", t: "Dovezeme, jak jsme se domluvili", d: "Na sobě, nebo v zámku. Termín, který platí." },
];

const FAQ = [
  { q: "Máte palety skladem hned?", a: "Ano. Můžete si pro ně i přijet: po domluvě vás naložíme do 30 minut." },
  { q: "Kolik europalet se vejde do kamionu?", a: "EUR palet na sobě 561, v zámku až 756. Na sobě je chce většina firem kvůli automatickým zakladačům." },
  { q: "Odvezete mi 200 poškozených palet?", a: "V okolí Lomničky přijedeme i pro menší množství, dál jezdíme pro plný kamion. Pošlete fotky a místo, nabídku máte nejpozději další pracovní den." },
  { q: "Proč na webu nejsou ceny?", a: "Cena záleží na druhu, stavu, množství a dopravě. Napište nám a nabídku pošleme nejpozději další pracovní den." },
  { q: "Vykupujete i plastové palety?", a: "Ne. Věnujeme se jen dřevěným paletám." },
];

export default function Home() {
  return (
    <>
      {/* ÚVOD – černý rám */}
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className="relative overflow-hidden">
          {/* asset: brand-assets — profi video 2024, jen záběry ze skladu, přes celou šířku */}
          <HeroVideo />
          <div className="absolute inset-0 bg-[rgba(22,19,20,.72)] md:bg-transparent md:bg-[linear-gradient(90deg,rgba(22,19,20,.94)_0%,rgba(22,19,20,.78)_38%,rgba(22,19,20,.15)_78%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(0deg,rgba(22,19,20,1),rgba(22,19,20,0))]" />
          <div className="beat relative mx-auto max-w-[1280px] px-6 pb-20 pt-16 md:px-12 md:pb-32 md:pt-28">
            <Nadpis1 eyebrow="Prodej a výkup použitých palet · Lomnička u Tišnova" label="Co řekneme, to platí." className="text-[clamp(3rem,7vw,5.6rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Co řekneme, to <span className="mark">platí.</span>
            </Nadpis1>
            <p className="mt-7 max-w-[34rem] text-[18px] leading-[1.6] text-grey-soft">
              Prodáváme použité palety a dovezeme je po celé ČR. Nabídku pošleme nejpozději další pracovní den a palety přivezeme, jak jsme se domluvili. Palety, které vám přebývají, od vás vykoupíme, i poškozené.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/kontakt/" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat palety</Link>
              <Link href="/vykup-palet/" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold transition-colors hover:bg-white hover:text-ink">Chci prodat palety</Link>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1280px] border-t border-line-dark sm:grid-cols-3" data-anchor="cisla">
          {[
            ["300 000", "palet ročně projde naším areálem"],
            ["30 000", "palet držíme skladem"],
            ["od 2019", "na Moravě, vozíme po celé ČR"],
          ].map(([n, t], i) => (
            <div key={n} className={`px-6 py-7 md:px-12 ${i < 2 ? "sm:border-r sm:border-line-dark" : ""}`}>
              <div className="tabular text-[34px] font-semibold">{n}</div>
              <div className="mt-1 text-[14px] text-grey-light">{t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ROZCESTNÍK */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-24" data-anchor="rozcestnik">
        <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-tight tracking-[-0.015em]">Co potřebujete?</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr_1fr]">
          {CESTY.map((c) => (
            <div key={c.title} className="group relative flex flex-col overflow-hidden rounded-[8px] border border-black/10 transition-colors hover:border-black/40">
              <div className="border-b border-black/10 bg-sand">
                <Predmet3D predmet={c.predmet} label={c.label} rozmer="h-[220px]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-tight tracking-[-0.01em]">
                  <Link href={c.href} className="decoration-1 underline-offset-[6px] after:absolute after:inset-0 after:content-[''] group-hover:underline">{c.title}</Link>
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-grey">{c.text}</p>
                <div className="mt-auto flex items-center gap-6 pt-6">
                  <ArrowRight size={24} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
                  {c.sub && (
                    <Link href={c.sub.href} className="relative z-10 text-[16px] text-grey underline underline-offset-4 hover:text-ink">{c.sub.t}</Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[16px] text-grey">
          Dovezeme po celé ČR, ideálně plný kamion.{" "}
          <Link href="/kontakt/" className="font-medium text-ink underline underline-offset-4">Domluvit dopravu</Link>
        </p>
      </section>

      {/* OBĚH PALETY – 3D cyklus */}
      <section className="bg-sand" data-anchor="obeh">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-28">
          <div className="beat max-w-2xl">
            <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.015em]">Celý paletový cyklus u nás</h2>
            <p className="mt-3 text-[18px] leading-relaxed text-grey">Paleta u nás projde pět zastávek. Až u vás doslouží, vykoupíme ji zpátky a začne další cyklus.</p>
          </div>
          <div className="mt-10">
            <Kroky kroky={CYKLUS} />
          </div>
        </div>
      </section>

      {/* 3D PALETA */}
      <section className="bg-ink text-white" data-anchor="katalog">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:px-12 md:py-28">
          <div className="beat">
            <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-tight tracking-[-0.015em]">Jaké palety prodáváme</h2>
            <p className="mt-4 max-w-md text-[18px] leading-relaxed text-grey-light">Čtyři typy palet a k nim ohrádky. Na stránce každého typu najdete varianty, parametry a poptávku.</p>
            <Link href="/prodej-palet/" className="mt-8 inline-block rounded-[3px] bg-white px-6 py-4 font-semibold text-ink transition-colors hover:bg-sand">Vybrat typ palety</Link>
          </div>
          <div className="border-t border-line-dark">
            {[...TYPY.map((t) => ({ href: t.href, nazev: t.t, text: `${t.kvalita}. ${t.dostupnost}.` })), { href: "/paletove-ohradky/", nazev: "Paletové ohrádky", text: "Použité světlé i tmavé skladem, nové na objednávku." }].map((k) => (
              <Link key={k.href} href={k.href} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line-dark py-5">
                <div>
                  <div className="text-[22px] font-semibold">{k.nazev}</div>
                  <div className="mt-1 text-[16px] text-grey-light">{k.text}</div>
                </div>
                <ArrowRight size={20} strokeWidth={1.5} className="text-grey-light transition-colors group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* JAK TO PROBÍHÁ */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-28" data-anchor="postup">
        <div>
          <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold tracking-[-0.015em]">Jak to probíhá</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="border-t border-ink pt-4">
                <div className="font-mono text-[16px] text-grey">{s.n}</div>
                <h3 className="mt-4 text-[22px] font-semibold">{s.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POŠKOZENÉ PALETY */}
      <section className="grid bg-sand md:grid-cols-2" data-anchor="vykup">
        <div className="relative min-h-[320px]">
          <img {...velka(B + "/foto/lv-71.webp", "(min-width: 768px) 50vw, 100vw")} alt="Hromady použitých a poškozených palet na dvoře v Lomničce" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <span className="stamp absolute bottom-10 right-10 text-[30px]">VYKOUPÍME</span>
        </div>
        <div className="beat px-6 py-16 md:px-12 md:py-20">
          <h2 className="text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-[-0.015em]">Poškozené palety nevyhazujte</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-grey">
            Vykoupíme je i s prasklým prknem nebo ulomeným špalíkem. Opravíme je sami, s licencí EPAL a UIC, a kvalitu nám každý měsíc kontroluje nezávislý inspektor.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[13px]">
            {["EPAL CZ-326", "EUR / UIC", "ISPM 15 · CZ-0753 HT"].map((l) => (
              <span key={l} className="border border-ink px-3 py-2">{l}</span>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/vykup-palet/" className="inline-block rounded-[3px] bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-ink-2">Prodat palety</Link>
            <Link href="/opravene-palety/" className="ml-6 inline-block text-[16px] font-medium underline underline-offset-4">Licence EPAL a UIC</Link>
          </div>
        </div>
      </section>

      {/* ČASTÉ DOTAZY */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-28" data-anchor="dotazy">
        <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold tracking-[-0.015em]">Na co se nás často ptáte</h2>
        <div className="mt-8 border-t border-black/10">
          {FAQ.map((f) => (
            <div key={f.q} className="grid gap-2 border-b border-black/10 py-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
              <h3 className="text-[18px] font-semibold">{f.q}</h3>
              <p className="text-[16px] leading-relaxed text-grey">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KDO ZA TÍM STOJÍ */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-12" data-anchor="kdo-za-tim-stoji">
        <div className="grid items-center gap-10 md:grid-cols-[420px_1fr]">
          <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
            <img {...velka(B + "/foto/lv-55.webp", "(min-width: 768px) 50vw, 100vw")} alt="Lukáš a Ondřej Vítovi v hale mezi paletami" className="h-full w-full object-cover object-[50%_25%]" loading="lazy" />
          </div>
          <div className="beat">
            <p className="text-[16px] text-grey">Kdo za tím stojí</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-[-0.015em]">Zavoláte a domluvíte se s námi napřímo</h2>
            <p className="mt-4 max-w-xl text-[18px] leading-relaxed text-grey">
              Jsme bráchové Lukáš a Ondřej Vítovi. S partou deseti lidí palety vykupujeme, třídíme, opravujeme a vozíme. Zvedneme telefon, řekneme cenu a termín na rovinu a pak to dodržíme.
            </p>
            <Link href="/kdo-jsme/" className="mt-6 inline-flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-4">
              Poznejte nás <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Z PROVOZU – krátká videa a odkazy na sítě */}
      <ZProvozu novinky={aktualityVerejne().slice(0, 3).map((a) => ({ id: a.id, datum: datumCZ(a.datum), nadpis: a.nadpis, text: a.text }))} />

      {/* VÝZVA – černý rám */}
      <section className="bg-ink text-white" data-anchor="vyzva">
        <div className="beat mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <h2 className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.02em]">Potřebujete palety?</h2>
            <p className="mt-3 text-[18px] text-grey-light">Zavolejte nebo pošlete poptávku. Domluvíme se.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+420730154501" className="rounded-[3px] border border-white/70 px-6 py-4 font-semibold transition-colors hover:bg-white hover:text-ink">Zavolat</a>
            <Link href="/kontakt/" className="rounded-[3px] bg-pink px-6 py-4 font-semibold text-ink transition-colors hover:bg-pink-dark">Poptat palety</Link>
          </div>
        </div>
      </section>
    </>
  );
}
