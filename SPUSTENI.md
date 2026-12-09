# Spuštění webu na paletyvit.cz: postup

Zkušební web na GitHubu je skrytý před vyhledávači a zůstane skrytý navždy (staví se bez přepínače).
Ostrý web běží na **Netlify** (formulář je funkce Netlify, přesměrování jsou ve formátu Netlify).

## Rozhodnout před spuštěním
- [ ] Hlavní adresa: `https://www.paletyvit.cz` (doporučeno, tak je dnes web ve vyhledávačích), nebo bez www.
- [ ] Otevírací doba (web, údaje pro vyhledávače, Google profil, Firmy.cz musí mít stejnou).

## Týden před spuštěním
1. Stáhnout dnešní stav starého webu: Search Console a Seznam Webmaster (pozice, kliky, odkazy). Bez toho nepůjde po spuštění porovnat, jestli se něco ztratilo.
2. Poslat ke schválení opravený profil Firmy.cz (schvalují 3 a více pracovních dnů).
3. Do nového webu zapojit měření (Google Analytics a konverze Google Ads) i s cookie lištou. Starý web je má, po přepnutí by jinak reklama přišla o data.

## Nastavení Netlify
1. Web napojit na repozitář, sestavení podle `netlify.toml` (příkaz `npm run build`, složka `out`, funkce `netlify/functions`).
2. Proměnné prostředí **jen pro produkční nasazení** (Production context):
   - `NEXT_PUBLIC_WEB=https://www.paletyvit.cz` (bez lomítka na konci; podle rozhodnutí o www),
   - `NEXT_PUBLIC_INDEXOVAT=ano`.
   Bez správné `NEXT_PUBLIC_WEB` se ostrá verze odmítne sestavit (pojistka v `src/lib/indexace.ts`).
   Náhledy (Deploy Previews, větve) proměnné nemají, takže zůstanou skryté.
3. Funkce formuláře: proměnné podle `.env.priklad`.
4. Doména: primární podle rozhodnutí o www, druhá varianta přesměruje na primární. HTTPS zapnout.
5. Zkontrolovat, že Netlify ani jiná služba neblokuje AI roboty (volby typu „Block AI bots“ vypnout).

## Co se při ostrém sestavení zapne samo
- Stránky dostanou `index, follow` (prázdný Blog a Aktuality, Děkujeme a 404 zůstanou skryté).
- `robots.txt` povolí vyhledávače i AI asistenty a uvede mapu webu (`src/app/robots.ts`).
- Mapa webu, kanonické adresy, náhledy při sdílení a údaje pro vyhledávače se složí z `NEXT_PUBLIC_WEB`.
- Přesměrování 41 starých adres z `public/_redirects`.

## Den spuštění
1. Přepnout DNS domény na Netlify.
2. Ověřit:
   - `https://www.paletyvit.cz/robots.txt`: `Allow: /` a řádek `Sitemap:` s ostrou adresou.
   - Zdroj úvodu: `<meta name="robots" content="index, follow">` a `"@id":"https://www.paletyvit.cz/#firma"`.
   - Každou starou adresu z `public/_redirects`: jeden skok 301 a pak 200. Totéž bez lomítka na konci a pro variantu bez www (nejvýš dva skoky). Nejdřív `/atypickepalety/`, `/vykupdrevenychpalet/`, `/kontakt/`.
   - `/neexistuje/` vrací 404.
3. Google Search Console: ověřit doménu, odeslat `https://www.paletyvit.cz/sitemap.xml`.
4. Seznam Webmaster: ověřit web. Mapu webu Seznam bere z `robots.txt`, odesílat ji nemusíte.
5. Bing Webmaster Tools: import ze Search Console. Zapnout IndexNow (Bing a Seznam).
6. Úvod a jednu kartu produktu projít v Rich Results Test (bez chyb u LocalBusiness a BreadcrumbList; u Product jen upozornění na chybějící cenu).
7. Náhledy: odkaz na úvod a na kartu produktu vložit do Facebook Sharing Debuggeru a do WhatsAppu.

## První týdny
- Denně Search Console: chyby procházení a 404.
- Hlídat pozice na Seznamu: „atypické palety“, „palety Tišnov“, „výkup palet Tišnov“ (starý web je na nich 1.).
- Staré články (`/l/...`) jsou zatím přesměrované na nejbližší stránku. Až je převedeme do blogu, přesměrovat 1:1.

## Fotky
Po přidání nebo výměně fotky v `public/foto` spustit `node nastroje/webp.mjs` (vyrobí WebP a menší verze pro telefony). Web používá `.webp`, `.jpg` zůstávají jako originály.

Aktualizováno 9. 12. 2026 (SEO kontrola ze 6 pohledů).
