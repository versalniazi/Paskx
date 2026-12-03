export type PackageCategory = "digital-marketing" | "seo" | "website-development";
export type BillingType = "monthly" | "one-time" | "from";

export type ServicePackage = {
  id: string;
  number: number;
  name: string;
  category: PackageCategory;
  price: number;
  billing: BillingType;
  summary: string;
  bestFor: string;
  features: string[];
  turnaround: string;
  limitations: string[];
  popular?: boolean;
  /** Short note shown under the price, e.g. "+ ad spend" */
  priceNote?: string;
};

export const packageCategories: {
  id: PackageCategory;
  label: string;
  intro: string;
  href: string;
}[] = [
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    intro:
      "Monthly social media and advertising management. Advertising spend is always paid separately, directly to the ad platform.",
    href: "/services/digital-marketing",
  },
  {
    id: "seo",
    label: "SEO",
    intro:
      "Audits and ongoing SEO for better visibility in search. Rankings depend on many factors, so we never guarantee positions.",
    href: "/services/seo",
  },
  {
    id: "website-development",
    label: "Website Development",
    intro:
      "Fixed-price website projects, from single landing pages to fully custom builds. Hosting and domains are not included.",
    href: "/services/website-development",
  },
];

export const packages: ServicePackage[] = [
  // ---------------- Digital marketing ----------------
  {
    id: "social-starter",
    number: 1,
    name: "Social Starter",
    category: "digital-marketing",
    price: 49,
    billing: "monthly",
    summary: "A consistent, professional social presence for businesses just getting started.",
    bestFor: "Sole traders and new businesses",
    features: [
      "8 social media posts per month",
      "2 social media platforms",
      "Basic monthly content calendar",
      "Hashtag research",
      "Monthly performance report",
    ],
    turnaround: "First content calendar within 5 working days of onboarding",
    limitations: [
      "Posts use your supplied photos or licensed stock imagery",
      "Community management and replying to messages not included",
      "Paid advertising not included",
    ],
  },
  {
    id: "business-growth",
    number: 2,
    name: "Business Growth",
    category: "digital-marketing",
    price: 99,
    billing: "monthly",
    summary: "Strategy-led social media management for growing businesses.",
    bestFor: "Small businesses ready to grow their audience",
    features: [
      "12 social media posts per month",
      "3 social media platforms",
      "Content strategy",
      "Social media management",
      "Competitor research",
      "Monthly report",
    ],
    turnaround: "Strategy and first calendar within 7 working days",
    limitations: [
      "Video production and photo shoots not included",
      "Paid advertising management not included",
    ],
    popular: true,
  },
  {
    id: "premium-marketing",
    number: 3,
    name: "Premium Marketing",
    category: "digital-marketing",
    price: 199,
    billing: "monthly",
    summary: "Full-service social media with content creation and audience engagement.",
    bestFor: "Established brands wanting a stronger social presence",
    features: [
      "20 social media posts per month",
      "4 social media platforms",
      "Content creation (graphics and copywriting)",
      "Marketing strategy",
      "Audience engagement",
      "Monthly analytics report",
    ],
    turnaround: "Strategy and first calendar within 7 working days",
    limitations: [
      "Engagement covers comments on our posts during UK business hours",
      "Filming, influencer fees and paid ads not included",
    ],
  },
  {
    id: "advertising-starter",
    priceNote: "Ad spend paid separately",
    number: 4,
    name: "Advertising Starter",
    category: "digital-marketing",
    price: 79,
    billing: "monthly",
    summary: "Professional setup and management of paid ads on one platform.",
    bestFor: "Businesses testing paid advertising for the first time",
    features: [
      "One advertising platform (Meta or Google Ads)",
      "Campaign setup",
      "Audience research",
      "Ongoing ad optimisation",
      "Monthly performance report",
    ],
    turnaround: "Campaign ready for launch within 5 working days of access",
    limitations: [
      "Ad spend is paid directly to the platform and is not included",
      "Up to 2 active campaigns",
      "Ad creative uses your supplied assets or simple graphics",
    ],
  },
  {
    id: "complete-digital-growth",
    priceNote: "Ad spend paid separately",
    number: 5,
    name: "Complete Digital Growth",
    category: "digital-marketing",
    price: 299,
    billing: "monthly",
    summary: "Social media and advertising managed together under one clear strategy.",
    bestFor: "Businesses wanting a single partner for growth marketing",
    features: [
      "Social media management",
      "Marketing strategy",
      "Advertising campaign management",
      "Content planning",
      "Performance tracking",
      "Monthly strategy call",
    ],
    turnaround: "Full strategy and launch plan within 10 working days",
    limitations: [
      "Ad spend is paid directly to the platform and is not included",
      "Up to 3 social platforms and 2 ad platforms",
    ],
  },

  // ---------------- SEO ----------------
  {
    id: "seo-audit",
    number: 6,
    name: "SEO Audit",
    category: "seo",
    price: 49,
    billing: "one-time",
    summary: "A clear picture of your website's SEO health and what to fix first.",
    bestFor: "Anyone wanting to understand their SEO before investing",
    features: [
      "Website SEO audit",
      "Technical SEO analysis",
      "Keyword analysis",
      "Competitor overview",
      "Prioritised improvement recommendations",
    ],
    turnaround: "Report delivered within 5 working days",
    limitations: [
      "Audit covers up to 50 pages",
      "Recommendations only — implementation is quoted separately",
    ],
  },
  {
    id: "seo-starter",
    number: 7,
    name: "SEO Starter",
    category: "seo",
    price: 99,
    billing: "monthly",
    summary: "Foundational monthly SEO to build steady organic visibility.",
    bestFor: "Small websites in less competitive markets",
    features: [
      "10 target keywords",
      "On-page SEO",
      "Basic technical SEO",
      "Keyword ranking tracking",
      "Monthly report",
    ],
    turnaround: "Onboarding and keyword plan within 7 working days",
    limitations: [
      "Up to 10 pages optimised",
      "Content writing and link building not included",
    ],
  },
  {
    id: "seo-growth",
    number: 8,
    name: "SEO Growth",
    category: "seo",
    price: 199,
    billing: "monthly",
    summary: "Broader keyword coverage with technical and content optimisation.",
    bestFor: "Growing businesses in competitive UK markets",
    features: [
      "20 target keywords",
      "On-page SEO",
      "Technical SEO",
      "Content optimisation",
      "Competitor analysis",
      "Monthly reporting",
    ],
    turnaround: "Onboarding and keyword plan within 7 working days",
    limitations: ["Up to 25 pages optimised", "New content writing quoted separately"],
    popular: true,
  },
  {
    id: "local-seo",
    number: 9,
    name: "Local SEO",
    category: "seo",
    price: 149,
    billing: "monthly",
    summary: "Be found by customers searching for services in your area.",
    bestFor: "Local service businesses, shops and trades",
    features: [
      "Google Business Profile optimisation",
      "Local keyword research",
      "Local SEO improvements",
      "Citation audit",
      "Monthly report",
    ],
    turnaround: "Profile optimisation within 7 working days of access",
    limitations: [
      "One business location (additional locations quoted)",
      "Paid citation or directory fees not included",
    ],
  },
  {
    id: "seo-premium",
    number: 10,
    name: "SEO Premium",
    category: "seo",
    price: 349,
    billing: "monthly",
    summary: "Advanced SEO for ambitious businesses and larger websites.",
    bestFor: "E-commerce stores and competitive sectors",
    features: [
      "Advanced technical SEO",
      "30 target keywords",
      "Content optimisation",
      "Competitor analysis",
      "Link-building strategy",
      "Monthly reporting and call",
    ],
    turnaround: "Full SEO roadmap within 10 working days",
    limitations: [
      "Sponsored placement fees, if any, are not included",
      "We only use ethical, guideline-compliant link building",
    ],
  },

  // ---------------- Website development ----------------
  {
    id: "landing-page",
    number: 11,
    name: "Landing Page",
    category: "website-development",
    price: 149,
    billing: "one-time",
    summary: "A focused, high-converting page for a campaign, product or service.",
    bestFor: "Ad campaigns, launches and lead generation",
    features: [
      "One professional landing page",
      "Responsive design",
      "Contact form",
      "Basic SEO",
      "Social media integration",
    ],
    turnaround: "Typically 5–7 working days after content is received",
    limitations: ["1 round of revisions included", "Copywriting from your brief"],
  },
  {
    id: "starter-business-website",
    number: 12,
    name: "Starter Business Website",
    category: "website-development",
    price: 249,
    billing: "one-time",
    summary: "A professional website that gets your business online properly.",
    bestFor: "New and small businesses",
    features: [
      "Up to 5 pages",
      "Professional design",
      "Mobile responsive",
      "Contact form",
      "Basic on-page SEO",
    ],
    turnaround: "Typically 10–14 working days after content is received",
    limitations: ["2 rounds of revisions included", "You supply text and images (or we can quote)"],
  },
  {
    id: "professional-website",
    number: 13,
    name: "Professional Website",
    category: "website-development",
    price: 449,
    billing: "one-time",
    summary: "A premium, fast and SEO-ready website for growing businesses.",
    bestFor: "Established businesses needing a stronger online presence",
    features: [
      "Up to 10 pages",
      "Premium UI/UX design",
      "Responsive development",
      "SEO-friendly structure",
      "Contact forms",
      "Speed optimisation",
    ],
    turnaround: "Typically 3–4 weeks after content is received",
    limitations: ["3 rounds of revisions included", "Blog setup included; articles quoted separately"],
    popular: true,
  },
  {
    id: "shopify-ecommerce",
    priceNote: "Shopify subscription paid separately",
    number: 14,
    name: "Shopify E-commerce",
    category: "website-development",
    price: 599,
    billing: "one-time",
    summary: "A ready-to-sell Shopify store configured for UK customers.",
    bestFor: "Brands selling products online",
    features: [
      "Shopify store setup",
      "Premium theme configuration",
      "Up to 20 product listings",
      "Payment gateway integration support",
      "Shipping configuration",
      "Essential store pages",
    ],
    turnaround: "Typically 3–4 weeks after products and content are received",
    limitations: [
      "Shopify subscription, paid themes and apps are paid by you",
      "Additional products can be added at an agreed rate",
    ],
  },
  {
    id: "premium-custom-website",
    priceNote: "Fixed quote after discovery",
    number: 15,
    name: "Premium Custom Website",
    category: "website-development",
    price: 999,
    billing: "from",
    summary: "A bespoke website or web application built around your exact needs.",
    bestFor: "Businesses with custom functionality or integration needs",
    features: [
      "Custom website design",
      "Advanced functionality",
      "Responsive development",
      "SEO-friendly architecture",
      "Performance optimisation",
      "Custom integrations",
      "Testing and deployment",
    ],
    turnaround: "Timeline agreed in your written proposal",
    limitations: ["Final price depends on scope — fixed quote provided before work begins"],
  },
];

export const packageExclusions = [
  "Hosting and domain registration",
  "Premium software, theme and plugin licences",
  "Advertising spend (paid directly to Meta, Google and other platforms)",
  "Third-party subscriptions (e.g. Shopify plan, email marketing tools)",
  "Professional photography, video production and printed materials",
  "Additional work outside the agreed scope (always quoted in advance)",
];

export function formatPrice(pkg: Pick<ServicePackage, "price" | "billing">) {
  const amount = `£${pkg.price.toLocaleString("en-GB")}`;
  return amount;
}

export function billingLabel(billing: BillingType) {
  switch (billing) {
    case "monthly":
      return "per month";
    case "one-time":
      return "one-time fee";
    case "from":
      return "starting price";
  }
}

export function getPackage(id: string | undefined | null) {
  if (!id) return undefined;
  return packages.find((p) => p.id === id);
}

export function packagesByCategory(category: PackageCategory) {
  return packages.filter((p) => p.category === category);
}
