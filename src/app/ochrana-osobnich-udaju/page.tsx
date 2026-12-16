import type { Metadata } from "next";
import { stranka } from "@/lib/sdileni";
import { WRAP } from "@/components/blocks";

/* NÁVRH k odsouhlasení Lukášem (8. 12. 2026), nejde o právní posouzení.
   Oddíl Cookies doplněn 9. 12. 2026 s lištou souhlasu (src/components/mereni.tsx). */

export const metadata: Metadata = stranka("uvod", "/ochrana-osobnich-udaju/", {
  title: "Ochrana osobních údajů",
  description: "Jak Palety Vít s.r.o. zachází s údaji z poptávek a výkupních formulářů.",
});

const ODDILY: [string, string[]][] = [
  ["Kdo údaje zpracovává", [
    "Palety Vít s.r.o., Lomnička 187, 666 01 Tišnov, IČO 17811422 (dál jen „my“).",
    "S čímkoli k vašim údajům se ozvěte na info@paletyvit.cz nebo +420 730 154 501.",
  ]],
  ["Jaké údaje a proč", [
    "Z poptávkového a výkupního formuláře: jméno, firmu, e-mail, telefon, místo, údaje o paletách, poznámku a fotku, kterou přiložíte.",
    "Používáme je jen k tomu, abychom vám poslali nabídku, domluvili dodávku nebo výkup a vedli obchodní vztah s vaší firmou.",
    "Zpracováváme je na základě vašeho souhlasu a kvůli jednání o smlouvě, kterou s námi chcete uzavřít.",
  ]],
  ["Komu je předáváme", [
    "Formuláře běží na hostingu Netlify, poptávka nám přijde e-mailem.",
    "Kontakt si ukládáme do našeho systému pro správu zákazníků (CRM CliqSales).",
    "Text poptávky (bez e-mailu a telefonu) nechává náš systém shrnout nástrojem umělé inteligence Claude od společnosti Anthropic, PBC (USA), aby ji obchodník rychleji vyřídil. Anthropic údaje zpracovává jen pro nás a nepoužívá je k učení svých modelů. Nabídku vám vždy připraví a pošle člověk.",
    "Když odešlete poptávku, uložíme k ní i to, odkud jste na web přišli (například z vyhledávání nebo z reklamy) a které stránky jste prošli. Pomáhá nám to poptávku vyřídit. Dokud poptávku neodešlete, zůstávají tyto údaje jen ve vašem prohlížeči.",
    "Dopravcům předáme jen to, co potřebují k doručení (místo a kontakt na místě). Nikomu údaje neprodáváme.",
  ]],
  ["Jak dlouho", [
    "Po dobu jednání a obchodní spolupráce a potom nejdéle 3 roky. Údaje z faktur a smluv tak dlouho, jak ukládá zákon.",
  ]],
  ["Cookies a měření návštěvnosti", [
    "Web sám ukládá jen to, co potřebuje k fungování, a vaši volbu v liště cookies (v prohlížeči, ne v cookies).",
    "Jen když kliknete na „Souhlasím“, spustíme Google Analytics a Google Ads od Google Ireland Ltd. Ukládají cookies _ga a _gcl (až 2 roky). Z nich vidíme, které stránky lidé čtou, odkud přišli a které reklamy přivádějí poptávky. Do Googlu nepředáváme jméno, e-mail ani telefon.",
    "Počet návštěv a to, odkud lidé přišli, počítáme i bez souhlasu přes Cloudflare Web Analytics (Cloudflare, Inc.). Neukládá žádné cookies ani nic jiného do vašeho prohlížeče, nesleduje vás napříč weby a nepracuje s vaší IP adresou pro identifikaci. Vidíme jen souhrnná čísla.",
    "Mapu Google v kontaktu načteme až po kliknutí na „Zobrazit mapu Google“. Google při tom může ukládat vlastní cookies.",
    "Souhlas můžete kdykoli změnit nebo odvolat odkazem „Nastavení cookies“ v patičce webu.",
  ]],
  ["Vaše práva", [
    "Můžete chtít vědět, jaké údaje o vás máme, opravit je, smazat, omezit jejich zpracování nebo je dostat v přenositelné podobě. Souhlas můžete kdykoli odvolat e-mailem na info@paletyvit.cz.",
    "Když nesouhlasíte s tím, jak s údaji zacházíme, můžete se obrátit na Úřad pro ochranu osobních údajů (uoou.gov.cz).",
  ]],
];

export default function Ochrana() {
  return (
    <>
      <section className="bg-ink text-white" data-anchor="uvod">
        <div className={`${WRAP} pb-14 pt-14 md:pb-20 md:pt-20`}>
          <p className="text-[16px] text-grey-light">Ochrana osobních údajů</p>
          <h1 className="mt-5 max-w-[44rem] text-[clamp(2.3rem,4.6vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.02em]">Jak zacházíme s údaji z formulářů</h1>
        </div>
      </section>
      <section className={`${WRAP} max-w-[56rem] py-16 md:py-24`} data-anchor="text">
        {ODDILY.map(([h, odst]) => (
          <div key={h} id={h.startsWith("Cookies") ? "cookies" : undefined} className="scroll-mt-24 border-t border-black/10 py-8">
            <h2 className="text-[24px] font-semibold">{h}</h2>
            {odst.map((t) => (
              <p key={t} className="mt-3 text-[18px] leading-relaxed text-grey">{t}</p>
            ))}
          </div>
        ))}
        <p className="border-t border-black/10 pt-8 text-[15px] text-grey">Platné od 8. 12. 2026.</p>
      </section>
    </>
  );
}
