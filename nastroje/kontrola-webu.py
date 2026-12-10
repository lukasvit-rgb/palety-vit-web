#!/usr/bin/env python3
"""Kontrola sestaveného webu (složka out/) podle PRAVIDLA-WEBU.md, jen standardní knihovna.

Použití:  python3 nastroje/kontrola-webu.py [out]
Spouštět po každém `npm run build`, před nasazením. Konec s kódem 1, když je něco v kategorii CHYBA.

Hlídá:
- obrázky nad rozpočet velikosti (podle toho, kde se používají),
- váhu obrázků, které stránka načte hned (bez loading="lazy"),
- <img> bez alt, bez lazy mimo první obrazovku, bez srcset u velkých fotek,
- titulek, popis, počet H1, kanonickou adresu, robots,
- stránky, které nejsou v mapě webu (sitemap.xml),
- zakázaná slova podle Brand DNA ve viditelném textu.
"""
import html.parser
import os
import re
import sys
from pathlib import Path

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else "out").resolve()

# Rozpočty (KB). Zdůvodnění v PRAVIDLA-WEBU.md, oddíl Fotky.
ROZPOCET_KB = {
    "foto-velka": 280,     # varianta -1600 / plná fotka (stahují jen velké obrazovky)
    "foto-1200": 180,      # -1200 a hlavní fotky galerie
    "foto-stredni": 100,   # -800 (běžný telefon)
    "foto-mala": 70,       # -600 a náhledy
    "jine": 300,           # cokoli jiného v public (3D, og, ikony)
}
HNED_KB_MAX = 600          # obrázky načtené hned při otevření stránky (bez lazy)
TITULEK = (25, 65)
POPIS = (70, 165)
ZAKAZANA = ["zdarma", "většinou", "obvykle", "zpravidla", "nejlevnější", "týž den"]
VYNECHAT_STRANKY = {"404.html", "dekujeme/index.html"}

chyby, varovani = [], []


def kb(p: Path) -> int:
    return round(p.stat().st_size / 1024)


def kategorie(rel: str) -> str:
    if re.search(r"-600\.webp$", rel) or "/3d/s/" in rel:
        return "foto-mala"
    if re.search(r"-800\.webp$", rel):
        return "foto-stredni"
    if re.search(r"-1200\.webp$", rel) or "/galerie/" in rel or "/produkty/g/" in rel:
        return "foto-1200"
    if rel.startswith("foto/") and rel.endswith(".webp"):
        return "foto-velka"
    return "jine"


# Texty, ve kterých se odkazuje na soubory (stránky + skripty), kvůli nepoužitým obrázkům
odkazy = "".join(f.read_text("utf-8", errors="ignore") for f in OUT.rglob("*") if f.is_file() and f.suffix in {".html", ".js", ".css", ".txt", ".xml", ".json"})
nepouzite, nepouzite_kb = [], 0

# 1) Velikost souborů s obrázky
for p in OUT.rglob("*"):
    if p.suffix.lower() not in {".webp", ".jpg", ".jpeg", ".png", ".avif", ".gif"} or not p.is_file():
        continue
    rel = p.relative_to(OUT).as_posix()
    if rel.startswith("og/") or p.suffix.lower() in {".jpg", ".jpeg"} and rel.startswith("foto/"):
        continue  # náhledy pro sdílení a originály .jpg web nenačítá
    if p.name not in odkazy and re.sub(r"-(600|800|1200|1600)(?=\.webp$)", "", p.name) not in odkazy:
        nepouzite.append(rel); nepouzite_kb += kb(p)
        continue
    k = kategorie(rel)
    if kb(p) > ROZPOCET_KB[k]:
        varovani.append(f"obrázek {rel}: {kb(p)} KB (rozpočet {k} {ROZPOCET_KB[k]} KB)")


if nepouzite:
    varovani.append(f"{len(nepouzite)} obrázků se na webu nikde nepoužívá ({nepouzite_kb // 1024} MB), např. {', '.join(nepouzite[:3])}")


