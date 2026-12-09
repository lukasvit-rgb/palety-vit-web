// Převede fotky z public/foto (.jpg) na WebP: stejný rozměr + menší šířky pro velké fotky.
// Spouští AI tým po přidání nebo výměně fotky: node nastroje/webp.mjs
// Originály .jpg zůstávají (náhledy při sdílení a zálohy), web používá .webp.
import sharp from "sharp";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const KOREN = new URL("../public/foto/", import.meta.url).pathname;
const SIRKY = [600, 800, 1200, 1600]; // menší verze pro telefony, jen u fotek širších než 1400 px
const KVALITA = 78;
let n = 0, pred = 0, po = 0;

function projdi(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { projdi(p); continue; }
    if (!/\.jpe?g$/i.test(f)) continue;
    const zaklad = p.replace(/\.jpe?g$/i, "");
    const cil = zaklad + ".webp";
    if (existsSync(cil) && statSync(cil).mtimeMs > statSync(p).mtimeMs) continue;
    prevod(p, zaklad);
  }
}

const prace = [];
function prevod(p, zaklad) {
  prace.push((async () => {
    const meta = await sharp(p).metadata();
    await sharp(p).webp({ quality: KVALITA }).toFile(zaklad + ".webp");
    pred += statSync(p).size; po += statSync(zaklad + ".webp").size; n++;
    if ((meta.width ?? 0) > 1400) {
      for (const w of SIRKY) await sharp(p).resize({ width: w }).webp({ quality: KVALITA }).toFile(`${zaklad}-${w}.webp`);
    }
  })());
}

projdi(KOREN);
await Promise.all(prace);
console.log(`Převedeno ${n} fotek: ${(pred / 1e6).toFixed(1)} MB JPEG → ${(po / 1e6).toFixed(1)} MB WebP`);
