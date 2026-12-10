import type { MetadataRoute } from "next";
import { WEB } from "@/lib/sdileni";
import { PRODUKTY } from "@/content/katalog";
import { verejne } from "@/content/blog";
import { AKTUALITY } from "@/content/aktuality";

/* Mapa webu pro Google a Seznam (sitemap.xml). Jen stránky, které mají být ve vyhledávání:
   bez děkovací stránky, bez pomocného katalogu a bez ukázkových (koncept) článků a aktualit.
   Aktuality a blog přibudou samy, až v nich bude první zveřejněný text.
   Datum změny se neuvádí: datum sestavení by bylo nepravdivé a vyhledávače by mu přestaly věřit. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const s = (cesta: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${WEB}${cesta}`, priority });
  const clanky = verejne();
  const aktuality = AKTUALITY.filter((a) => !a.koncept);
  return [
    s("/", 1),
    s("/prodej-palet/", 0.9),
    s("/vykup-palet/", 0.9),
    s("/vykup-palet/soukromnici/", 0.8),
    s("/paletove-ohradky/", 0.8),
    s("/zakazkova-vyroba/", 0.6),
    s("/atypicke-palety/", 0.7),
    s("/opravene-palety/", 0.6),
    s("/kdo-jsme/", 0.5),
    s("/prace/", 0.5),
    s("/kontakt/", 0.6),
    ...PRODUKTY.filter((p) => !p.hlavni).map((p) => s(`/katalog/${p.slug}/`, 0.7)),
    ...(aktuality.length ? [s("/aktuality/", 0.4)] : []),
    ...(clanky.length ? [s("/blog/", 0.4), ...clanky.map((c) => s(`/blog/${c.slug}/`, 0.5))] : []),
    s("/prohlaseni-o-shode/", 0.3),
    s("/obchodni-podminky/", 0.1),
    s("/ochrana-osobnich-udaju/", 0.1),
  ];
}
