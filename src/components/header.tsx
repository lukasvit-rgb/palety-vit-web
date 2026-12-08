"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { B } from "@/lib/base";

const LINKS = [
  { href: "/prodej-palet/", label: "Prodej palet" },
  { href: "/paletove-ohradky/", label: "Ohrádky" },
  { href: "/atypicke-palety/", label: "Atypické palety" },
  { href: "/vykup-palet/", label: "Výkup" },
  { href: "/opravene-palety/", label: "Opravy" },
  { href: "/kdo-jsme/", label: "Kdo jsme" },
  { href: "/kontakt/", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink text-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-12">
        <Link href="/" aria-label="Palety Vít, úvod">
          {/* asset: brand-assets — originální logo */}
          <img src={B + "/brand/palety_logo_white.svg"} alt="Palety Vít" width={112} height={42} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Hlavní menu">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[16px] transition-colors hover:text-white ${path.startsWith(l.href) ? "text-white underline underline-offset-8" : "text-[#e3ddd3]"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/kontakt/" className="rounded-[3px] bg-white px-4 py-2.5 text-[16px] font-semibold text-ink transition-colors hover:bg-sand">
            Poptat palety
          </Link>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Zavřít menu" : "Otevřít menu"} aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-line-dark px-6 pb-6 lg:hidden" aria-label="Mobilní menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line-dark py-4 text-lg">
              {l.label}
            </Link>
          ))}
          <Link href="/kontakt/" onClick={() => setOpen(false)} className="mt-6 block rounded-[3px] bg-pink px-4 py-3.5 text-center font-semibold text-ink">
            Poptat palety
          </Link>
        </nav>
      )}
    </header>
  );
}