class Stranka(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title, self.popis, self.canonical, self.robots = "", None, None, None
        self.h1 = 0
        self.imgs = []
        self.text = []
        self._v_title = False
        self._skryte = 0

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "title":
            self._v_title = True
        elif tag == "meta" and a.get("name") == "description":
            self.popis = a.get("content", "")
        elif tag == "meta" and a.get("name") == "robots":
            self.robots = a.get("content", "")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        elif tag == "h1":
            self.h1 += 1
        elif tag == "img":
            self.imgs.append(a)
        elif tag in {"script", "style", "noscript"}:
            self._skryte += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self._v_title = False
        elif tag in {"script", "style", "noscript"} and self._skryte:
            self._skryte -= 1

    def handle_data(self, d):
        if self._v_title:
            self.title += d
        elif not self._skryte:
            self.text.append(d)


def soubor_z_src(src: str):
    src = src.split("?")[0].split("#")[0]
    if src.startswith("http"):
        src = re.sub(r"^https?://[^/]+", "", src)
    p = OUT / src.lstrip("/")
    return p if p.is_file() else None


sitemap = (OUT / "sitemap.xml").read_text("utf-8") if (OUT / "sitemap.xml").exists() else ""
vysledky = []
for f in sorted(OUT.rglob("*.html")):
    rel = f.relative_to(OUT).as_posix()
    if rel in VYNECHAT_STRANKY or rel.startswith("_next/"):
        continue
    s = Stranka()
    s.feed(f.read_text("utf-8", errors="ignore"))
    cesta = "/" + rel.replace("index.html", "")
    skryta = bool(s.robots and "noindex" in s.robots)

    # SEO hlavička
    t = s.title.strip()
    if not t:
        chyby.append(f"{cesta}: chybí titulek")
    elif not (TITULEK[0] <= len(t) <= TITULEK[1]) and not skryta:
        varovani.append(f"{cesta}: titulek má {len(t)} znaků (cíl {TITULEK[0]}–{TITULEK[1]}): {t}")
    if not skryta:
        if s.popis is None:
            chyby.append(f"{cesta}: chybí popis (meta description)")
        elif not (POPIS[0] <= len(s.popis) <= POPIS[1]):
            varovani.append(f"{cesta}: popis má {len(s.popis)} znaků (cíl {POPIS[0]}–{POPIS[1]})")
        if s.h1 != 1:
            chyby.append(f"{cesta}: {s.h1}× H1 (má být právě jeden)")
        if not s.canonical:
            varovani.append(f"{cesta}: chybí kanonická adresa")
        jinde = s.canonical and not s.canonical.rstrip("/").endswith(cesta.rstrip("/"))  # zastupuje ji jiná stránka
        if sitemap and cesta not in sitemap and not jinde:
            varovani.append(f"{cesta}: není v mapě webu")

    # Obrázky
    hned = 0
    videne = set()
    for a in s.imgs:
        src = a.get("src", "")
        if "alt" not in a:
            chyby.append(f"{cesta}: obrázek bez alt: {src}")
        p = soubor_z_src(src)
        velikost = kb(p) if p else 0
        if a.get("loading") != "lazy":
            # při srcset prohlížeč na mobilu vezme menší variantu; počítáme -800, když existuje
            if a.get("srcset") and p:
                mensi = soubor_z_src(re.sub(r"-1600\.webp$", "-800.webp", src))
                velikost = kb(mensi) if mensi else velikost
            hned += velikost
        if p and velikost > 120 and "/foto/" in src and not a.get("srcset") and "/3d/" not in src and src not in videne:
            varovani.append(f"{cesta}: velká fotka bez menších verzí (srcset): {src} {kb(p)} KB")
        videne.add(src)
    if hned > HNED_KB_MAX:
        varovani.append(f"{cesta}: obrázky načtené hned mají {hned} KB (cíl do {HNED_KB_MAX} KB, zbytek lazy)")

    # Zakázaná slova (Brand DNA)
    text = " ".join(s.text).lower()
    for z in ZAKAZANA:
        if re.search(rf"(?<!\w){re.escape(z)}(?!\w)", text):
            varovani.append(f"{cesta}: zakázané slovo „{z}“")
    vysledky.append(cesta)

print(f"Zkontrolováno {len(vysledky)} stránek ve složce {OUT}")
for x in chyby:
    print("CHYBA     ", x)
for x in varovani:
    print("VAROVÁNÍ  ", x)
print(f"\nCelkem: {len(chyby)} chyb, {len(varovani)} varování")
sys.exit(1 if chyby else 0)
