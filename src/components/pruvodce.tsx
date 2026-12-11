"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X, ChevronLeft, ArrowRight, Phone, Search } from "lucide-react";
import { B } from "@/lib/base";
import { udalost } from "@/components/mereni";

/* Klikací průvodce „Potřebujete poradit?“ (bublina vpravo dole). Bez AI: odpovědi jsou jen věty,
   které už platí jinde na webu (prodej, výkup, ohrádky, výroba, doprava). Když se změní text na
   stránce, změň ho i tady. Soukromníky posílá na WhatsApp (číslo Ondřeje, stejně jako výkup pro soukromníky; text „nám“, ne jméno, chce Lukáš),
   ostatní na poptávku nebo telefon Lukášovi. Schválil Lukáš 11. 12. 2026. */

const TEL = { cislo: "+420730154501", text: "+420 730 154 501" };
const WA_ONDREJ = "https://wa.me/420777501656";

type Akce = { t: string; href: string; hlavni?: boolean; ven?: boolean };
type Volba = { id: string; t: string; odpoved: string; akce: Akce[] };

const VOLBY: Volba[] = [
  {
    id: "koupit",
    t: "Chci koupit palety",
    odpoved: "Prodáváme EUR palety nové i použité, jednorázové palety, 1200 × 1000 i atypické rozměry. Skladem držíme kolem 30 000 palet a dovezeme je po celé ČR. Napište druh a počet, nabídku pošleme nejpozději další pracovní den.",
    akce: [{ t: "Poptat palety", href: "/prodej-palet/#poptavka", hlavni: true }, { t: "Přehled palet", href: "/prodej-palet/" }],
  },
  {
    id: "prodat-firma",
    t: "Chceme prodat palety (firma)",
    odpoved: "Palety vykoupíme, i poškozené, a odvoz zajistíme. Pošlete fotky a počet, nabídku s cenou máte nejpozději další pracovní den. První obchod platíme hned.",
    akce: [{ t: "Poslat počet a fotky", href: "/vykup-palet/#poptavka", hlavni: true }, { t: "Jak výkup funguje", href: "/vykup-palet/" }],
  },
  {
    id: "prodat-soukromnik",
    t: "Mám pár palet doma",
    odpoved: "Palety přivezete do Lomničky u Tišnova, Po–Pá 7:00–15:30, klidně jednu. Ohlašovat se nemusíte. Před vámi je přebereme a peníze dostanete na ruku. Kolik zhruba dostanete, uvidíte hned v kalkulačce na webu.",
    akce: [{ t: "Napište nám na WhatsApp", href: WA_ONDREJ, hlavni: true, ven: true }, { t: "Spočítat, kolik dostanu", href: "/vykup-palet/soukromnici/#palety" }],
  },
  {
    id: "ohradky",
    t: "Paletové ohrádky",
    odpoved: "Použité ohrádky 1200 × 800, světlé i tmavé, máme skladem, nové dovezeme na objednávku. Přivezeme je samostatně, nebo spolu s paletami jedním kamionem.",
    akce: [{ t: "Poptat ohrádky", href: "/paletove-ohradky/#poptavka", hlavni: true }, { t: "Varianty ohrádek", href: "/paletove-ohradky/" }],
  },
  {
    id: "na-miru",
    t: "Paleta na míru",
    odpoved: "Vyrobíme nové palety podle vašeho zadání. Napište rozměr, nosnost a počet kusů, nebo přiložte výkres. Paletu si můžete i sami navrhnout. Cenu ověřujeme ve výrobě, proto nabídka trvá déle než u palet skladem.",
    akce: [{ t: "Navrhnout paletu", href: "/zakazkova-vyroba/", hlavni: true }, { t: "Poptat výrobu", href: "/zakazkova-vyroba/#poptavka" }],
  },
  {
    id: "oprava",
    t: "Oprava palet",
    odpoved: "Jsme licencovaný opravce EUR palet EPAL i UIC. Spočítáme vám opravu i výkup a vyberete si. Nabídku pošleme nejpozději další pracovní den.",
    akce: [{ t: "Poptat opravu", href: "/opravene-palety/#poptavka", hlavni: true }, { t: "Jak opravujeme", href: "/opravene-palety/" }],
  },
  {
    id: "doprava",
    t: "Doprava a cena",
    odpoved: "Vozíme kamionem po celé ČR, ideálně plný kamion. Menší množství si vyzvednete v Lomničce u Tišnova, Po–Pá 7:00–15:30. Cenu počítáme podle počtu kusů, třídy a dopravy, proto ji posíláme v nabídce.",
    akce: [{ t: "Poptat s dopravou", href: "/kontakt/", hlavni: true }, { t: "Kolik palet se vejde do kamionu", href: "/prodej-palet/#kamion" }],
  },
  {
    id: "jine",
    t: "Něco jiného",
    odpoved: "Napište nám nebo zavolejte, rádi poradíme. Nebo zkuste hledat na webu.",
    akce: [{ t: "Napsat dotaz", href: "/kontakt/", hlavni: true }],
  },
];

