import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { DOCTOR, FAQ, SERVICES } from "./data/site";

/* Só no build: scripts/prerender.mjs injeta este HTML e o JSON-LD em dist/index.html. */

export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

const SITE = import.meta.env.VITE_SITE_URL || "/";

export function structuredData() {
  const physician = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE}#medica`,
    name: DOCTOR.name,
    alternateName: DOCTOR.fullName,
    description:
      "Ginecologista e obstetra em Macapá/AP, formada pela UNIFAP. Consulta de transição menopausal, reposição hormonal (THM), check-up de longevidade, acompanhamento ginecológico, laparoscopia, inserção de DIU e de Implanon. Atendimento presencial no Spazio Vita.",
    url: SITE,
    image: `${SITE}images/ensaio/blazer-branco-sorriso-1200.webp`,
    logo: `${SITE}images/selo-bianca.webp`,
    telephone: "+55-96-98114-4205",
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    identifier: [
      { "@type": "PropertyValue", propertyID: "CRM-AP", value: "1752" },
      { "@type": "PropertyValue", propertyID: "RQE", value: "1124" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${DOCTOR.address.street}, ${DOCTOR.address.district}`,
      addressLocality: "Macapá",
      addressRegion: "AP",
      postalCode: DOCTOR.address.cep,
      addressCountry: "BR",
    },
    hasMap: DOCTOR.mapsUrl,
    /* Horário do rascunho do Canva (a confirmar, ver README) */
    openingHoursSpecification: DOCTOR.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", ...h })),
    areaServed: { "@type": "City", name: "Macapá" },
    availableService: [...SERVICES.map((s) => s.name), "Cirurgia ginecológica"].map((name) => ({ "@type": "MedicalProcedure", name })),
    contactPoint: [{ "@type": "ContactPoint", telephone: "+55-96-98114-4205", contactType: "reservations", availableLanguage: "Portuguese" }],
    sameAs: [DOCTOR.instagramUrl],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: DOCTOR.name, url: SITE, inLanguage: "pt-BR", publisher: { "@id": `${SITE}#medica` } };

  return [physician, faq, website];
}
