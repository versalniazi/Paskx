import { Check, Minus } from "lucide-react";
import { formatPrice, packagesByCategory, type PackageCategory } from "@/data/packages";

type Cell = string | boolean;
const comparisonRows: Record<PackageCategory, { label: string; values: Record<string, Cell> }[]> = {
  "digital-marketing": [
    { label: "Social media posts / month", values: { "social-starter": "8", "business-growth": "12", "premium-marketing": "20", "advertising-starter": false, "complete-digital-growth": "Included" } },
    { label: "Social platforms", values: { "social-starter": "2", "business-growth": "3", "premium-marketing": "4", "advertising-starter": false, "complete-digital-growth": "Up to 3" } },
    { label: "Content strategy", values: { "social-starter": false, "business-growth": true, "premium-marketing": true, "advertising-starter": false, "complete-digital-growth": true } },
    { label: "Content creation", values: { "social-starter": false, "business-growth": false, "premium-marketing": true, "advertising-starter": false, "complete-digital-growth": "Planning" } },
    { label: "Audience engagement", values: { "social-starter": false, "business-growth": false, "premium-marketing": true, "advertising-starter": false, "complete-digital-growth": true } },
    { label: "Paid ads management", values: { "social-starter": false, "business-growth": false, "premium-marketing": false, "advertising-starter": "1 platform", "complete-digital-growth": "Up to 2 platforms" } },
    { label: "Monthly report", values: { "social-starter": true, "business-growth": true, "premium-marketing": true, "advertising-starter": true, "complete-digital-growth": true } },
  ],
  seo: [
    { label: "Target keywords", values: { "seo-audit": "Analysis", "seo-starter": "10", "seo-growth": "20", "local-seo": "Local", "seo-premium": "30" } },
    { label: "Technical SEO", values: { "seo-audit": "Audit", "seo-starter": "Basic", "seo-growth": true, "local-seo": "Local fixes", "seo-premium": "Advanced" } },
    { label: "On-page optimisation", values: { "seo-audit": false, "seo-starter": true, "seo-growth": true, "local-seo": true, "seo-premium": true } },
    { label: "Content optimisation", values: { "seo-audit": false, "seo-starter": false, "seo-growth": true, "local-seo": false, "seo-premium": true } },
    { label: "Competitor analysis", values: { "seo-audit": "Overview", "seo-starter": false, "seo-growth": true, "local-seo": false, "seo-premium": true } },
    { label: "Google Business Profile", values: { "seo-audit": false, "seo-starter": false, "seo-growth": false, "local-seo": true, "seo-premium": false } },
    { label: "Link-building strategy", values: { "seo-audit": false, "seo-starter": false, "seo-growth": false, "local-seo": "Citations", "seo-premium": true } },
    { label: "Reporting", values: { "seo-audit": "One report", "seo-starter": "Monthly", "seo-growth": "Monthly", "local-seo": "Monthly", "seo-premium": "Monthly + call" } },
  ],
  "website-development": [
    { label: "Pages", values: { "landing-page": "1", "starter-business-website": "Up to 5", "professional-website": "Up to 10", "shopify-ecommerce": "Store pages", "premium-custom-website": "Custom" } },
    { label: "Responsive design", values: { "landing-page": true, "starter-business-website": true, "professional-website": true, "shopify-ecommerce": true, "premium-custom-website": true } },
    { label: "Contact forms", values: { "landing-page": true, "starter-business-website": true, "professional-website": true, "shopify-ecommerce": true, "premium-custom-website": true } },
    { label: "SEO setup", values: { "landing-page": "Basic", "starter-business-website": "Basic on-page", "professional-website": "SEO structure", "shopify-ecommerce": "Essentials", "premium-custom-website": "SEO architecture" } },
    { label: "Premium UI/UX design", values: { "landing-page": false, "starter-business-website": false, "professional-website": true, "shopify-ecommerce": "Theme", "premium-custom-website": "Bespoke" } },
    { label: "Speed optimisation", values: { "landing-page": false, "starter-business-website": false, "professional-website": true, "shopify-ecommerce": false, "premium-custom-website": true } },
    { label: "E-commerce", values: { "landing-page": false, "starter-business-website": false, "professional-website": false, "shopify-ecommerce": "20 products", "premium-custom-website": "Optional" } },
    { label: "Custom integrations", values: { "landing-page": false, "starter-business-website": false, "professional-website": false, "shopify-ecommerce": false, "premium-custom-website": true } },
  ],
};

function CellValue({ value }: { value: Cell | undefined }) {
  if (value === true)
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-brand-600" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  if (!value)
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-slate-300" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-sm font-medium text-ink">{value}</span>;
}

export function PackageComparison({ category, title }: { category: PackageCategory; title: string }) {
  const pkgs = packagesByCategory(category);
  const rows = comparisonRows[category];
  return (
    <div className="relative overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
      <table className="w-full min-w-[760px] border-collapse text-center">
        <caption className="sr-only">{title} package comparison</caption>
        <thead>
          <tr className="border-b border-line bg-surface">
            <th scope="col" className="w-56 px-5 py-4 text-left text-sm font-semibold text-muted">
              Compare
            </th>
            {pkgs.map((p) => (
              <th key={p.id} scope="col" className="px-4 py-4 align-bottom">
                <span className="block font-display text-[15px] font-bold text-navy-900">{p.name}</span>
                <span className="mt-1 block text-sm font-semibold text-brand-700">
                  {p.billing === "from" ? "from " : ""}
                  {formatPrice(p)}
                  <span className="font-normal text-muted">{p.billing === "monthly" ? "/mo" : p.billing === "one-time" ? " once" : ""}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line last:border-0">
              <th scope="row" className="px-5 py-3.5 text-left text-sm font-medium text-navy-900">
                {row.label}
              </th>
              {pkgs.map((p) => (
                <td key={p.id} className="px-4 py-3.5">
                  <CellValue value={row.values[p.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
