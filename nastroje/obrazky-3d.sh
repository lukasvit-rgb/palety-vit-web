#!/bin/zsh
# vyrobí obrázky karet katalogu: vse.sh [slug…]
cd /private/tmp/claude-501/s/376025765038/scratchpad
# vykresluje se z vlastní složky web/ (odkazy na public/tex a public/3d), nezávisle na sestavení webu; server na portu 4318
curl -s -o /dev/null http://localhost:4318/_r.html || { (cd web && nohup python3 -m http.server 4318 >/dev/null 2>&1 &); sleep 1; }
D=~/PaletyVit-weby/palety-vit-web/public/foto/3d; mkdir -p kat/r
K='"koty":false,"fit":true,"zoom":0.85'
typeset -A J S
J[eur-paleta]='{"typ":"tridy","rozmer":[1200,800],'$K'}'; S[eur-paleta]="1600 900"
J[paleta-1200x800-jednorazova]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"mix",'$K'}'; S[paleta-1200x800-jednorazova]="1600 900"
J[paleta-1200x1000]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita",'$K'}'
J[paleta-cp3-1140x1140]='{"typ":"paleta","rozmer":[1140,1140],"cp3":true,"jednorazova":true,"ton":"svetla",'$K'}'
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
J[dlazdice-atypy]='{"typ":"paleta","rozmer":[1140,1140],"cp3":true,"jednorazova":true,"ton":"svetla","koty":false,"fit":true,"zoom":0.7}'; S[dlazdice-atypy]="1600 900"
J[jednorazova-karta]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"mix","koty":false,"fit":true,"zoom":0.85}'
# podprodukty (karty produktů): jednorázové 1200 × 800 podle nosnosti, 1200 × 1000 podle provedení
J[paleta-1200x800-latova]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.15,"sirka":0.9,"spaliky":"drevo","ton":"svetla","seed":21,'$K'}'
J[paleta-1200x800-tunovka]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.18,"sirka":1.15,"ton":"mix","seed":4,'$K'}'
J[paleta-1200x800-silna]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"tl":0.22,"sirky":[1.45,1.0,1.45,1.0,1.45],"ton":"pouzita","seed":9,'$K'}'
J[paleta-1200x1000-cp1]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"cp":true,"ton":"svetla","seed":14,'$K'}'
J[paleta-1200x1000-ramova]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"ram":true,"horni":7,"ton":"pouzita","seed":6,'$K'}'
J[paleta-1200x1000-klasicka]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita",'$K'}'
# kroky výkupu a oprav, poškozené palety do kalkulačky výkupu (scéna „stohy“)
Z='"koty":false,"fit":true'
J[krok-dvur]='{"typ":"stohy","rozmer":[1200,800],"seed":31,"zoom":0.85,"stohy":[{"x":-7.5,"z":-3,"n":6,"ton":"mix","rot":0.06},{"x":6,"z":-4.5,"n":4,"ton":"tmava","rot":-0.1,"vynechat":2},{"x":-5.5,"z":7,"n":2,"ton":"pouzita","rot":0.4,"vynechat":[1,3]},{"x":8.5,"z":6,"n":3,"ton":"mix","rot":-0.25,"jednorazova":true,"epal":false}],'$Z'}'
J[krok-nabidka]='{"typ":"stohy","rozmer":[1200,800],"seed":7,"zoom":0.72,"stohy":[{"x":-11.8,"z":-8.5,"ton":"svetla"},{"x":0,"z":0,"ton":"tmava","vynechat":3},{"x":11.8,"z":8.5,"ton":"pouzita","jednorazova":true,"epal":false}],'$Z'}'
J[krok-odvoz]='{"typ":"stohy","rozmer":[1200,800],"seed":12,"zoom":0.85,"stohy":[{"x":-12.7,"z":0,"n":8,"ton":"mix","rovne":true},{"x":0,"z":0,"n":8,"ton":"mix","rovne":true},{"x":12.7,"z":0,"n":8,"ton":"mix","rovne":true}],'$Z'}'
J[krok-protokol]='{"typ":"stohy","rozmer":[1200,800],"seed":18,"zoom":0.85,"stohy":[{"x":-13,"z":0,"n":6,"ton":"svetla","rovne":true},{"x":0,"z":0,"n":5,"ton":"tmava","rovne":true,"jine":[[1,"pouzita"],[3,"pouzita"],[0,"pouzita"]]},{"x":13,"z":0,"n":3,"ton":"tmava","rovne":true,"poskozene":[3,[1,4],2]}],'$Z'}'
J[krok-za-garazi]='{"typ":"stohy","rozmer":[1200,800],"seed":41,"zoom":0.8,"stohy":[{"x":-3.5,"z":-1.5,"n":3,"ton":"mix","rot":0.1,"vynechat":1},{"x":8,"z":4.5,"n":1,"ton":"tmava","rot":-0.5,"vynechat":[0,3]}],'$Z'}'
J[krok-nalozeno]='{"typ":"stohy","rozmer":[1200,800],"seed":23,"zoom":1.0,"stohy":[{"x":0,"z":0,"n":6,"ton":"mix","rot":0.02}],'$Z'}'
J[krok-prebrano]='{"typ":"stohy","rozmer":[1200,800],"seed":27,"zoom":0.85,"stohy":[{"x":-13,"z":0,"n":3,"ton":"svetla","rovne":true},{"x":0,"z":0,"n":2,"ton":"tmava","rovne":true},{"x":13,"z":0,"n":1,"ton":"tmava","vynechat":[1,3]}],'$Z'}'
J[krok-sklad]='{"typ":"stohy","rozmer":[1200,800],"seed":52,"zoom":0.85,"stohy":[{"x":-6.4,"z":-4.6,"n":9,"ton":"svetla","rovne":true},{"x":6.4,"z":-4.6,"n":9,"ton":"tmava","rovne":true},{"x":-6.4,"z":4.6,"n":6,"ton":"svetla","rovne":true},{"x":6.4,"z":4.6,"n":7,"ton":"tmava","rovne":true}],'$Z'}'
J[oprava-poskozene]='{"typ":"stohy","rozmer":[1200,800],"seed":33,"zoom":0.86,"stohy":[{"x":-6.5,"z":-1,"n":3,"ton":"tmava","poskozene":[2,[1,4],3]},{"x":7,"z":2.5,"n":2,"ton":"pouzita","rot":-0.15,"poskozene":[0,[3]]}],'$Z'}'
J[oprava-hotove]='{"typ":"stohy","rozmer":[1200,800],"seed":36,"zoom":1.0,"stohy":[{"x":0,"z":0,"n":5,"ton":"tmava","rovne":true,"jine":[[1,"svetla"],[3,"svetla"],[0,"svetla"],[4,"svetla"],[2,"svetla"]]}],'$Z'}'
J[vykup-eur-poskozena]='{"typ":"paleta","rozmer":[1200,800],"ton":"tmava","vynechat":[3],"seed":8,'$K'}'
J[vykup-jednorazova-poskozena]='{"typ":"paleta","rozmer":[1200,800],"jednorazova":true,"ton":"pouzita","vynechat":[3],"seed":9,'$K'}'
J[vykup-1200x1000-poskozena]='{"typ":"paleta","rozmer":[1200,1000],"jednorazova":true,"horni":7,"ton":"pouzita","vynechat":[2,5],"seed":6,'$K'}'
J[vykup-cp3-poskozena]='{"typ":"paleta","rozmer":[1140,1140],"cp3":true,"jednorazova":true,"ton":"pouzita","vynechat":[3,6],"seed":14,'$K'}'
J[vykup-ctvercova-poskozena]='{"typ":"paleta","rozmer":[1100,1100],"jednorazova":true,"horni":5,"ton":"pouzita","vynechat":[1],"seed":4,'$K'}'
# kovové bedny do výkupu od soukromníků, podle produktových fotek (8. 12. 2026)
J[gitterbox]='{"typ":"gitterbox","rozmer":[1240,835],"rez":0.15,"seed":3,'$K'}'
J[gitterbox-poskozeny]='{"typ":"gitterbox","rozmer":[1240,835],"rez":0.9,"seed":7,'$K'}'
J[mars-bedna-velka]='{"typ":"mars","rozmer":[1200,800],"rez":0.5,"seed":4,'$K'}'
J[mars-bedna-mala]='{"typ":"mars","rozmer":[800,600],"mala":true,"rez":0.85,"seed":9,'$K'}'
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
node "$(dirname "$0")/zmensi-fotky.mjs" "$(dirname "$0")/../public/foto"  # malé 3D obrázky pro karty
