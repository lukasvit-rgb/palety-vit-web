# Pravidla webu paletyvit.cz

Platí pro každou úpravu webu, ať ji dělá kterékoli vlákno. Cíl: stránky se na mobilu načtou do 2,5 s, nic neposkakuje a vyhledávače i AI asistenti web dobře čtou.
Automaticky je hlídá `python3 nastroje/kontrola-webu.py out` (po sestavení, před nasazením). Chyby musí být 0; nové varování buď opravit, nebo říct Lukášovi, proč zůstává.

Vychází z SEO kontroly 9. 12. 2026 (úvod 5,7 s → 2,7 s, prodej 12,5 s → 4,0 s, výkup 7,9 s → 3,9 s, CLS 0) a z nasazení 10. 12. 2026.

## Fotky

**Odkud:** jen skutečné fotky z firmy (složka Marketing, profi focení). Žádné AI, stockové ani vymyšlené lidi. Tváře jen Lukáš a Ondřej. Ne LV-25 a LV-32. Ne modré a červené palety.

**Příprava:**
1. Originál `.jpg` do `public/foto/` (název malými písmeny bez diakritiky, např. `lv-71.jpg`).
2. `node nastroje/webp.mjs`: vyrobí `.webp` (kvalita 78) a u fotek širších než 1400 px i `-600/-800/-1200/-1600.webp`.
3. Galerie: WebP z originálu, nejdelší strana 1200 px, kvalita 72 (u detailních fotek až 60), k tomu `-800` (kvalita 66) a `-600` (kvalita 70) pro telefony a náhledy (`public/foto/galerie/<druh>-N.webp`). Výřezy na bílém do `public/foto/produkty/g/`. Komponenta galerie si menší verze bere sama, bez nich se fotka nezobrazí.

**Rozpočet velikosti (hlídá kontrola):**

| Co | Strop |
|---|---|
| velká fotka / varianta `-1600` (jen velké obrazovky) | 280 KB |
| `-1200` a hlavní fotka galerie | 180 KB |
| `-800` (běžný telefon) | 100 KB |
| `-600` a náhledy | 70 KB |
| obrázky, které stránka načte hned (bez lazy) | 600 KB celkem |

Když fotka strop přesahuje: znovu z originálu s nižší kvalitou (72, 68, 64, 60), nebo menší rozměr. Kvalita pod 60 už je vidět. Nejdůležitější je, co stáhne telefon (`-600`/`-800`); velké verze stahují jen počítače.

**V kódu:**
- Velké fotky (úvod stránky, sekce přes celou šířku) přes `velka()` z `src/lib/base.ts`: dá `srcset`, telefon si vezme malou verzi.
- Každý `<img>` má `alt` česky, popisně („Hromady použitých palet na dvoře v Lomničce“), dekorativní `alt=""`.
- Všechno pod první obrazovkou `loading="lazy" decoding="async"`. Hlavní fotka nahoře naopak bez lazy (přednostní načtení).
- Vždy pevný poměr stran (`aspect-*` nebo `width/height`), jinak stránka poskakuje (CLS).
- Video na úvodu se nenačítá hned celé; úvodní snímek = stejná fotka jako náhled.
- Nepoužívané obrázky z `public/` mazat jen se souhlasem Lukáše (originály zůstávají v Marketingu).

## Texty a vyhledávače

- Každá stránka: titulek 25–65 znaků, popis 70–165 znaků, právě jeden H1, kanonická adresa, stránka v mapě webu (`src/app/sitemap.ts`).
- Nová stránka: metadata přes `stranka()`, drobečky, u nabídky práce / produktu / služby strukturovaná data (JobPosting, Product, Service).
- Zrušená nebo přesunutá adresa: řádek 301 v `public/_redirects`, nikdy 404.
- Vykání. Bez slov „zdarma“, „většinou / obvykle / zpravidla“, „nejlevnější“, „týž den“ (hlídá kontrola).
- Interní věci na web nepatří: výkupní ceny, dodavatelé, pravidlo 40 km, třída Top.
- Rok založení na webu: 2019 (rozhodl Lukáš 10. 12. 2026).

## Sestavení a nasazení

- Nasazení na Netlify stojí kredity: **sbírat změny a nasadit jednou**, jen na Lukášův pokyn.
- V repu pracuje víc vláken (web, SEO, Analytics). Commitovat jen svoje soubory po cestách. Stavět ze samostatné kopie (`git worktree add … <commit>`, `node_modules` odkazem, `.next/cache` zkopírovat), ne ve sdílené složce. Vždy z aktuálního `main`, aby se nesmazala práce jiného vlákna; cizí neschválený commit vrátit jen v kopii.
- Ostré sestavení: `env -u NEXT_PUBLIC_NAHLED -u NEXT_PUBLIC_BASE -u NEXT_PUBLIC_MERENI_TEST NEXT_PUBLIC_WEB=https://www.paletyvit.cz NEXT_PUBLIC_INDEXOVAT=ano npm run build`.
- Po sestavení `python3 nastroje/kontrola-webu.py out`.
- Funkce formuláře se nahrávají ze složky `_weby/palety-vit-web/funkce/netlify/functions` (má závislosti). Ze zálohy `projekt/` ne: formulář pak vrací 502. Když se mění `lead.mjs`, zkopírovat ho tam.
- Po nasazení ověřit: změněné stránky 200, `GET /api/lead` = 405 (ne 502), přesměrování 301.
- Pak `git push origin main` a záloha na Disk bez mazání (`rsync -a --exclude node_modules --exclude .next --exclude out`).
