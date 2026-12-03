/**
 * IMPORTANT: These are SAMPLE CONCEPTS created to demonstrate PASKX's design
 * and strategy approach. They are not real clients or completed projects and
 * are clearly labelled as such on the website.
 *
 * When you complete real client work (with the client's permission), add it
 * here with `type: "case-study"` and remove or keep the concepts as you wish.
 */
export type PortfolioItem = {
  id: string;
  type: "concept" | "case-study";
  title: string;
  industry: string;
  category: "Website Development" | "SEO" | "Digital Marketing" | "E-commerce";
  summary: string;
  scope: string[];
  /** Colour theme for the illustrated mock-up */
  theme: { from: string; to: string; accent: string };
  layout: "website" | "store" | "dashboard" | "social";
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "trades-website",
    type: "concept",
    title: "Local Plumbing & Heating Website",
    industry: "Home services",
    category: "Website Development",
    summary:
      "A concept lead-generation website for a local trades business: clear service pages, click-to-call, quote form and local SEO structure.",
    scope: ["Starter Business Website", "Local SEO structure", "Quote request form"],
    theme: { from: "#101B35", to: "#2864F0", accent: "#28C7D9" },
    layout: "website",
  },
  {
    id: "fashion-store",
    type: "concept",
    title: "Independent Fashion Shopify Store",
    industry: "Retail & fashion",
    category: "E-commerce",
    summary:
      "A concept Shopify store for a UK clothing label with curated collections, size guides, UK shipping rules and a streamlined checkout.",
    scope: ["Shopify E-commerce", "Theme configuration", "Product & collection setup"],
    theme: { from: "#1E1B2E", to: "#7C3AED", accent: "#F0ABFC" },
    layout: "store",
  },
  {
    id: "clinic-seo",
    type: "concept",
    title: "Private Clinic Local SEO Plan",
    industry: "Health & wellbeing",
    category: "SEO",
    summary:
      "A concept local SEO strategy: Google Business Profile optimisation, location-focused keywords, schema markup and a citation clean-up plan.",
    scope: ["Local SEO", "Google Business Profile", "Technical SEO audit"],
    theme: { from: "#0F2A2E", to: "#0D9488", accent: "#5EEAD4" },
    layout: "dashboard",
  },
  {
    id: "cafe-social",
    type: "concept",
    title: "Café & Bakery Social Campaign",
    industry: "Food & hospitality",
    category: "Digital Marketing",
    summary:
      "A concept Instagram and Facebook content plan with a seasonal campaign calendar, consistent visual identity and local audience targeting.",
    scope: ["Premium Marketing", "Content calendar", "Meta advertising plan"],
    theme: { from: "#2A1A12", to: "#C2410C", accent: "#FDBA74" },
    layout: "social",
  },
  {
    id: "consultancy-site",
    type: "concept",
    title: "B2B Consultancy Website",
    industry: "Professional services",
    category: "Website Development",
    summary:
      "A concept premium website for a consultancy firm with service hubs, insights section, team profiles and lead capture.",
    scope: ["Professional Website", "UI/UX design", "Speed optimisation"],
    theme: { from: "#101B35", to: "#1E3A8A", accent: "#93C5FD" },
    layout: "website",
  },
  {
    id: "ecom-seo",
    type: "concept",
    title: "E-commerce SEO Growth Roadmap",
    industry: "Home & lifestyle",
    category: "SEO",
    summary:
      "A concept SEO roadmap for an online homeware store: category optimisation, product schema, internal linking and content opportunities.",
    scope: ["SEO Premium", "E-commerce SEO", "Competitor analysis"],
    theme: { from: "#14213D", to: "#2864F0", accent: "#28C7D9" },
    layout: "dashboard",
  },
];
