/* Výkresová dokumentace palety z návrháře jako PDF (Lukáš 9. 12.: „výkresová dokumentace“, ne „technický list“) (lead magnet, přání Lukáše 9. 12. 2026: výkres výměnou za kontakt).
   Stránka A4 na šířku se nakreslí v prohlížeči na plátno (300 dpi) a vloží do PDF jako jeden obrázek,
   takže čeština i písma webu vyjdou přesně a nepotřebujeme žádnou knihovnu.
   Údaje zákazníka (firma, IČO z ARES, sídlo, jméno, e-mail, telefon) jsou přímo v listu.
   Ochrana: vodoznak „Palety Vít“ jen v ukázce na webu; stažené PDF je bez vodoznaku, zákazník už nám dal kontakt
   (Lukáš 10. 12. 2026). Údaje zákazníka jsou v listu. Vždy jen orientační návrh. */
import type { Navrh, Zadani } from "./navrhar";
import { B } from "./base";

const PX = 3508, PY = 2480; // A4 na šířku při 300 dpi
const INK = "#161314", GREY = "#6b6560", PINK = "#ff4fa3", DREVO = "#f3e3c4", DREVO2 = "#e6cfa3";
// barvy dílů, stejné ve všech pohledech (jako ve vzoru od Lukáše z Pinterestu, ale v odstínech dřeva značky)
const BARVA = { horni: "#f5e8cc", slak: "#e8c27e", lizina: "#ecd9b2", spalik: "#d6a65c" };
const cislo = (n: number) => Math.round(n).toLocaleString("cs-CZ");

export type Kdo = { jmeno: string; firma: string; ico?: string; sidlo?: string; email: string; telefon?: string };

function pisma() {
  const css = getComputedStyle(document.documentElement);
  const sans = css.getPropertyValue("--font-archivo").trim() || "Arial";
  const mono = css.getPropertyValue("--font-plex-mono").trim() || "monospace";
  return { sans: `${sans}, Arial, sans-serif`, mono: `${mono}, monospace` };
}

function nactiObrazek(src: string) {
  return new Promise<HTMLImageElement | null>((ok) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => ok(null);
    i.src = src;
  });
}

export async function vykresPdf(z: Zadani, n: Navrh, kdo: Kdo): Promise<Blob> {
  const c = document.createElement("canvas");
  await kresliVykres(c, z, n, kdo, 1, undefined, false);
  const jpeg = await new Promise<Blob>((ok) => c.toBlob((b) => ok(b!), "image/jpeg", 0.86));
  return jpegDoPdf(new Uint8Array(await jpeg.arrayBuffer()), PX, PY, `Výkresová dokumentace palety ${z.delka} × ${z.sirka} mm`);
}

