/**
 * Central site configuration. Business details live here so they can be
 * updated in one place. Values that differ per deployment are read from
 * environment variables (see .env.example).
 */
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.paskx.co.uk";

export const siteConfig = {
  name: "PASKX LIMITED",
  shortName: "PASKX",
  legalName: "PASKX LIMITED",
  director: "Muhammad Sajjad",
  email: "Paskxtechlimited@gmail.com",
  url: rawSiteUrl.replace(/\/$/, ""),
  tagline: "Digital Solutions That Move Your Business Forward.",
  description:
    "PASKX LIMITED is a UK-focused digital agency providing digital marketing, SEO services and website development for small businesses, startups, entrepreneurs and e-commerce brands.",
  areaServed: "United Kingdom",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  /** Companies House registration details — shown in the footer when set. */
  companyNumber: process.env.NEXT_PUBLIC_COMPANY_NUMBER || "",
  registeredOffice: process.env.NEXT_PUBLIC_REGISTERED_OFFICE || "",
  responseTime: "within one working day",
  hours: "Monday – Friday, 9:00am – 5:30pm (UK time)",
} as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

export function whatsappLink(message = "Hello PASKX, I'd like to discuss a project.") {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject = "Enquiry from the PASKX website") {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;
}
