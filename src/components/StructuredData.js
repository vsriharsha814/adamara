import {
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

// Organization schema for Google. Add "address" (and switch @type to
// LocalBusiness or ProfessionalService) once the real office address is
// on the contact page, and add "sameAs" with the Google Business Profile
// and social links once they exist.
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    description: SITE_DESCRIPTION,
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE,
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
