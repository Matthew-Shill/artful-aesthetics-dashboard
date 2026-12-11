import { siteConfig } from "@/config/site";

export function getBusinessId() {
  return `${siteConfig.url}/#medicalbusiness`;
}

/** Essential plan: one MedicalBusiness (LocalBusiness subtype) and nothing else. */
export function getMedicalBusinessSchema() {
  const { address, geo, openingHoursSpecification, phoneE164, email, name, url, social } = siteConfig;
  const sameAs = Object.values(social || {}).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": getBusinessId(),
    name,
    url: `${url}/`,
    logo: `${url}${siteConfig.logo.full}`,
    image: `${url}${siteConfig.ogImage}`,
    telephone: phoneE164,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHoursSpecification: openingHoursSpecification.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.dayOfWeek,
      opens: entry.opens,
      closes: entry.closes,
    })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
