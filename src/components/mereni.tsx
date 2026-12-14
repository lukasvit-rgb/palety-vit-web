"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { INDEXOVAT } from "@/lib/indexace";
import { akce } from "@/lib/cesta";

/* Měření návštěvnosti (Google Analytics, stejné ID jako na starém webu) a lišta souhlasu.
   Google se načte až po kliknutí na „Souhlasím“. Bez souhlasu web nic neměří a cookies neukládá.
   Volba se pamatuje v prohlížeči (localStorage), znovu ji otevře „Nastavení cookies“ v patičce.
   Měří jen ostrý web (NEXT_PUBLIC_INDEXOVAT=ano). NEXT_PUBLIC_MERENI_TEST=ano ukáže lištu i na zkušebním webu,
   ale Google nenačte, ať zkoušky nekazí čísla. */

const GA_ID = "G-95M3K5K8N4";
const KLIC = "pv-cookies-2"; // od 10. 12. 2026 souhlas zahrnuje i Google Ads
const KLIC_STARY = "pv-cookies"; // dřívější souhlas jen s Analytics
const ZAPNUTO = INDEXOVAT || process.env.NEXT_PUBLIC_MERENI_TEST === "ano";
const NACIST_GOOGLE = INDEXOVAT;
const OTEVRIT = "pv-cookies-otevrit";
// Počítadlo návštěv bez cookies (Cloudflare Web Analytics): nic neukládá, nikoho nesleduje napříč weby,
// proto běží i bez souhlasu. Kód webu (veřejný, smí být ve stránce) přichází při sestavení. Od 14. 12. 2026.
const CF_TOKEN = process.env.NEXT_PUBLIC_CF_WEB_TOKEN || "";

type Volba = "ano" | "ne";

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void }
}

function spustitGoogle(reklamy = true) {
  if (!NACIST_GOOGLE || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag potřebuje objekt arguments, ne pole
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ...(reklamy
      ? { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" }
      : { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }),
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

/* Události pro GA4 (a přes import i pro Google Ads). Bez souhlasu Google neběží a nic se neposílá.
   Názvy domluvené s vláknem Analytics (ranní přehled): generate_lead, click_tel, click_email.
   Vrátí slib, který se splní po odeslání, nejpozději za 800 ms (ať odchod na děkovačku událost neztratí). */
export function udalost(nazev: string, parametry: Record<string, unknown> = {}): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  zapsatDoCesty(nazev, parametry);
  if (!window.gtag) return Promise.resolve();
  return new Promise((hotovo) => {
    const t = window.setTimeout(hotovo, 800);
    window.gtag!("event", nazev, { ...parametry, transport_type: "beacon", event_callback: () => { clearTimeout(t); hotovo(); } });
  });
}

/* Totéž lidsky do cesty návštěvníka pro AI CRM (src/lib/cesta.ts): zůstává v prohlížeči, odejde jen s poptávkou. */
function zapsatDoCesty(nazev: string, p: Record<string, unknown>) {
  const rozmer = `${p.delka} × ${p.sirka} mm, ${p.nosnost} kg${p.vlastni ? ", vlastní konstrukce" : ""}`;
  const text: Record<string, string> = {
    navrhar_otevren: `Návrhář: ${rozmer}`, navrhar_zmena: `Návrhář: ${rozmer}`,
    navrhar_vykres_stazen: `Stáhl výkres ${rozmer}`,
    click_tel: `Klik na telefon (${p.stranka})`, click_email: `Klik na e-mail (${p.stranka})`,
  };
  if (text[nazev]) akce(text[nazev]);
}

/* Kliky na telefon a e-mail kdekoli na webu. */
let sleduji = false;
function sledovatKontakty() {
  if (sleduji) return;
  sleduji = true;
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href^='tel:'], a[href^='mailto:']") as HTMLAnchorElement | null;
    if (!a) return;
    const tel = a.href.startsWith("tel:");
    void udalost(tel ? "click_tel" : "click_email", { stranka: location.pathname, umisteni: a.closest("header") ? "hlavicka" : a.closest("footer") ? "paticka" : "obsah" });
  }, true);
}

