export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Digital Marketing",
        href: "/services/digital-marketing",
        description: "Social media, paid ads and lead generation",
      },
      {
        label: "SEO Services",
        href: "/services/seo",
        description: "Technical, on-page, local and e-commerce SEO",
      },
      {
        label: "Website Development",
        href: "/services/website-development",
        description: "WordPress, Shopify and custom websites",
      },
      { label: "All Services", href: "/services", description: "See everything we offer" },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Our Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  services: [
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "SEO Services", href: "/services/seo" },
    { label: "Website Development", href: "/services/website-development" },
    { label: "Packages & Pricing", href: "/packages" },
    { label: "Get a Free Quote", href: "/get-a-quote" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/portfolio" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
};
