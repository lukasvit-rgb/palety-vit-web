import { WEB } from "@/lib/sdileni";
import { JsonLd, CR } from "@/lib/jsonld";

/* Strojově čitelné údaje o firmě (schema.org, JSON-LD) pro Google, Seznam, mapy a AI asistenty.
   Jen ověřené údaje z webu a rejstříku (ARES 8. 12. 2026). Adresa v podobě, kterou schválil Lukáš 9. 12. 2026.
   Ceny ani výkupní podmínky sem nepatří. */
const FIRMA = {
  "@type": "LocalBusiness",
  "@id": `${WEB}/#firma`,
  name: "Palety Vít",
  legalName: "Palety Vít s.r.o.",
  description:
    "Prodej a výkup použitých dřevěných palet pro firmy. EUR palety ve třídách A a B, jednorázové, 1200 × 1000, atypické palety a paletové ohrádky. Opravy s licencí EPAL a UIC.",
  url: `${WEB}/`,
  logo: `${WEB}/brand/palety_logo_black.svg`,
  image: [`${WEB}/og/uvod.jpg`, `${WEB}/og/kontakt.jpg`, `${WEB}/og/kdo-jsme.jpg`],
  telephone: "+420730154501",
  email: "info@paletyvit.cz",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lomnička 187",
    postalCode: "666 01",
    addressLocality: "Tišnov",
    addressRegion: "Jihomoravský kraj",
    addressCountry: "CZ",
  },
  hasMap: "https://www.google.com/maps/search/?api=1&query=Palety%20V%C3%ADt%2C%20Lomni%C4%8Dka%20187%2C%20666%2001",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "15:30",
    },
  ],
  areaServed: CR,
  foundingDate: "2019",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
  vatID: "CZ17811422",
  identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "17811422" },
  founder: [
    { "@type": "Person", name: "Lukáš Vít", jobTitle: "jednatel", sameAs: ["https://www.linkedin.com/in/lukasvit/"] },
    { "@type": "Person", name: "Ondřej Vít", jobTitle: "obchodní manažer" },
  ],
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", name: "Nabídky pro firmy", telephone: "+420730154501", email: "lukas.vit@paletyvit.cz", areaServed: "CZ", availableLanguage: "cs" },
    { "@type": "ContactPoint", contactType: "výkup palet od soukromníků", telephone: "+420777501656", email: "ondrej.vit@paletyvit.cz", areaServed: "CZ", availableLanguage: "cs" },
  ],
  knowsAbout: [
    "Použité EUR palety",
    "Výkup palet",
    "Třídění palet do tříd A a B",
    "Oprava palet s licencí EPAL a UIC",
    "Jednorázové palety",
    "Palety 1200 × 1000",
    "Atypické palety",
    "Paletové ohrádky",
    "Palety ošetřené podle ISPM 15",
  ],
  hasCertification: [
    { "@type": "Certification", name: "Licence EPAL k opravám EUR palet", certificationIdentification: "CZ-326", issuedBy: { "@type": "Organization", name: "EPAL" } },
    { "@type": "Certification", name: "Licence EUR/UIC k opravám palet podle UIC 435-4", certificationIdentification: "008/2024" },
    { "@type": "Certification", name: "ISPM 15: ošetření a značení dřevěných obalů", certificationIdentification: "CZ-0753 HT" },
  ],
  sameAs: ["https://www.instagram.com/palety_vit/", "https://www.facebook.com/PaletyVit", "https://www.tiktok.com/@palety_vit"],
};

/* Web: název webu ve výsledcích vyhledávání. */
const WEBSITE = {
  "@type": "WebSite",
  "@id": `${WEB}/#web`,
  url: `${WEB}/`,
  name: "Palety Vít",
  alternateName: "Palety Vít s.r.o.",
  inLanguage: "cs",
  publisher: { "@id": `${WEB}/#firma` },
};

export function UdajeFirmy() {
  return <JsonLd data={[FIRMA, WEBSITE]} />;
}
