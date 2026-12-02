"""Po buildu pro GitHub Pages doplní podsložku do převzatých statických skriptů a stylů
(3D paleta, výkupní příběhy). Stránky samotné řeší cesty už ve zdrojích (src/lib/base.ts)."""
import sys, re, pathlib
out, base = pathlib.Path(sys.argv[1]), sys.argv[2].rstrip("/")
pat = re.compile(r"""(["'(])/(vykup/|tex/|3d/|foto/|brand/)""")
n = 0
for d in ("3d", "vykup"):
    for f in (out / d).rglob("*"):
        if f.suffix in (".js", ".css") and f.is_file():
            t = f.read_text(encoding="utf-8", errors="ignore")
            t2 = pat.sub(lambda m: m.group(1) + base + "/" + m.group(2), t)
            if t2 != t:
                f.write_text(t2, encoding="utf-8"); n += 1
print("upraveno souborů:", n)
