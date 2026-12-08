#!/bin/zsh
# vyrobí obrázky karet katalogu: vse.sh [slug…]
cd /private/tmp/claude-501/s/376025765038/scratchpad
# sestavení webu maže složku out, pomocnou stránku a aktuální 3D kód tam vždy vrátit
cp _r.html ~/PaletyVit-weby/palety-vit-web/out/_r.html; cp ~/PaletyVit-weby/palety-vit-web/public/3d/predmet3d.js ~/PaletyVit-weby/palety-vit-web/out/3d/
D=~/PaletyVit-weby/palety-vit-web/public/foto/3d; mkdir -p kat/r
K='"koty":false,"fit":true,"zoom":0.85'
typeset -A J S
J[eur-paleta]='{"typ":"tridy","rozmer":[1200,800],'$K'}'; S[eur-paleta]="1600 900"
J[paleta-1200x800-jednorazova]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"mix",'$K'}'; S[paleta-1200x800-jednorazova]="1600 900"
J[paleta-1200x1000]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita",'$K'}'
J[paleta-cp3-1140x1140]='{"typ":"paleta","rozmer":[1140,1140],"ram":true,"jednorazova":true,"horni":9,"ton":"svetla",'$K'}'
J[paleta-1000x1000]='{"typ":"paleta","rozmer":[1000,1000],"jednorazova":true,"horni":5,"ton":"svetla",'$K'}'
J[paleta-1100x1100]='{"typ":"paleta","rozmer":[1100,1100],"jednorazova":true,"horni":5,"ton":"top",'$K'}'
J[pulpaleta-800x600]='{"typ":"paleta","rozmer":[800,600],"pul":true,"ton":"pouzita",'$K'}'
J[paletovy-nastavec-1200x800]='{"typ":"ohradka","rozmer":[1200,800],"ton":"svetla","tonOhradky":"svetla",'$K'}'
J[paletovy-nastavec-800x600]='{"typ":"ohradka","rozmer":[800,600],"pul":true,"ton":"tmava","tonOhradky":"svetla",'$K'}'
J[paletove-viko]='{"typ":"viko","rozmer":[1200,800],"ton":"top",'$K'}'
J[eur-paleta]='{"typ":"tridy","rozmer":[1200,800],"koty":false,"fit":true,"zoom":0.85}'
J[paleta-1200x800-jednorazova]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"mix","koty":false,"fit":true,"zoom":0.7}'
J[eur-paleta-nova]='{"typ":"paleta","rozmer":[1200,800],'$K'}'
J[eur-top]='{"typ":"paleta","rozmer":[1200,800],"ton":"top","seed":3,'$K'}'
J[eur-paleta-trida-a]='{"typ":"paleta","rozmer":[1200,800],"ton":"svetla","seed":5,'$K'}'
J[eur-paleta-trida-b]='{"typ":"paleta","rozmer":[1200,800],"ton":"tmava","jine":[1,"pouzita"],"seed":8,'$K'}'
J[opravena]='{"typ":"oprava","rozmer":[1200,800],"koty":false,"fit":true,"zoom":0.85}'
# dlaždice rozcestníku Prodej palet (16 : 9)
J[dlazdice-1200x1000]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita","koty":false,"fit":true,"zoom":0.7}'; S[dlazdice-1200x1000]="1600 900"
J[dlazdice-atypy]='{"typ":"paleta","rozmer":[1140,1140],"ram":true,"jednorazova":true,"horni":9,"ton":"svetla","koty":false,"fit":true,"zoom":0.7}'; S[dlazdice-atypy]="1600 900"
J[jednorazova-karta]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"mix","koty":false,"fit":true,"zoom":0.85}'
# podprodukty (karty produktů): jednorázové 1200 × 800 podle nosnosti, 1200 × 1000 podle provedení
J[paleta-1200x800-latova]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.15,"sirka":0.9,"spaliky":"drevo","ton":"svetla","seed":21,'$K'}'
J[paleta-1200x800-tunovka]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.18,"sirka":1.15,"ton":"mix","seed":4,'$K'}'
J[paleta-1200x800-silna]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.22,"sirky":[1.45,1.0,1.45,1.0,1.45],"ton":"pouzita","seed":9,'$K'}'
J[paleta-1200x1000-cp1]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"cp":true,"ton":"svetla","seed":14,'$K'}'
J[paleta-1200x1000-ramova]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"ram":true,"horni":7,"ton":"pouzita","seed":6,'$K'}'
J[paleta-1200x1000-klasicka]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita",'$K'}'
for s in ${@:-${(k)J}}; do
  # vykreslit dvakrát a porovnat: hotový obrázek vyjde pokaždé stejně, nedokreslený ne
  for pokus in 1 2 3 4; do
    ./render3d.sh kat/r/$s.png ${=S[$s]:-1200 900} "$J[$s]"; ./render3d.sh kat/r/$s.b.png ${=S[$s]:-1200 900} "$J[$s]"
    # prázdný obrázek (jen pozadí) má pár desítek kB, hotový stovky
    [[ $(stat -f%z kat/r/$s.png) -gt 120000 ]] && cmp -s kat/r/$s.png kat/r/$s.b.png && break; echo "  $s: znovu ($pokus)"
  done
  rm -f kat/r/$s.b.png
  [[ $(stat -f%z kat/r/$s.png) -gt 120000 ]] || { echo "CHYBA: $s se nevykreslil"; continue; }
  sips -s format jpeg -s formatOptions 82 kat/r/$s.png --out $D/$s.jpg >/dev/null && sips -Z 600 kat/r/$s.png --out kat/r/m_$s.png >/dev/null && echo $s
done
