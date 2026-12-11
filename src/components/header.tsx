"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { B } from "@/lib/base";
import { TYPY } from "@/content/typy";
import { Hledani } from "@/components/hledani";

/* Pod „Prodej palet“ jsou čtyři typy palet: vracející se zákazník se ke svému dostane jedním klikem. */
const LINKS: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
  { href: "/prodej-palet/", label: "Prodej palet", sub: [...TYPY.map((t) => ({ href: t.href, label: t.t })), { href: "/zakazkova-vyroba/", label: "Zakázková výroba" }] },
  { href: "/paletove-ohradky/", label: "Ohrádky" },
  { href: "/vykup-palet/", label: "Výkup" },
  { href: "/kdo-jsme/", label: "Kdo jsme" },
  { href: "/kontakt/", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [zavrena, setZavrena] = useState(false); // nabídka typů po kliknutí zmizí, i když na ní zůstane myš
  const path = usePathname();
  /* po přechodu na jinou stránku nabídku schovat, i když na ní zůstala myš; znovu se ukáže po novém najetí */
  useEffect(() => { setZavrena(true); setOpen(false); }, [path]);
  const aktivni = (l: (typeof LINKS)[number]) => path.startsWith(l.href) || !!l.sub?.some((s) => path.startsWith(s.href));
  const polozka = (a: boolean) => `text-[16px] transition-colors hover:text-white ${a ? "text-white underline underline-offset-8" : "text-[#e3ddd3]"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink text-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-12">
        <Link href="/" aria-label="Palety Vít, úvod">
          {/* asset: brand-assets — originální logo */}
          <img src={B + "/brand/palety_logo_white.svg"} alt="Palety Vít" width={112} height={42} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Hlavní menu">
          {LINKS.map((l) =>
            l.sub ? (
              <div key={l.href} className="group relative" onMouseEnter={() => setZavrena(false)} onMouseLeave={() => setZavrena(false)}>
                <Link href={l.href} onClick={(e) => { setZavrena(true); e.currentTarget.blur(); }} className={`inline-flex items-center gap-1 ${polozka(aktivni(l))}`}>
                  {l.label}
                  <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-150 ${zavrena ? "" : "group-hover:rotate-180"} group-has-[:focus-visible]:rotate-180`} />
                </Link>
                <div className={`invisible absolute -left-4 top-full pt-4 opacity-0 transition-opacity duration-150 ${zavrena ? "" : "group-hover:visible group-hover:opacity-100"} group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100`}>
                  <div className="w-[260px] rounded-[8px] border border-line-dark bg-ink p-2">
                    {l.sub.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={(e) => { setZavrena(true); e.currentTarget.blur(); }}
                        className={`block rounded-[4px] px-3 py-2.5 text-[16px] transition-colors hover:bg-white/10 hover:text-white ${path.startsWith(s.href) ? "text-white" : "text-[#e3ddd3]"}`}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.href} href={l.href} className={polozka(aktivni(l))}>
                {l.label}
              </Link>
            ),
          )}
          <Hledani zkratka />
          <Link href="/kontakt/" className="rounded-[3px] bg-white px-4 py-2.5 text-[16px] font-semibold text-ink transition-colors hover:bg-sand">
            Poptat palety
          </Link>
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
          <Hledani />
          <button className="p-2" onClick={() => setOpen(!open)} aria-label={open ? "Zavřít menu" : "Otevřít menu"} aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line-dark px-6 pb-6 lg:hidden" aria-label="Mobilní menu">
          {LINKS.map((l) => (
            <div key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-line-dark py-4 text-lg">
                {l.label}
              </Link>
              {l.sub?.map((s) => (
                <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="block border-b border-line-dark py-3 pl-5 text-[16px] text-[#e3ddd3]">
                  {s.label}
                </Link>
              ))}
            </div>
          ))}
          <Link href="/kontakt/" onClick={() => setOpen(false)} className="mt-6 block rounded-[3px] bg-pink px-4 py-3.5 text-center font-semibold text-ink">
            Poptat palety
          </Link>
        </nav>
      )}
    </header>
  );
}
