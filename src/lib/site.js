// Single source of truth for public site details used in SEO metadata,
// the sitemap and structured data. Set NEXT_PUBLIC_SITE_URL once the site
// moves to its own domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://adamara.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "AdAmara";
export const COMPANY_NAME = "Amaravati Communications Pvt. Ltd.";
export const COMPANY_SHORT_NAME = "Amaravati Communications";
export const COMPANY_PHONE = "+91 8341005466";
export const COMPANY_EMAIL = "amaravaticommunications@gmail.com";

export const SITE_DESCRIPTION =
  "Amaravati Communications plans and creates ads for individuals and businesses. Submit an ad request with your timeline, budget and files, and track it from start to finish.";
