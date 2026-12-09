# Spuštění webu na paletyvit.cz: co přepnout

Na zkušebním webu (GitHub) je web záměrně skrytý před vyhledávači. Při spuštění na doméně:

1. **Adresa webu:** sestavit s `NEXT_PUBLIC_WEB=https://paletyvit.cz` (nebo s www, podle domény) a bez `NEXT_PUBLIC_BASE`.
   Z ní se skládají odkazy v náhledech při sdílení, v údajích o firmě (JSON-LD), v kanonických adresách a v mapě webu.
2. **Povolit vyhledávače:**
   - `src/app/layout.tsx`: smazat `robots: { index: false, follow: false }`.
   - `public/robots.txt`: nahradit obsahem
     ```
     User-agent: *
     Allow: /

     Sitemap: https://paletyvit.cz/sitemap.xml
     ```
3. **Search Console a Seznam Webmaster:** přidat doménu a odeslat `https://paletyvit.cz/sitemap.xml`.
4. **Kontrola náhledů:** odkaz na úvod a na jednu kartu produktu vložit do Facebook Sharing Debuggeru a do WhatsAppu.
5. **Kontrola údajů o firmě:** úvod v Google Rich Results Test (LocalBusiness bez chyb).

Doplněno 9. 12. 2026.
