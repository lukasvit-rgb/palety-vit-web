"use client";
import { useEffect } from "react";
import { B } from "@/lib/base";

/* Odeslání všech formulářů na webu (poptávka i výkup, i ve výkupních stránkách z HTML).
   1) Netlify Forms: celá poptávka včetně fotky, upozornění e-mailem na info@paletyvit.cz.
   2) /api/lead: kontakt do CRM CliqSales (funkce ze šablony Vibe Builderu, beze změny).
   Na děkovačku se přejde až po úspěšném uložení poptávky. CRM selhání poptávku neztratí:
   poptávka už je v e-mailu, kontakt se doplní ručně. */

const CHYBA = "Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo zavolejte +420 730 154 501.";

function hlaska(form: HTMLFormElement, text: string) {
  let el = form.querySelector<HTMLElement>("[data-hlaska]");
  if (!el) {
    el = document.createElement("p");
    el.dataset.hlaska = "";
    el.setAttribute("role", "alert");
    el.style.cssText = "color:#B3261E;font-size:16px;line-height:1.5;margin:4px 0 0";
    form.appendChild(el);
  }
  el.textContent = text;
}

async function odeslat(form: HTMLFormElement) {
  const data = new FormData(form);
  if (String(data.get("bot-field") ?? "").trim()) return true; // robot: tiše „úspěch“
  const souhlas = form.querySelector<HTMLInputElement>('input[name="souhlas"]');
  if (souhlas && !souhlas.checked) {
    hlaska(form, "Potvrďte prosím souhlas se zpracováním údajů.");
    souhlas.focus();
    return false;
  }
  data.set("stranka", location.pathname);
  await odeslatData(data);
  return true;
}

/* uloží data do poptávek (Netlify Forms „poptavka“) a kontakt do CRM; používá i výkres z návrháře palet */
export async function odeslatData(data: FormData) {
  if (!data.get("form-name")) data.set("form-name", "poptavka");
  const maSoubor = [...data.values()].some((v) => v instanceof File && v.size > 0);
  const telo: BodyInit = maSoubor
    ? data
    : new URLSearchParams([...data.entries()].map(([k, v]) => [k, String(v)]));
  const r = await fetch(B + "/", {
    method: "POST",
    body: telo,
    ...(maSoubor ? {} : { headers: { "Content-Type": "application/x-www-form-urlencoded" } }),
  });
  if (!r.ok) throw new Error("netlify-forms " + r.status);

  // Kontakt do CRM: šablona chce e-mail a souhlas; bez e-mailu poptávka zůstane jen v e-mailu.
  const email = String(data.get("email") ?? "").trim();
  if (email) {
    const jmeno = [data.get("jmeno"), data.get("firma")].filter(Boolean).join(", ");
    await fetch(B + "/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jmeno, email, telefon: String(data.get("telefon") ?? ""), souhlas: true, web: "" }),
      signal: AbortSignal.timeout(12000),
    }).catch(() => undefined);
  }
}

export function OdeslaniFormulare() {
  useEffect(() => {
    const onSubmit = async (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!(form instanceof HTMLFormElement) || !form.hasAttribute("data-netlify")) return;
      e.preventDefault();
      const tlacitko = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (tlacitko?.disabled) return;
      const puvodni = tlacitko?.innerHTML;
      if (tlacitko) { tlacitko.disabled = true; tlacitko.textContent = "Odesílám…"; }
      try {
        if (await odeslat(form)) location.href = B + "/dekujeme/";
        else if (tlacitko) { tlacitko.disabled = false; tlacitko.innerHTML = puvodni ?? ""; }
      } catch {
        hlaska(form, CHYBA);
        if (tlacitko) { tlacitko.disabled = false; tlacitko.innerHTML = puvodni ?? ""; }
      }
    };
    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, []);
  return null;
}
