"use client";
import { useEffect, useMemo, useState } from "react";
import { B } from "@/lib/base";

/* Kalkulačka výkupu pro soukromníky: naklikají kusy a seznam pošlou přes WhatsApp (odkaz nebo QR kód) Ondřejovi.
   Ceník za kus (c, Kč) je interní podklad z Product DNA výkupu, platný od 1. 12. 2026 (gitterbox a MARS doplnil Lukáš 11. 12. 2026).
   Na webu se ukazuje jen orientační celková částka, tabulka cen za kus ne (rozhodnutí Lukáše 1. 12. a 11. 12. 2026).
   Položky bez c (ohrádky) = cenu řekneme po zprávě. Při změně ceníku změň i CENIK_OD. Obrázky: 3D předměty z foto/3d/m (malé náhledy).
   QR kód kreslí knihovna public/lib/qrcode.js, načte se až na této stránce. */

const WA = "420777501656"; // číslo Ondřeje; na webu píšeme „nám“, ne jméno (Lukáš 11. 12. 2026)
type Radek = { id: string; n: string; h?: string; img: string; c?: number };
const CENIK_OD = "1. 12. 2026";
type Skupina = { t: string; d: string; r: Radek[] };
const SKUPINY: Skupina[] = [
  { t: "EUR paleta", d: "1200 × 800 mm, se značkou EUR nebo EPAL", r: [
    { id: "eur-a", n: "EUR A, světlá", h: "Světlé dřevo, celá a čistá", img: "eur-paleta-trida-a", c: 180 },
    { id: "eur-b", n: "EUR B, tmavá", h: "Tmavší dřevo, použitá, ale celá", img: "eur-paleta-trida-b", c: 120 },
    { id: "eur-x", n: "EUR poškozená", h: "Prasklé prkno nebo ulomený špalík", img: "vykup-eur-poskozena", c: 50 },
  ] },
  { t: "Standardní paleta", d: "1200 × 800 mm, bez značky EUR", r: [
    { id: "std-s", n: "Silná", h: "Nosnost 1 000 kg a víc", img: "paleta-1200x800-silna", c: 50 },
    { id: "std-w", n: "Slabá", h: "Nosnost pod 1 000 kg", img: "paleta-1200x800-latova", c: 40 },
    { id: "std-x", n: "Poškozená", img: "vykup-jednorazova-poskozena", c: 20 },
  ] },
  { t: "Paleta 1200 × 1000", d: "větší, takzvaná anglická", r: [
    { id: "p1210", n: "Celá", img: "paleta-1200x1000-klasicka", c: 50 },
    { id: "p1210-x", n: "Poškozená", img: "vykup-1200x1000-poskozena", c: 20 },
  ] },
  { t: "CP3", d: "1140 × 1140 mm", r: [
    { id: "cp3", n: "Celá", img: "paleta-cp3-1140x1140", c: 50 },
    { id: "cp3-x", n: "Poškozená", img: "vykup-cp3-poskozena", c: 20 },
  ] },
  { t: "Čtvercové palety", d: "1100 × 1100, 1150 × 1150, 1000 × 1000 mm", r: [
    { id: "ctv", n: "Celá", img: "paleta-1100x1100", c: 50 },
    { id: "ctv-x", n: "Poškozená", img: "vykup-ctvercova-poskozena", c: 20 },
  ] },
  { t: "Paletová ohrádka", d: "dřevěné nástavce na paletu, bereme i poškozené", r: [
    { id: "ohr", n: "1200 × 800", img: "paletovy-nastavec-1200x800" },
    { id: "ohr-m", n: "800 × 600", img: "paletovy-nastavec-800x600" },
  ] },
  { t: "Gitterbox", d: "drátěné bedny 1240 × 835 mm", r: [
    { id: "gb", n: "Celý", img: "gitterbox", c: 1100 },
    { id: "gb-x", n: "Poškozený", h: "Rezavý, prohnutý nebo s utrženou klapkou", img: "gitterbox-poskozeny", c: 800 },
  ] },
  { t: "MARS bedna", d: "plechové bedny, bereme i poškozené", r: [
    { id: "mars", n: "Velká", img: "mars-bedna-velka", c: 700 },
    { id: "mars-m", n: "Malá", img: "mars-bedna-mala", c: 300 },
  ] },
];
const VSE = SKUPINY.flatMap((g) => g.r.map((r) => ({ id: r.id, c: r.c, nazev: g.t === "EUR paleta" ? r.n : `${g.t}, ${r.n.toLowerCase()}` })));
const kc = (n: number) => n.toLocaleString("cs-CZ").replace(/\s/g, "\u00a0") + "\u00a0Kč";
const kusu = (n: number) => `${n} ${n === 1 ? "kus" : n > 1 && n < 5 ? "kusy" : "kusů"}`;

