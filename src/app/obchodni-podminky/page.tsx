import type { Metadata } from "next";
import Link from "next/link";
import { stranka } from "@/lib/sdileni";
import { WRAP } from "@/components/blocks";

/* Obchodní podmínky (výstup 4e6f, schválil Lukáš 10. 12. 2026 včetně výhrady vlastnictví 3.5,
   přechodu nebezpečí 4.4 a soudu podle sídla 8.2). Účetní text přečetla. Nejde o právní posouzení.
   PLATNE_OD nastavit na den nasazení na ostrý web. */
const PLATNE_OD = "10. 12. 2026";

export const metadata: Metadata = stranka("uvod", "/obchodni-podminky/", {
  title: "Obchodní podmínky",
  description: "Obchodní podmínky Palety Vít s.r.o. pro prodej a výkup palet: nabídka, cena a platba, dodání, kvalita a reklamace, výkup.",
});

type Oddil = [string, string[]];

const ODDILY: Oddil[] = [
  ["1. Pro koho a na co podmínky platí", [
    "1.1 Podmínky platí pro prodej palet a příslušenství (palety, ohrádky, víka) a pro výkup palet, které s námi uzavírají podnikatelé a firmy (dále „zákazník“).",
    "1.2 Při výkupu od soukromých osob platí podmínky přiměřeně. Při prodeji spotřebiteli platí navíc jeho práva podle zákona; na ta tyto podmínky nemají vliv.",
    "1.3 Co si domluvíme jinak v nabídce, objednávce nebo smlouvě, má přednost před těmito podmínkami.",
    "1.4 Obchodní podmínky zákazníka platí jen tehdy, když je písemně přijmeme.",
  ]],
  ["2. Nabídka a objednávka (prodej)", [
    "2.1 Údaje na webu (druhy palet, rozměry, nosnosti, množství skladem) jsou informativní. Nejsou návrhem na uzavření smlouvy.",
    "2.2 Na poptávku pošleme nabídku nejpozději další pracovní den. Nabídka obsahuje druh a třídu palet, počet, cenu za kus bez DPH, dopravu nebo odběr u nás a termín. U zakázkové výroby posíláme nabídku, jakmile ověříme cenu a termín ve výrobě.",
    "2.3 Nabídka platí 7 dní, pokud v ní není uvedeno jinak.",
    "2.4 Smlouva vzniká, když zákazník nabídku potvrdí e-mailem, telefonem nebo písemnou objednávkou a my objednávku potvrdíme.",
  ]],
  ["3. Cena a platba", [
    "3.1 Ceny uvádíme bez DPH. DPH připočítáme podle platných předpisů.",
    "3.2 Cena je buď s odběrem u nás v Lomničce, nebo včetně dopravy k zákazníkovi, podle nabídky.",
    "3.3 Platba převodem na základě faktury se splatností 14 dní.",
    "3.4 Při prodlení s platbou můžeme účtovat úrok z prodlení podle zákona a pozastavit další dodávky.",
    "3.5 Palety zůstávají naše až do úplného zaplacení.",
  ]],
  ["4. Dodání a převzetí", [
    "4.1 Palety dovezeme kamionem po celé ČR, nebo si je zákazník vyzvedne v Lomničce u Tišnova, pondělí až pátek 7:00–15:30, po domluvě.",
    "4.2 Termín dodání je uvedený v nabídce a platí.",
    "4.3 Zákazník zajistí příjezd pro kamion a vykládku na své straně, například vysokozdvižným vozíkem.",
    "4.4 Při převzetí zákazník zkontroluje počet a zjevný stav palet a případné rozdíly zapíše na dodací list. Nebezpečí škody přechází na zákazníka převzetím.",
  ]],
  ["5. Kvalita a reklamace", [
    "5.1 Použité palety prodáváme ve třídách popsaných na webu: nové, třída A (převážně světlé dřevo, menší opotřebení) a třída B (tmavší dřevo, plně funkční). EUR palety mají čitelné značení EPAL nebo EUR/UIC a jsou tepelně ošetřené podle ISPM 15. U ostatních použitých palet ošetření ISPM 15 zaručujeme jen tehdy, když je uvedené v nabídce.",
    "5.2 Vadu, kterou lze zjistit při převzetí (počet, třída, zjevné poškození), zákazník oznámí nejpozději do 3 pracovních dnů od převzetí e-mailem s fotkami.",
    "5.3 Oprávněnou reklamaci vyřešíme výměnou palet, nebo slevou z ceny, podle dohody.",
    "5.4 Neodpovídáme za škody vzniklé přetížením palet nad uvedenou nosnost, nevhodným skladováním nebo použitím, pro které paleta není určená.",
  ]],
  ["6. Výkup palet", [
    "6.1 Vykupujeme dřevěné palety, i poškozené, a dále ohrádky, gitterboxy a MARS bedny. Nevykupujeme shnilé palety, čínské palety a nic z plastu. Překližkové palety jen po dohodě.",
    "6.2 Na základě fotek a počtu pošleme nabídku s výkupní cenou nejpozději další pracovní den. Cena závisí na druhu palet, jejich stavu, počtu kusů a vzdálenosti.",
    "6.3 Pokud se předem nedohodneme jinak, konečný počet a třídy určíme po roztřídění u nás. O výsledku dostane zákazník třídicí protokol a cenu vyplatíme podle něj.",
    "6.4 Platba za vykoupené palety: první obchod platíme ihned, další se splatností nejvýš 14 dní. Soukromým osobám platíme na místě v hotovosti.",
    "6.5 Prodávající potvrzuje, že palety vlastní a může s nimi nakládat.",
  ]],
  ["8. Závěrečná ustanovení", [
    "8.1 Vztahy se řídí právem České republiky, zejména občanským zákoníkem.",
    "8.2 Spory řešíme přednostně dohodou, jinak je řeší příslušný soud podle sídla naší firmy.",
    "8.3 Podmínky můžeme měnit. Pro uzavřenou smlouvu platí znění platné v den jejího vzniku.",
  ]],
];

