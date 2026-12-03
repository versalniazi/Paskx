import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioMockup } from "@/components/sections/PortfolioMockup";
import { CTASection } from "@/components/sections/CTASection";
import { portfolioItems } from "@/data/portfolio";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Our Work — Website, SEO & Marketing Concepts",
  description:
    "Explore sample project concepts from PASKX LIMITED showing our approach to website development, Shopify stores, local SEO and social media marketing.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const concepts = portfolioItems.filter((p) => p.type === "concept");
  const caseStudies = portfolioItems.filter((p) => p.type === "case-study");
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Our Work", path: "/portfolio" }]}
        eyebrow="Our work"
        title="How we approach real business challenges"
        intro="Explore sample concepts that show how we plan and design websites, online stores, SEO strategies and marketing campaigns for different industries."
      />

      <section className="section bg-surface">
        <div className="container-page">
          <div className="mx-auto mb-14 flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              <strong>Please note:</strong> the projects below are <strong>sample concepts</strong>{" "}
              created by PASKX to illustrate our design and strategy approach. They are not client
              projects and do not represent real businesses or results. Client case studies will be
              published here with permission as projects are completed.
            </p>
          </div>

          {caseStudies.length > 0 && <h2 className="mb-8 text-2xl font-bold">Client case studies</h2>}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...caseStudies, ...concepts].map((item) => (
              <article key={item.id} id={item.id} data-reveal className="group card overflow-hidden">
                <PortfolioMockup item={item} />
                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span
                      className={
                        item.type === "concept"
                          ? "rounded-full bg-amber-50 px-2.5 py-1 text-amber-700"
                          : "rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700"
                      }
                    >
                      {item.type === "concept" ? "Sample concept" : "Client project"}
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-1 text-muted">{item.category}</span>
                    <span className="text-muted">{item.industry}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold">{item.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.scope.map((s) => (
                      <li key={s} className="rounded-lg border border-line px-2.5 py-1 text-xs font-medium text-ink">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Could your business be our next project?"
        intro="Tell us what you’re planning. We’ll share ideas, recommend an approach and give you a clear, fixed price."
      />
    </>
  );
}
