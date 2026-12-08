import { B } from "@/lib/base";

/* Postup krok za krokem: číslo, kdy, nadpis, jedna až dvě věty a obrázek 3D předmětů ve stylu karet produktů.
   Nahrazuje animace řízené rolováním (rozhodnutí Lukáše 8. 12. 2026). Obrázky vyrábí nastroje/obrazky-3d.sh. */
export type Krok = { kdy: string; t: string; d: string; img: string; alt: string };

export function Kroky({ kroky }: { kroky: Krok[] }) {
  const sloupce = kroky.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <ol className={`grid gap-6 ${sloupce}`}>
      {kroky.map((k, i) => (
        <li key={k.t} className="beat flex flex-col overflow-hidden rounded-[8px] border border-black/10 bg-white">
          <div className="aspect-[4/3] overflow-hidden bg-sand">
            <img src={`${B}/foto/3d/${k.img}.jpg`} alt={k.alt} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="font-mono text-[13px] text-grey">
              <span className="text-ink">{String(i + 1).padStart(2, "0")}</span> · {k.kdy}
            </p>
            <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.01em]">{k.t}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-grey">{k.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* Otázky a odpovědi ve stejné podobě jako na ostatních stránkách. */
export function Otazky({ faq }: { faq: [string, string][] }) {
  return (
    <div className="mt-8 border-t border-ink">
      {faq.map(([q, a]) => (
        <details key={q} className="border-b border-black/10 py-5">
          <summary className="cursor-pointer list-none text-[20px] font-semibold">{q}</summary>
          <p className="mt-3 max-w-3xl text-[18px] leading-relaxed text-grey">{a}</p>
        </details>
      ))}
    </div>
  );
}