function spustitPocitadlo() {
  if (!NACIST_GOOGLE || !CF_TOKEN || document.querySelector("script[data-cf-beacon]")) return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN, spa: true }));
  document.head.appendChild(s);
}

function smazatCookiesGoogle() {
  const domeny = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
  for (const c of document.cookie.split(";")) {
    const jmeno = c.split("=")[0].trim();
    if (!/^_ga|^_gid|^_gat|^_gcl/.test(jmeno)) continue;
    for (const d of domeny)
      document.cookie = `${jmeno}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? "; domain=" + d : ""}`;
  }
}

function cist(): Volba | null {
  try {
    const v = localStorage.getItem(KLIC);
    return v === "ano" || v === "ne" ? v : null;
  } catch {
    return null;
  }
}

export function Mereni() {
  const [otevrena, setOtevrena] = useState(false);

  useEffect(() => {
    sledovatKontakty();
    spustitPocitadlo();
    if (!ZAPNUTO) return;
    const v = cist();
    if (v === "ano") spustitGoogle();
    else if (v === null) {
      // kdo dřív souhlasil jen s Analytics, tomu měříme dál jen Analytics a zeptáme se znovu
      let stary: string | null = null;
      try { stary = localStorage.getItem(KLIC_STARY); } catch { /* soukromé okno */ }
      if (stary === "ano") spustitGoogle(false);
      setOtevrena(true);
    }
    const otevrit = () => setOtevrena(true);
    window.addEventListener(OTEVRIT, otevrit);
    return () => window.removeEventListener(OTEVRIT, otevrit);
  }, []);

  if (!ZAPNUTO || !otevrena) return null;

  const zvolit = (v: Volba) => {
    const predtim = cist();
    try { localStorage.setItem(KLIC, v); } catch { /* soukromé okno: volba platí do zavření stránky */ }
    setOtevrena(false);
    try { localStorage.removeItem(KLIC_STARY); } catch { /* nic */ }
    if (v === "ano") {
      if (window.gtag) window.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
      else spustitGoogle();
    } else if (predtim === "ano" || window.gtag) { smazatCookiesGoogle(); location.reload(); }
  };

  /* Štítek „Powered by Netlify“ je od 10. 12. 2026 vypnutý (tarif Personal), lišta je zase u spodního okraje. */
  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[90] md:inset-x-auto md:right-6 md:bottom-6 md:max-w-[26rem]">
      <div className="rounded-[8px] border border-black/10 bg-white p-5 text-ink shadow-[0_8px_32px_rgba(22,19,20,.16)]">
        <p className="text-[16px] font-semibold">Můžeme měřit návštěvnost a reklamy?</p>
        <p className="mt-2 text-[15px] leading-relaxed text-grey">
          S vaším souhlasem použijeme Google Analytics a Google Ads, abychom viděli, které stránky lidem pomáhají a které reklamy přivádějí poptávky. Bez souhlasu nic neměříme.{" "}
          <Link href="/ochrana-osobnich-udaju/#cookies" className="underline underline-offset-4 hover:text-ink">Víc o cookies</Link>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => zvolit("ne")} className="h-12 rounded-[3px] border border-ink px-4 text-[16px] font-semibold transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            Nesouhlasím
          </button>
          <button type="button" onClick={() => zvolit("ano")} className="h-12 rounded-[3px] border border-ink bg-ink px-4 text-[16px] font-semibold text-white transition-colors hover:bg-ink-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            Souhlasím
          </button>
        </div>
      </div>
    </div>
  );
}

/* Odkaz v patičce: znovu otevře lištu (změna nebo odvolání souhlasu). */
export function NastaveniCookies({ className }: { className?: string }) {
  if (!ZAPNUTO) return null;
  return (
    <>
      {" · "}
      <button type="button" onClick={() => window.dispatchEvent(new Event(OTEVRIT))} className={className}>
        Nastavení cookies
      </button>
    </>
  );
}
