"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";

/* Mapa Google v kontaktu (přání Lukáše 8. 12. 2026). Načte se až po kliknutí: vložená mapa Googlu ukládá cookies,
   a dokud web nemá lištu se souhlasem, nesmí se načíst sama. Do té doby čtverečkovaný papír ve stylu výkresů. */

const SRC = "https://maps.google.com/maps?q=Palety%20V%C3%ADt%2C%20Lomni%C4%8Dka%20187%2C%20666%2001&z=14&output=embed";

export function MapaGoogle() {
  const [nacist, setNacist] = useState(false);
  return (
    <div className="relative h-[360px] overflow-hidden rounded-[8px] border border-black/10 md:h-[440px]">
      {nacist ? (
        <iframe src={SRC} title="Mapa: Palety Vít, Lomnička 187" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#f6f3ee] bg-[linear-gradient(rgba(22,19,20,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(22,19,20,.07)_1px,transparent_1px)] bg-[length:16px_16px] px-6 text-center">
          <MapPin size={32} strokeWidth={1.5} aria-hidden="true" />
          <p className="text-[20px] font-semibold">Lomnička 187, 666 01 Tišnov</p>
          <button type="button" onClick={() => setNacist(true)} className="rounded-[3px] bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-ink-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            Zobrazit mapu Google
          </button>
          <p className="max-w-sm text-[14px] leading-relaxed text-grey">Mapu načteme od Googlu až po kliknutí. Google při tom může ukládat cookies.</p>
        </div>
      )}
    </div>
  );
}
