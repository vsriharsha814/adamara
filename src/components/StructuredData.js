import {
  AREAS_SERVED,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

// Local business schema for Google. Street address and postal code are
// added automatically once filled in src/lib/site.js. Add "sameAs" with the
// Google Business Profile and social links once they exist.
export default function StructuredData() {
  const address = {
    "@type": "PostalAddress",
    addressLocality: `${COMPANY_ADDRESS.locality}, ${COMPANY_ADDRESS.city}`,
    addressRegion: COMPANY_ADDRESS.region,
    addressCountry: COMPANY_ADDRESS.countryCode,
  };
  if (COMPANY_ADDRESS.streetAddress) address.streetAddress = COMPANY_ADDRESS.streetAddress;
  if (COMPANY_ADDRESS.postalCode) address.postalCode = COMPANY_ADDRESS.postalCode;

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    alternateName: [SITE_NAME, "Sudharma Advertising"],
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/icon.png`,
    description: SITE_DESCRIPTION,
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE,
    address,
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Place", name })),
    knowsAbout: SERVICES.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body },
      })),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: COMPANY_PHONE,
        email: COMPANY_EMAIL,
        areaServed: "IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
