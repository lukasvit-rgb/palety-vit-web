// Pohyb pro web Palety Vít (tier 1, Klasika). Vlastní směr bez generátoru (concept_seed: none).
// Klidný nástup zdola v masce, žádné houpání. Viz webDNA.md.
export const brandEase = "power3.out";
export const DUR = { fast: 0.35, base: 0.8, slow: 1.4 } as const;
export const SIGNATURE = {
  unit: "words",
  verb: "clipUp",
  origin: "start",
  tempo: 1,
  ease: "power3.out",
  overshoot: 0,
  distort: "none",
  accentDelay: 0.2,
  maxChars: 60,
} as const;
