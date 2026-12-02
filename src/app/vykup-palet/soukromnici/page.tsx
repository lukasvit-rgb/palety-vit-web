import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { LegacyScripts } from "@/components/legacy-scripts";
import { B } from "@/lib/base";

export const metadata: Metadata = {
  title: "Výkup palet pro soukromníky",
  description: "Máte pár palet? Přivezte je do Lomničky u Tišnova, před vámi je přebereme a zaplatíme hotově. Pondělí až pátek 7:00–15:00.",
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/vykup-soukromnici.html"), "utf8")
  .replace(/(["'(])\/(vykup\/|vykup-palet\/|dekujeme\/)/g, `$1${B}/$2`)
  .replace(/href="\/"/g, `href="${B}/"`);
const SCRIPTS = [{ src: B + "/vykup/js/qrcode.js" }, { src: B + "/vykup/js/calc.js" }, { src: B + "/vykup/js/site.js" }, { src: B + "/vykup/js/home3d.js", module: true, when: "#pribeh" }];

export default function Soukromnici() {
  return (
    <>
      <link rel="stylesheet" href={B + "/vykup/vykup.css?v=12"} />
      <div className="vk" dangerouslySetInnerHTML={{ __html: html }} />
      <LegacyScripts scripts={SCRIPTS} />
    </>
  );
}
