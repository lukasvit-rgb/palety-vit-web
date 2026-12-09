/* Videa z provozu na úvodní stránce a odkazy na sítě.
   Nové video: soubor do public/video/provoz/<slug>.mp4 (na výšku, bez zvuku), úvodní snímek do public/foto/provoz/<slug>.webp
   a jeden řádek sem nahoru. Ukazují se první čtyři.
   Pravidlo: obličej smí být vidět jen Lukášův a Ondřejův, zaměstnanci jen bez obličeje. */

export type Video = { slug: string; t: string; kde: string; delka: string; alt: string };

export const VIDEA: Video[] = [
  { slug: "areal", t: "Areál v Lomničce", kde: "Sklad", delka: "0:18", alt: "Pohled na stohy palet v areálu v Lomničce" },
  { slug: "nakladka", t: "Nakládka kamionu", kde: "Doprava", delka: "0:09", alt: "Vozík skládá palety do stohu a veze je na kamion" },
  { slug: "rezani-prken", t: "Řezání prken", kde: "Dílna", delka: "0:08", alt: "Rozebrané palety, špalky a řezání prken na pile" },
  { slug: "kontrola-epal", t: "Kontrola značek EPAL", kde: "Třídění", delka: "0:11", alt: "Kontrola vypálených značek EPAL na špalcích palet" },
];

/* LinkedIn je Lukášův osobní profil (tvář firmy podle Brand DNA), poslal ho 8. 12. 2026. */
export const SITE: { t: string; href: string }[] = [
  { t: "Instagram", href: "https://www.instagram.com/palety_vit/" },
  { t: "Facebook", href: "https://www.facebook.com/PaletyVit" },
  { t: "TikTok", href: "https://www.tiktok.com/@palety_vit" },
  { t: "LinkedIn", href: "https://www.linkedin.com/in/lukasvit/" },
];