/* hledání v hlavičce otevře událost; průvodce se při tom zavře */
export const OTEVRIT_HLEDANI = "pv-hledani";

export function Pruvodce() {
  const path = usePathname();
  const [otevreno, setOtevreno] = useState(false);
  const [volba, setVolba] = useState<Volba | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { setOtevreno(false); setVolba(null); }, [path]);
  useEffect(() => {
    if (!otevreno) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOtevreno(false);
    window.addEventListener("keydown", esc);
    panel.current?.querySelector<HTMLElement>("button, a")?.focus();
    return () => window.removeEventListener("keydown", esc);
  }, [otevreno, volba]);

  // Děkujeme: hotovo. Výkup pro soukromníky má dole vlastní lištu s WhatsAppem (kalkulačka).
  if (path.startsWith("/dekujeme") || path.startsWith("/vykup-palet/soukromnici")) return null;

  const vyber = (v: Volba) => { setVolba(v); void udalost("pruvodce", { volba: v.id }); };
  const klik = (akce: string) => void udalost("pruvodce_akce", { volba: volba?.id ?? "uvod", akce });

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end md:bottom-6 md:right-6">
      {otevreno && (
        <div
          ref={panel}
          role="dialog"
          aria-label="Průvodce: s čím vám poradíme"
          className="mb-3 flex max-h-[calc(100dvh-7rem)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[8px] border border-black/10 bg-white text-ink shadow-[0_8px_32px_rgba(22,19,20,0.18)]"
        >
          <div className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
            <img src={B + "/foto/lukas.webp"} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-semibold leading-tight">Palety Vít</p>
              <p className="text-[14px] leading-tight text-[#e3ddd3]">Lukáš a Ondřej, Lomnička u Tišnova</p>
            </div>
            <button type="button" onClick={() => setOtevreno(false)} aria-label="Zavřít průvodce" className="p-1 text-[#e3ddd3] hover:text-white">
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>

          <div className="overflow-y-auto px-4 py-4">
            {!volba ? (
              <>
                <p className="text-[17px] font-semibold">S čím vám poradíme?</p>
                <div className="mt-3 grid gap-2">
                  {VOLBY.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => vyber(v)}
                      className="flex items-center justify-between rounded-[6px] border border-black/10 px-3 py-2.5 text-left text-[16px] transition-colors hover:border-ink hover:bg-sand"
                    >
                      {v.t}
                      <ArrowRight size={16} strokeWidth={1.75} className="shrink-0 text-grey" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <button type="button" onClick={() => setVolba(null)} className="-ml-1 inline-flex items-center gap-1 text-[15px] text-grey hover:text-ink">
                  <ChevronLeft size={16} strokeWidth={1.75} /> Zpět
                </button>
                <p className="mt-2 text-[17px] font-semibold">{volba.t}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{volba.odpoved}</p>
                <div className="mt-4 grid gap-2">
                  {volba.akce.map((a) => {
                    const trida = `inline-flex items-center justify-center rounded-[3px] px-4 py-2.5 text-center text-[16px] font-semibold transition-colors ${a.hlavni ? "bg-ink text-white hover:bg-black" : "border border-ink hover:bg-sand"}`;
                    return a.ven ? (
                      <a key={a.t} href={a.href} target="_blank" rel="noopener" onClick={() => klik(a.t)} className={trida}>{a.t}</a>
                    ) : (
                      <Link key={a.t} href={a.href} onClick={() => { klik(a.t); setOtevreno(false); }} className={trida}>{a.t}</Link>
                    );
                  })}
                  {volba.id === "jine" && (
                    <button type="button" onClick={() => { klik("Hledat na webu"); setOtevreno(false); window.dispatchEvent(new Event(OTEVRIT_HLEDANI)); }} className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-ink px-4 py-2.5 text-[16px] font-semibold hover:bg-sand">
                      <Search size={16} strokeWidth={1.75} /> Hledat na webu
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="border-t border-black/10 px-4 py-3 text-[15px]">
            <a href={`tel:${TEL.cislo}`} className="inline-flex items-center gap-2 font-semibold">
              <Phone size={16} strokeWidth={1.75} /> {TEL.text}
            </a>
            <span className="ml-2 text-grey">Po–Pá 7:00–15:30</span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => { setOtevreno(!otevreno); if (!otevreno) void udalost("pruvodce_otevren", {}); }}
        aria-expanded={otevreno}
        aria-label={otevreno ? "Zavřít průvodce" : "Potřebujete poradit?"}
        className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-4 text-[16px] font-semibold text-white shadow-[0_6px_20px_rgba(22,19,20,0.25)] transition-colors hover:bg-black md:px-5"
      >
        {otevreno ? <X size={22} strokeWidth={1.75} /> : <MessageCircle size={22} strokeWidth={1.75} />}
        <span className={otevreno ? "sr-only" : "hidden sm:inline"}>Potřebujete poradit?</span>
      </button>
    </div>
  );
}