/* nakreslí list na plátno; m = měřítko (1 = 300 dpi pro PDF, menší pro náhled na webu) */
// vzor = text podtitulu místo údajů o paletě (ukázka výkresu na webu, ne návrh zákazníka)
// vodoznak = jen ukázka na webu; stažené PDF ho nemá
export async function kresliVykres(c: HTMLCanvasElement, z: Zadani, n: Navrh, kdo: Kdo, m = 1, vzor?: string, vodoznak = true) {
  await document.fonts?.ready;
  const F = pisma();
  c.width = Math.round(PX * m); c.height = Math.round(PY * m);
  const g = c.getContext("2d")!;
  g.scale(m, m);
  g.fillStyle = "#fff"; g.fillRect(0, 0, PX, PY);
  g.lineJoin = "round";

  // text; max = šířka, do které se musí vejít (písmo se zmenší)
  const text = (t: string, x: number, y: number, size: number, o: { w?: number; color?: string; align?: CanvasTextAlign; mono?: boolean; max?: number } = {}) => {
    let sz = size;
    const nastav = () => { g.font = `${o.w ?? 400} ${sz}px ${o.mono ? F.mono : F.sans}`; };
    nastav();
    while (o.max && sz > 22 && g.measureText(t).width > o.max) { sz -= 2; nastav(); }
    g.fillStyle = o.color ?? INK; g.textAlign = o.align ?? "left"; g.textBaseline = "alphabetic";
    g.fillText(t, x, y);
  };
  const cara = (x1: number, y1: number, x2: number, y2: number, w = 3, color = INK) => {
    g.strokeStyle = color; g.lineWidth = w; g.setLineDash([]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  };
  const obd = (x: number, y: number, w: number, h: number, fill = DREVO) => {
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    g.strokeStyle = INK; g.lineWidth = 3; g.setLineDash([]); g.strokeRect(x, y, w, h);
  };
  // kóta: vodorovná (svisla = false) nebo svislá, s pomocnými čarami a šikmými značkami
  const kota = (a: number, b: number, poz: number, popis: string, svisla = false, od?: number) => {
    const L = (x1: number, y1: number, x2: number, y2: number) => cara(x1, y1, x2, y2, 2.5, GREY);
    const stitek = (cx: number, cy: number) => {
      g.font = `500 40px ${F.mono}`;
      const w = g.measureText(popis).width + 24; g.fillStyle = "#fff"; g.fillRect(cx - w / 2, cy - 28, w, 56);
      text(popis, cx, cy + 14, 40, { mono: true, align: "center", w: 500 });
    };
    if (!svisla) {
      if (od !== undefined) { L(a, od, a, poz + 14); L(b, od, b, poz + 14); }
      L(a, poz, b, poz); L(a - 12, poz + 12, a + 12, poz - 12); L(b - 12, poz + 12, b + 12, poz - 12);
      stitek((a + b) / 2, poz);
    } else {
      if (od !== undefined) { L(od, a, poz - 14, a); L(od, b, poz - 14, b); }
      L(poz, a, poz, b); L(poz - 12, a + 12, poz + 12, a - 12); L(poz - 12, b + 12, poz + 12, b - 12);
      g.save(); g.translate(poz, (a + b) / 2); g.rotate(-Math.PI / 2); stitek(0, 0); g.restore();
    }
  };
  const popisek = (t: string, x: number, y: number) => text(t.toUpperCase(), x, y, 34, { w: 500, color: GREY, mono: true });

  const { L, W, tl, tlSlak: tS, tlLizina: tL, sirkaSlak: sS, sirkaLizina: sL, horni, sirkaPrkna: bw, slaky, lizin, spalik } = n;
  const [bx, sd, hk] = spalik;
  const mez = (W - horni * bw) / (horni - 1);
  // krajní svlak i špalík lícují s čelem palety, krajní ližina i špalík s bokem; rozhoduje ten širší
  const xk = L / 2 - Math.max(bx, sS) / 2, kL = Math.max(sd, sL);
  const xs = Array.from({ length: slaky }, (_, i) => -xk + (2 * xk * i) / (slaky - 1)); // středy svlaků od středu palety
  const zl = Array.from({ length: lizin }, (_, i) => -(W / 2 - kL / 2) + (i * (W - kL)) / (lizin - 1)); // středy ližin
  const zh = Array.from({ length: horni }, (_, i) => -W / 2 + bw / 2 + i * (bw + mez)); // středy horních prken
  const H = n.vyska;
  const datum = new Date();
  const cisloListu = vzor ? "VD-VZOR-1200x800" : `VD-${datum.getFullYear()}${String(datum.getMonth() + 1).padStart(2, "0")}${String(datum.getDate()).padStart(2, "0")}-${z.delka}x${z.sirka}`;

  // --- rám listu ---
  const X0 = 90, Y0 = 90, X1 = PX - 90, Y1 = PY - 90;
  g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
  const YH = 340, YC = 600, YD = 1700, YF = 2240, XV = 1980; // hlavička, zákazník, výkresy, tabulky, pata; svislý dělič výkresů

  // hlavička
  const logo = await nactiObrazek(B + "/brand/palety_logo_black.svg");
  if (logo) g.drawImage(logo, 150, 140, 160 * (677.14 / 255.5), 160);
  cara(640, Y0, 640, YH);
  text("Orientační výkresová dokumentace palety", 700, 215, 80, { w: 600, max: 1920 });
  text(vzor ?? `Nová paleta na míru ${cislo(z.delka)} × ${cislo(z.sirka)} mm · nosnost do ${cislo(z.nosnost)} kg · ${n.vlastni ? "konstrukce podle zadání zákazníka" : "orientační návrh"}`, 700, 292, 42, { color: GREY, max: 1900 });
  cara(2660, Y0, 2660, YH); cara(2660, 215, X1, 215);
  popisek("Číslo výkresu", 2700, 145); text(cisloListu, 2700, 195, 42, { mono: true, w: 500, max: 700 });
  popisek("Datum", 2700, 270); text(datum.toLocaleDateString("cs-CZ"), 2700, 320, 42, { mono: true, w: 500 });
  cara(X0, YH, X1, YH, 5);

  // --- zákazník: hlavní údaj listu (přání Lukáše 9. 12.) ---
  g.fillStyle = PINK; g.fillRect(150, YH + 45, 16, YC - YH - 90);
  popisek("Pro zákazníka", 200, YH + 80);
  text(kdo.firma, 200, YH + 168, 80, { w: 600, max: 1950 });
  text([kdo.ico && `IČO ${kdo.ico}`, kdo.sidlo].filter(Boolean).join(" · "), 200, YH + 228, 40, { color: GREY, max: 1950 });
  cara(2300, YH, 2300, YC);
  popisek("Kontaktní osoba", 2350, YH + 80);
  text(kdo.jmeno, 2350, YH + 140, 54, { w: 600, max: 1020 });
  // telefon je nepovinný (Lukáš 10. 12.): když chybí, e-mail se posune na jeho řádek
  [kdo.telefon, kdo.email].filter(Boolean).forEach((t, i) => text(t!, 2350, YH + 192 + i * 44, 38, { max: 1020 }));
  cara(X0, YC, X1, YC, 5);

  // řetězová kóta: hranice v px (vzestupně), popisky úseků; svisla = svislá kóta (hranice jsou y)
  const retez = (hr: number[], popisy: string[], poz: number, svisla = false, od?: number, strana: 1 | -1 = 1) => {
    const L2 = (x1: number, y1: number, x2: number, y2: number) => cara(x1, y1, x2, y2, 2.2, GREY);
    g.font = `500 32px ${F.mono}`;
    hr.forEach((h) => {
      if (!svisla) { if (od !== undefined) L2(h, od, h, poz + 12); L2(h - 9, poz + 9, h + 9, poz - 9); }
      else { if (od !== undefined) L2(od, h, poz - 12 * strana, h); L2(poz - 9, h + 9, poz + 9, h - 9); }
    });
    if (!svisla) L2(hr[0], poz, hr[hr.length - 1], poz); else L2(poz, hr[0], poz, hr[hr.length - 1]);
    let posun = 0;
    popisy.forEach((t, i) => {
      const a = hr[i], b = hr[i + 1], st = (a + b) / 2, tw = g.measureText(t).width;
      if (!svisla) {
        const uzky = b - a < tw + 10;
        posun = uzky ? (posun === 1 ? -1 : 1) : 0; // úzký úsek: popisek pod čáru, další úzký zase nad
        text(t, st, poz - 12 + (posun === 1 ? 46 : 0), 32, { mono: true, align: "center", w: 500, color: INK });
      } else {
        const uzky = b - a < 40;
        posun = uzky ? (posun === 1 ? 0 : 1) : 0;
        text(t, poz - (18 + posun * 80) * strana, st + 11, 32, { mono: true, align: strana === 1 ? "right" : "left", w: 500 });
      }
    });
  };
  const d = (x: number) => (Math.round(x * 10) / 10).toLocaleString("cs-CZ");
  // řetěz kót z úseků v mm (od kraje palety): díly i mezery mezi nimi, u kraje i odsazení, když je díl užší než špalík
  const useky = (stredy: number[], sirka: number, celk: number, o: number, s: number) => {
    const hr: number[] = [], p: string[] = [];
    const a = stredy.map((c) => c + celk / 2 - sirka / 2);
    if (a[0] > 0.5) { hr.push(o); p.push(d(a[0])); }
    a.forEach((x, i) => { hr.push(o + x * s, o + (x + sirka) * s); p.push(`${sirka}`); if (i < a.length - 1) p.push(d(a[i + 1] - x - sirka)); });
    const konec = celk - a[a.length - 1] - sirka;
    if (konec > 0.5) { hr.push(o + celk * s); p.push(d(konec)); }
    return [hr, p] as const;
  };

  // --- vlevo pohled shora (svlaky prosvítají mezerami mezi prkny), vpravo z boku a z čela ---
  popisek("Pohled shora", 150, YC + 70);
  ([["Horní prkna", BARVA.horni], ["Svlaky", BARVA.slak], ["Ližiny", BARVA.lizina], ["Špalíky", BARVA.spalik]] as const).forEach(([t, b], i) => {
    const x = 640 + i * 340;
    obd(x, YC + 38, 56, 40, b);
    text(t, x + 76, YC + 70, 34, { color: GREY });
  });
  const T = { x: 640, y: YC + 150, w: XV - 640 - 140, h: YD - YC - 150 - 190 };
  const s1 = Math.min(T.w / L, T.h / W);
  const ox = T.x + (T.w - L * s1) / 2, oy = T.y + (T.h - W * s1) / 2;
  xs.forEach((x) => obd(ox + (x + L / 2 - sS / 2) * s1, oy, sS * s1, W * s1, BARVA.slak));
  zh.forEach((zc) => obd(ox, oy + (zc + W / 2 - bw / 2) * s1, L * s1, bw * s1, BARVA.horni));
  if (horni <= 14) {
    const hrH: number[] = [], pH: string[] = [];
    zh.forEach((zc, i) => { const y0 = oy + (zc + W / 2 - bw / 2) * s1; hrH.push(y0, y0 + bw * s1); pH.push(`${bw}`); if (i < horni - 1) pH.push(d(mez)); });
    retez(hrH, pH, ox - 60, true, ox - 8);
  }
  kota(oy, oy + W * s1, ox - 300, cislo(W), true, ox - 70);
  const [hrT, pT] = useky(xs, sS, L, ox, s1);
  retez(hrT, pT, oy + W * s1 + 60, false, oy + W * s1 + 8);
  kota(ox, ox + L * s1, oy + W * s1 + 160, cislo(L), false, oy + W * s1 + 70);
  cara(XV, YC, XV, YD);

  const YM = (YC + YD) / 2;
  const s2 = Math.min((X1 - XV - 440) / W, (X1 - XV - 300) / L, 1.4, 200 / H);
  // z boku (délka)
  popisek("Pohled z boku", XV + 60, YC + 70);
  const bx0 = XV + 120 + (X1 - XV - 300 - L * s2) / 2, by0 = YC + 130 + H * s2;
  obd(bx0, by0 - tL * s2, L * s2, tL * s2, BARVA.lizina);
  xs.forEach((x) => {
    obd(bx0 + (x + L / 2 - bx / 2) * s2, by0 - (tL + hk) * s2, bx * s2, hk * s2, BARVA.spalik);
    obd(bx0 + (x + L / 2 - sS / 2) * s2, by0 - (tL + hk + tS) * s2, sS * s2, tS * s2, BARVA.slak);
  });
  obd(bx0, by0 - H * s2, L * s2, tl * s2, BARVA.horni);
  kota(by0 - H * s2, by0, bx0 + L * s2 + 70, cislo(H), true, bx0 + L * s2 + 10);
  const [hrS, pS] = useky(xs, bx, L, bx0, s2);
  retez(hrS, pS, by0 + 60, false, by0 + 8);
  kota(bx0, bx0 + L * s2, by0 + 160, cislo(L), false, by0 + 70);
  cara(XV, YM, X1, YM);
  // z čela (šířka), vlevo výšky po vrstvách
  popisek("Pohled z čela", XV + 60, YM + 70);
  // tenké vrstvy by se v kótách slily, proto výška po vrstvách jako text
  text(`Výška ${cislo(H)} = prkna ${tl} + svlaky ${tS} + špalíky ${hk} + ližiny ${tL} mm`, XV + 60, YM + 120, 32, { color: GREY, mono: true, max: X1 - XV - 120 });
  const cx0 = XV + 220 + (X1 - XV - 320 - W * s2) / 2, cy0 = YM + 160 + H * s2;
  zl.forEach((zc) => {
    obd(cx0 + (zc + W / 2 - sL / 2) * s2, cy0 - tL * s2, sL * s2, tL * s2, BARVA.lizina);
    obd(cx0 + (zc + W / 2 - sd / 2) * s2, cy0 - (tL + hk) * s2, sd * s2, hk * s2, BARVA.spalik);
  });
  obd(cx0, cy0 - (tL + hk + tS) * s2, W * s2, tS * s2, BARVA.slak);
  zh.forEach((zc) => obd(cx0 + (zc + W / 2 - bw / 2) * s2, cy0 - H * s2, bw * s2, tl * s2, BARVA.horni));
  kota(cy0 - H * s2, cy0, cx0 - 70, cislo(H), true, cx0 - 10);
  const [hrL, pL] = useky(zl, sL, W, cx0, s2);
  retez(hrL, pL, cy0 + 60, false, cy0 + 8);
  kota(cx0, cx0 + W * s2, cy0 + 160, cislo(W), false, cy0 + 70);
  cara(X0, YD, X1, YD, 5);

  // --- tabulky: rozpis materiálu, parametry, zákazník ---
  const XA = X0, XB = 1520, XC = 2420;
  cara(XB, YD, XB, YF); cara(XC, YD, XC, YF);
  const RADEK = 72, Y_T = YD + 64;
  const tabulka = (x0: number, x1: number, nazev: string, radky: [string, string][], sloupec: number) => {
    popisek(nazev, x0 + 50, Y_T);
    radky.forEach(([a, b], i) => {
      const y = Y_T + 40 + (i + 1) * RADEK;
      text(a, x0 + 50, y - 26, 38, { color: GREY });
      text(b || "—", x0 + 50 + sloupec, y - 26, 38, { w: 600, max: x1 - x0 - 100 - sloupec });
      if (i < radky.length - 1) cara(x0 + 50, y, x1 - 50, y, 2, "#ddd8d2");
    });
  };
  tabulka(XA, XB, "Rozpis materiálu (mm)", [
    ["Horní prkna", `${horni} ks · ${cislo(L)} × ${bw} × ${tl}`],
    ["Svlaky", `${slaky} ks · ${cislo(W)} × ${sS} × ${tS}`],
    ["Ližiny", `${lizin} ks · ${cislo(L)} × ${sL} × ${tL}`],
    ["Špalíky", `${n.spaliku} ks · ${bx} × ${sd} × ${hk}`],
  ], 300);
  tabulka(XB, XC, "Parametry", [
    ["Rozměr", `${cislo(z.delka)} × ${cislo(z.sirka)} mm`],
    ["Výška", `${cislo(H)} mm`],
    ["Nosnost", `do ${cislo(z.nosnost)} kg`],
    ["Síla prken", tl === tS && tS === tL ? `${tl} mm` : `${tl} / ${tS} / ${tL} mm`],
    ["Hmotnost", `asi ${n.hmotnost} kg`],
  ], 280);
  tabulka(XC, X1, "Zpracoval", [
    ["Firma", "Palety Vít s.r.o."],
    ["Adresa", "Lomnička 187, 666 01 Tišnov"],
    ["Telefon", "+420 730 154 501"],
    ["E-mail", "info@paletyvit.cz"],
    ["Web", "paletyvit.cz"],
  ], 230);
  cara(X0, YF, X1, YF, 5);

  // --- pata ---
  g.fillStyle = PINK; g.fillRect(150, YF + 60, 14, 74);
  text("Orientační návrh. Konečnou konstrukci a nosnost potvrdíme v nabídce. Nejde o podklad pro výrobu.", 190, YF + 115, 42, { w: 600, max: 3100 });

  // --- vodoznak přes celou stránku (jen ukázka na webu) ---
  if (vodoznak) {
  g.save();
  g.globalAlpha = 0.06; g.fillStyle = INK; g.font = `600 120px ${F.sans}`; g.textAlign = "center";
  g.translate(PX / 2, PY / 2); g.rotate(-Math.PI / 7);
  for (let y = -2000; y <= 2000; y += 420) for (let x = -2600; x <= 2600; x += 1300) g.fillText("PALETY VÍT", x + ((y / 420) % 2 ? 650 : 0), y);
  g.restore();
  }

}

/* jednoduché PDF s jedním obrázkem JPEG přes celou stránku A4 na šířku */
function jpegDoPdf(jpeg: Uint8Array, w: number, h: number, titulek: string): Blob {
  const enc = new TextEncoder();
  const casti: Uint8Array[] = [];
  let delka = 0;
  const offs: number[] = [];
  const pis = (x: string | Uint8Array) => { const b = typeof x === "string" ? enc.encode(x) : x; casti.push(b); delka += b.length; };
  const obj = (i: number, telo: string | (() => void)) => {
    offs[i] = delka; pis(`${i} 0 obj\n`);
    if (typeof telo === "string") pis(telo); else telo();
    pis("\nendobj\n");
  };
  // titulek v PDF jako UTF-16BE kvůli češtině
  const hex = Array.from(titulek).map((ch) => ch.charCodeAt(0).toString(16).padStart(4, "0")).join("");
  const obsah = "q 841.89 0 0 595.28 0 0 cm /Im0 Do Q";
  pis("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>");
  obj(4, `<< /Length ${obsah.length} >>\nstream\n${obsah}\nendstream`);
  obj(5, () => {
    pis(`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
    pis(jpeg); pis("\nendstream");
  });
  obj(6, `<< /Title <FEFF${hex}> /Author (Palety Vít s.r.o.) /Creator (paletyvit.cz) >>`.replace("Vít", "V\\355t"));
  const xref = delka;
  pis(`xref\n0 7\n0000000000 65535 f \n${offs.slice(1).map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`);
  pis(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(casti as BlobPart[], { type: "application/pdf" });
}
