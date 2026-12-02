"use client";
import { useEffect } from "react";

/* Když člověk přijde z katalogu (?paleta=…), předvyplní druh palety ve formuláři. */
export function PrefillPaleta() {
  useEffect(() => {
    const v = new URLSearchParams(location.search).get("paleta");
    const el = document.querySelector<HTMLInputElement>('input[name="palety"]');
    if (v && el && !el.value) el.value = v + ", počet ks: ";
  }, []);
  return null;
}
