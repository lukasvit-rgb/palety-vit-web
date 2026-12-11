// Rejstřík pro vyhledávání na webu: po `next build` projde hotové stránky v out/ a uloží out/hledani.json.
// Spouští se samo v `npm run build`. Stránky se zákazem indexace (Děkujeme, 404, koncepty) vynechá.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const OUT = process.argv[2] ? resolve(process.argv[2]) + "/" : new URL("../out/", import.meta.url).pathname;
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", apos: "'" };
const text = (h) =>
  h
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => (e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m))
    .replace(/\s+/g, " ")
    .replace(/ ([.,:;!?)])/g, "$1")
    .trim();

const stranky = [];
function projdi(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { if (f !== "_next") projdi(p); continue; }
    if (f !== "index.html") continue;
    const h = readFileSync(p, "utf8");
    if (/<meta name="robots" content="[^"]*noindex/.test(h)) continue;
    const main = (h.match(/<main\b[^>]*>([\s\S]*)<\/main>/) || [])[1];
    if (!main) continue;
    const u = "/" + relative(OUT, dir).split("\\").join("/") + (dir === OUT.replace(/\/$/, "") ? "" : "/");
    const t = text((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "").replace(/ \| Palety Vít$/, "");
    const d = text((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
    const nadpisy = [...main.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/g)].map((m) => text(m[1])).filter(Boolean);
    stranky.push({ u: u.replace(/\/+/g, "/"), t, d, h: [...new Set(nadpisy)], x: text(main.replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")).slice(0, 4000) });
  }
}
projdi(OUT.replace(/\/$/, ""));
stranky.sort((a, b) => a.u.length - b.u.length);
writeFileSync(join(OUT, "hledani.json"), JSON.stringify(stranky));
console.log(`Vyhledávání: ${stranky.length} stránek, ${Math.round(statSync(join(OUT, "hledani.json")).size / 1024)} KB`);