export default function ObchodniPodminky() {
  const odstavec = (t: string) => <p key={t} className="mt-3 text-[18px] leading-relaxed text-grey">{t}</p>;
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className={`${WRAP} pb-14 pt-14 md:pb-20 md:pt-20`}>
          <p className="text-[16px] text-grey-light">Obchodní podmínky</p>
          <h1 className="mt-5 max-w-[44rem] text-[clamp(2.3rem,4.6vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.02em]">Jak prodáváme a vykupujeme palety</h1>
        </div>
      </section>
      <section className={`${WRAP} max-w-[56rem] py-16 md:py-24`} data-anchor="text">
        <div className="pb-8">
          <p className="text-[18px] leading-relaxed">
            <b className="font-semibold">Palety Vít s.r.o.</b>, Lomnička 187, 666 01 Tišnov<br />
            IČO 17811422, DIČ CZ17811422<br />
            zapsaná v obchodním rejstříku vedeném Krajským soudem v Brně, oddíl C, vložka 131622<br />
            telefon <a href="tel:+420730154501" className="underline underline-offset-4">+420 730 154 501</a>, e-mail <a href="mailto:info@paletyvit.cz" className="underline underline-offset-4">info@paletyvit.cz</a><br />
            (dále „my“)
          </p>
        </div>
        {ODDILY.slice(0, 6).map(([h, odst]) => (
          <div key={h} className="border-t border-black/10 py-8">
            <h2 className="text-[24px] font-semibold">{h}</h2>
            {odst.map(odstavec)}
          </div>
        ))}
        <div className="border-t border-black/10 py-8">
          <h2 className="text-[24px] font-semibold">7. Osobní údaje</h2>
          <p className="mt-3 text-[18px] leading-relaxed text-grey">Osobní údaje zpracováváme podle zásad na stránce <Link href="/ochrana-osobnich-udaju/" className="underline underline-offset-4 hover:text-ink">Ochrana osobních údajů</Link>.</p>
        </div>
        {ODDILY.slice(6).map(([h, odst]) => (
          <div key={h} className="border-t border-black/10 py-8">
            <h2 className="text-[24px] font-semibold">{h}</h2>
            {odst.map(odstavec)}
          </div>
        ))}
        <p className="border-t border-black/10 pt-8 text-[15px] text-grey">Platné od {PLATNE_OD}.</p>
      </section>
    </>
  );
}
