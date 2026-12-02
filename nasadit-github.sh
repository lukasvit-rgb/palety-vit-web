#!/bin/zsh
# Sestaví web pro GitHub Pages a nahraje ho do větve gh-pages.
# Spouští AI tým: zsh nasadit-github.sh
set -e
export PATH="$HOME/.local/node/bin:$PATH"
cd "$(dirname "$0")"
NEXT_PUBLIC_BASE=/palety-vit-web npm run build > _postup/build-gh.log 2>&1
G=../gh-site/palety-vit-web
rm -rf "$G" && mkdir -p ../gh-site && cp -R out "$G"
/Library/Developer/CommandLineTools/usr/bin/python3 scripts-base.py "$G" /palety-vit-web
touch "$G/.nojekyll"
cd "$G" && git init -q -b gh-pages && git add -A && git commit -q -m "Nasazení webu" && \
  git remote add origin https://github.com/lukasvit-rgb/palety-vit-web.git && git push -q -f origin gh-pages
echo "Hotovo: https://lukasvit-rgb.github.io/palety-vit-web/"
