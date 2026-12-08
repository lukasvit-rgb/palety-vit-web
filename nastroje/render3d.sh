#!/bin/zsh
# render3d.sh <výstup.png> <šířka> <výška> <json>
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; S=/private/tmp/claude-501/s/376025765038/scratchpad/kat
H=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$4")
"$C" --headless=new --user-data-dir=$S/prof --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=$2,$3 --virtual-time-budget=15000 --screenshot=$1 "http://localhost:4317/_r.html?$RANDOM#$H" >/dev/null 2>&1
