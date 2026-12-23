// Single source of truth for public site details used across pages, SEO
// metadata, the sitemap and structured data. Set NEXT_PUBLIC_SITE_URL once
// the site moves to its own domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://adamara.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "AdAmara";
export const COMPANY_NAME = "Amaravati Communications Pvt. Ltd.";
export const COMPANY_SHORT_NAME = "Amaravati Communications";
export const COMPANY_PHONE = "+91 8341005466";
export const COMPANY_EMAIL = "amaravaticommunications@gmail.com";

// TODO: add the full street address once confirmed. Only the locality is
// known for now, so nothing more specific is shown or sent to Google.
export const COMPANY_ADDRESS = {
  streetAddress: "",
  locality: "Ameerpet",
  city: "Hyderabad",
  region: "Telangana",
  postalCode: "",
  country: "India",
  countryCode: "IN",
};

export const AREAS_SERVED = ["Hyderabad", "Telangana", "Andhra Pradesh", "India"];

// TODO: replace with the exact start year (1999 or 2003) once confirmed.
export const EXPERIENCE_LINE = "more than 20 years";

export const SITE_DESCRIPTION =
  "Amaravati Communications is an advertising agency in Ameerpet, Hyderabad, with more than 20 years in advertising. Ad campaigns, video and voice studio production, Reels and AI videos for brands across Telangana, Andhra Pradesh and India.";

export const SEO_KEYWORDS = [
  "advertising agency in Hyderabad",
  "ad agency Ameerpet",
  "advertising agency Telangana",
  "advertising agency Andhra Pradesh",
  "video production studio Hyderabad",
  "voice recording studio for ads Hyderabad",
  "Instagram Reels production",
  "AI video ads",
  "education advertising",
  "Amaravati Communications",
  "Sudharma Advertising",
];

// TODO: confirm with the firm which media it buys and plans for (for
// example newspaper, outdoor, TV, radio, digital) and list them here.
export const SERVICES = [
  {
    title: "Advertising campaigns",
    body: "Planning and creating ads for brands and institutions across Telangana, Andhra Pradesh and the rest of India.",
  },
  {
    title: "Video production",
    body: "Ad films and promotional videos shot in our own video studio.",
  },
  {
    title: "Voice recording studio",
    body: "An in house voice recording studio built for advertisement voiceovers.",
  },
  {
    title: "Reels and social content",
    body: "Short promotional videos made for Instagram Reels and other social platforms.",
  },
  {
    title: "AI videos",
    body: "AI generated videos and promotional content for clients.",
  },
];

// Text only, no logos. Confirm each client is happy to be named.
export const CLIENTS = ["KL University", "Sri Chaitanya Educational Institutions"];
