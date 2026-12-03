import type { FAQ } from "@/data/services";
import type { ServicePackage } from "@/data/packages";
import { absoluteUrl, siteConfig } from "./site";

const orgId = `${siteConfig.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    email: siteConfig.email,
    ...(siteConfig.phoneNumber ? { telephone: siteConfig.phoneNumber } : {}),
    description: siteConfig.description,
    founder: { "@type": "Person", name: siteConfig.director, jobTitle: "Director" },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    priceRange: "££",
    currenciesAccepted: "GBP",
    knowsAbout: [
      "Digital marketing",
      "Search engine optimisation",
      "Local SEO",
      "Website development",
      "Shopify development",
      "Social media marketing",
      "Google Ads",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      areaServed: "GB",
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "en-GB",
    publisher: { "@id": orgId },
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceTypes: string[];
  offers?: ServicePackage[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    serviceType: input.serviceTypes,
    ...(input.offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${input.name} packages`,
            itemListElement: input.offers.map((p) => ({
              "@type": "Offer",
              name: p.name,
              description: p.summary,
              price: p.price,
              priceCurrency: "GBP",
              url: absoluteUrl(`/packages#${p.id}`),
              ...(p.billing === "monthly"
                ? {
                    priceSpecification: {
                      "@type": "UnitPriceSpecification",
                      price: p.price,
                      priceCurrency: "GBP",
                      unitCode: "MON",
                    },
                  }
                : {}),
            })),
          },
        }
      : {}),
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