declare global { interface Window { qrcode?: (typ: number, oprava: string) => { addData: (s: string) => void; make: () => void; createSvgTag: (o: object) => string } } }

const Telefon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z" /></svg>
);

export function VykupKalkulacka() {
  const [q, setQ] = useState<Record<string, number>>({});
  const [qr, setQr] = useState("");
  const mez = (v: number) => Math.max(0, Math.min(9999, Math.floor(v) || 0));
  const nastav = (id: string, v: number) => setQ((s) => ({ ...s, [id]: mez(v) }));
  const zmen = (id: string, o: number) => setQ((s) => ({ ...s, [id]: mez((s[id] || 0) + o) }));

  const radky = VSE.filter((r) => q[r.id]).map((r) => ({ ...r, ks: q[r.id] }));
  const celkem = radky.reduce((a, r) => a + r.ks, 0);
  const castka = radky.reduce((a, r) => a + r.ks * (r.c || 0), 0);
  const bezCeny = radky.filter((r) => !r.c);
  const odkaz = useMemo(() => {
    if (!celkem) return `https://wa.me/${WA}`;
    const zprava = "Dobrý den, chci prodat:\n" + radky.map((r) => `- ${r.ks}× ${r.nazev}`).join("\n") + `\nCelkem ${kusu(celkem)}.` + (castka ? ` Podle kalkulačky zhruba ${kc(castka)}.` : "") + (bezCeny.length ? ` U ${bezCeny.length === radky.length ? "nich" : "ohrádek"} prosím o cenu.` : "");
    return `https://wa.me/${WA}?text=${encodeURIComponent(zprava)}`;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(q)]);

  // QR kód odkazu na WhatsApp (knihovna se načte jednou)
  useEffect(() => {
    let zruseno = false;
    const kresli = () => {
      if (zruseno || !window.qrcode) return;
      const k = window.qrcode(0, "L"); k.addData(odkaz); k.make();
      setQr(k.createSvgTag({ cellSize: 4, margin: 0, scalable: true }));
    };
    if (window.qrcode) kresli();
    else {
      let s = document.querySelector<HTMLScriptElement>("script[data-qr]");
      if (!s) { s = document.createElement("script"); s.src = B + "/lib/qrcode.js"; s.dataset.qr = ""; document.body.appendChild(s); }
      s.addEventListener("load", kresli);
      return () => { zruseno = true; s?.removeEventListener("load", kresli); };
    }
    return () => { zruseno = true; };
  }, [odkaz]);

  const tlacitko = "flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border text-[20px] leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <div className="grid gap-8">
        {SKUPINY.map((g) => (
          <div key={g.t} className="beat">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-ink pt-4">
              <h3 className="text-[20px] font-semibold">{g.t}</h3>
              <p className="font-mono text-[13px] text-grey">{g.d}</p>
            </div>
            <ul className="mt-2">
              {g.r.map((r) => {
                const v = q[r.id] || 0;
                return (
                  <li key={r.id} className={`flex items-center gap-3 rounded-[6px] px-2 py-2.5 transition-colors sm:gap-4 ${v ? "bg-sand" : ""}`}>
                    <img src={`${B}/foto/3d/m/${r.img}.webp`} alt="" width={72} height={54} className="h-[39px] w-[52px] shrink-0 rounded-[4px] border border-black/10 bg-sand object-cover sm:h-[54px] sm:w-[72px]" loading="lazy" />
                    <div className="min-w-0 flex-1">
                      <b className="block text-[17px] font-semibold leading-snug">{r.n}</b>
                      {r.h && <span className="block text-[15px] leading-snug text-grey">{r.h}</span>}
                    </div>
                    <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                      <button type="button" onClick={() => zmen(r.id, -1)} disabled={!v} aria-label={`Ubrat: ${g.t}, ${r.n}`} className={`${tlacitko} border-black/25 hover:border-ink disabled:opacity-40`}>−</button>
                      <input type="number" min={0} max={9999} inputMode="numeric" value={v} onChange={(e) => nastav(r.id, +e.target.value)} onFocus={(e) => e.target.select()} aria-label={`Počet kusů: ${g.t}, ${r.n}`} className="tabular h-10 w-9 rounded-[3px] sm:h-11 sm:w-14 border border-transparent bg-transparent text-center text-[17px] font-semibold [appearance:textfield] hover:border-black/25 focus:border-ink focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                      <button type="button" onClick={() => zmen(r.id, 1)} aria-label={`Přidat: ${g.t}, ${r.n}`} className={`${tlacitko} border-ink bg-ink text-white hover:bg-black`}>+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <aside className="self-start rounded-[8px] bg-ink p-7 text-white lg:sticky lg:top-28" aria-live="polite">
        {castka ? (
          <>
            <p className="font-mono text-[13px] text-grey-light">Dostanete zhruba</p>
            <p className="tabular mt-1 text-[clamp(2.4rem,4.4vw,3.4rem)] font-semibold leading-none tracking-[-0.02em]">{kc(castka)}</p>
            <p className="tabular mt-2 text-[16px] text-grey-soft">za {kusu(celkem)}{bezCeny.length ? ", u ohrádek řekneme cenu po zprávě" : ""}</p>
          </>
        ) : (
          <>
            <p className="font-mono text-[13px] text-grey-light">Naklikáno</p>
            <p className="tabular mt-1 text-[clamp(2.4rem,4.4vw,3.4rem)] font-semibold leading-none tracking-[-0.02em]">{kusu(celkem)}</p>
            {celkem > 0 && <p className="mt-2 text-[16px] text-grey-soft">Cenu ohrádek řekneme po zprávě.</p>}
          </>
        )}
        {celkem ? (
          <ul className="mt-5 border-t border-white/20">
            {radky.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5 text-[16px]"><span>{r.nazev}</span><b className="tabular font-semibold">{r.ks}×</b></li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[16px] text-grey-light">Přidejte kusy tlačítkem + u palet, které máte.</p>
        )}
        <div className="mt-6 flex items-center gap-4">
          <div className="h-[116px] w-[116px] shrink-0 rounded-[6px] bg-white p-2 [&_svg]:h-full [&_svg]:w-full" role="img" aria-label="QR kód: zpráva pro WhatsApp" dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="text-[15px] leading-relaxed text-grey-soft"><b className="block text-[17px] font-semibold text-white">Pošlete nám seznam</b>Namiřte na kód foťák v mobilu. Otevře se WhatsApp se zprávou, kterou jen odešlete. Můžete přidat fotku.</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={odkaz} target="_blank" rel="noopener" className="rounded-[3px] bg-pink px-5 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-pink-dark">Napište nám na WhatsApp</a>
          <a href="tel:+420777501656" className="flex items-center justify-center gap-2 rounded-[3px] border border-white/70 px-5 py-3.5 font-semibold transition-colors hover:bg-white hover:text-ink"><Telefon />Zavolejte nám</a>
        </div>
        <ul className="mt-6 grid gap-2 border-t border-white/20 pt-5 text-[16px] text-[#e3ddd3]">
          <li><a href="https://www.google.com/maps/search/?api=1&query=Palety+V%C3%ADt+Lomni%C4%8Dka+187" target="_blank" rel="noopener" className="underline underline-offset-4">Lomnička 187, Tišnov</a></li>
          <li>Pondělí až pátek 7:00–15:30, bez ohlášení</li>
          <li>Palety roztřídíme a vyplatíme hotově</li>
          <li>Telefon i WhatsApp <a href="tel:+420777501656" className="underline underline-offset-4">777 501 656</a></li>
        </ul>
        <p className="mt-5 text-[14px] leading-relaxed text-grey-light">Částka je orientační, podle ceníku platného od {CENIK_OD}. Konečnou určí přebrání u nás na místě, před vámi. Nevíte, jakou paletu máte? Pošlete fotku na WhatsApp.</p>
      </aside>

      {/* telefon: naklikaný počet a WhatsApp pořád po ruce */}
      {celkem > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-white/15 bg-ink px-5 py-3 text-white lg:hidden">
          <div className="leading-tight">{castka ? <><b className="tabular block text-[18px] font-semibold">zhruba {kc(castka)}</b><span className="tabular text-[13px] text-grey-light">za {kusu(celkem)}</span></> : <><b className="tabular block text-[18px] font-semibold">{kusu(celkem)}</b><span className="text-[13px] text-grey-light">naklikáno</span></>}</div>
          <div className="flex gap-2">
            <a href="tel:+420777501656" aria-label="Zavolejte nám" className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/70"><Telefon /></a>
            <a href={odkaz} target="_blank" rel="noopener" className="flex h-11 items-center rounded-[3px] bg-pink px-5 font-semibold text-ink">WhatsApp</a>
          </div>
        </div>
      )}
    </div>
  );
}
