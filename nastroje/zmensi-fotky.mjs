// Zmenšení fotek (verze 600/800/1200 z originálu .jpg) a malé 3D obrázky 600 px do foto/3d/s/.
// Spouští AI tým po přidání fotek nebo nových 3D obrázků: node nastroje/zmensi-fotky.mjs public/foto
import sharp from "sharp";
import fs from "fs";
import path from "path";
const F = process.argv[2];
let pred = 0, po = 0;
// 1) fotky s řadou -800: přidat -600 a přeuložit -800/-1200 úsporněji (z originálu .jpg)
for (const f of fs.readdirSync(F)) {
  const m = f.match(/^(.+)-800\.webp$/); if (!m) continue;
  const z = m[1], src = path.join(F, z + ".jpg");
  if (!fs.existsSync(src)) continue;
  for (const [w, q] of [[600, 68], [800, 70], [1200, 70]]) {
    const out = path.join(F, `${z}-${w}.webp`);
    const old = fs.existsSync(out) ? fs.statSync(out).size : 0;
    const buf = await sharp(src).rotate().resize({ width: w }).webp({ quality: q, effort: 6 }).toBuffer();
    if (!old || buf.length < old) { fs.writeFileSync(out, buf); pred += old; po += buf.length; } else { pred += old; po += old; }
  }
}
// 2) 3D obrázky: malé verze 600 px do foto/3d/s/
const D = path.join(F, "3d"), S = path.join(D, "s"); fs.mkdirSync(S, { recursive: true });
let p3 = 0, s3 = 0;
for (const f of fs.readdirSync(D)) {
  if (!f.endsWith(".webp")) continue;
  const buf = await sharp(path.join(D, f)).resize({ width: 600 }).webp({ quality: 80, effort: 6 }).toBuffer();
  fs.writeFileSync(path.join(S, f), buf); p3 += fs.statSync(path.join(D, f)).size; s3 += buf.length;
}
console.log(`fotky -600/-800/-1200: ${Math.round(pred/1024)} kB -> ${Math.round(po/1024)} kB`);
console.log(`3D: plné ${Math.round(p3/1024)} kB, malé 600 px ${Math.round(s3/1024)} kB`);
