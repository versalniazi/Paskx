import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, CircleSlash, FileCheck2, Receipt, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { PackageCard } from "@/components/sections/PackageCard";
import { PackageComparison } from "@/components/sections/PackageComparison";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { packageCategories, packageExclusions, packagesByCategory } from "@/data/packages";
import { faqGroups } from "@/data/faqs";
import { serviceCategories } from "@/data/services";
import { createMetadata } from "@/lib/metadata";
import { faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Packages & Pricing — SEO, Marketing & Website Packages UK",
  description:
    "Transparent UK pricing in GBP: social media from £49/month, SEO from £99/month, SEO audits £49 and websites from £149. Compare 15 packages from PASKX LIMITED.",
  path: "/packages",
  keywords: ["SEO packages UK", "website design prices UK", "social media management pricing UK"],
});

const pricingFaqs = faqGroups.find((g) => g.id === "pricing")!.faqs;

export default function PackagesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Packages & Pricing", path: "/packages" }]}
        eyebrow="Packages & pricing"
        title={
          <>
            Clear packages. <span className="text-gradient-light">Honest prices.</span>
          </>
        }
        intro="15 professional packages across digital marketing, SEO and website development — all priced in GBP with deliverables, turnaround times and exclusions clearly explained."
      >
        <nav aria-label="Package categories" className="flex flex-wrap gap-2">
          {packageCategories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              {c.label}
            </a>
          ))}
          <a
            href="#custom-quote"
            className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
          >
            Custom quote
          </a>
        </nav>
      </PageHero>

      {/* Billing legend */}
      <section className="border-b border-line bg-white" aria-label="How our pricing works">
        <div className="container-page grid gap-6 py-10 md:grid-cols-3">
          {[
            {
              icon: CalendarClock,
              title: "Monthly subscriptions",
              text: "Marketing and SEO are billed monthly in advance. 3-month minimum term, then 30 days' notice.",
            },
            {
              icon: Receipt,
              title: "One-time project fees",
              text: "Website projects are a fixed fee: typically 50% deposit to start and 50% on completion.",
            },
            {
              icon: CircleSlash,
              title: "No guaranteed outcomes",
              text: "We never promise rankings, sales or leads — we promise quality work and honest reporting.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {packageCategories.map((cat, idx) => {
        const pkgs = packagesByCategory(cat.id);
        const service = serviceCategories.find((s) => s.id === cat.id)!;
        return (
          <section
            key={cat.id}
            id={cat.id}
            className={idx % 2 ? "section bg-white" : "section bg-surface"}
            aria-labelledby={`${cat.id}-heading`}
          >
            <div className="container-page">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionHeading
                  align="left"
                  eyebrow={`${cat.label} packages`}
                  title={<span id={`${cat.id}-heading`}>{cat.label}</span>}
                  intro={cat.intro}
                />
                <Link
                  href={cat.href}
                  className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-700 hover:gap-2.5"
                >
                  About our {cat.label.toLowerCase()} services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {pkgs.map((p) => (
                  <PackageCard key={p.id} pkg={p} />
                ))}
              </div>
              <div className="mt-14" data-reveal>
                <h3 className="mb-5 text-xl font-bold">Compare {cat.label.toLowerCase()} packages</h3>
                <PackageComparison category={cat.id} title={cat.label} />
                <p className="mt-3 text-xs text-muted sm:hidden">Scroll the table sideways to see all packages.</p>
              </div>
            </div>
            <JsonLd
              data={serviceSchema({
                name: service.title,
                description: service.metaDescription,
                path: service.href,
                serviceTypes: service.services.map((s) => s.title),
                offers: pkgs,
              })}
            />
          </section>
        );
      })}

      {/* Exclusions + custom quote */}
      <section id="custom-quote" className="section bg-surface" aria-labelledby="custom-heading">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div data-reveal className="card p-8 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-navy-900">
              <FileCheck2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold">What’s not included</h2>
            <p className="mt-2 text-muted">
              To keep our prices fair and transparent, the following are paid directly by you to the
              provider — so you always keep ownership and control:
            </p>
            <ul className="mt-6 space-y-3">
              {packageExclusions.map((e) => (
                <li key={e} className="flex items-start gap-3 text-[15px] text-ink">
                  <CircleSlash className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" /> {e}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Prices are in GBP. Where VAT applies it will be shown clearly on your quote and invoice.
              Full details are in our{" "}
              <Link href="/terms-and-conditions" className="font-medium text-brand-700 underline underline-offset-2">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
          <div data-reveal className="relative overflow-hidden rounded-2xl bg-navy-900 p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-600/40 blur-[90px]" aria-hidden="true" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyan-400">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 id="custom-heading" className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                Need something different? Get a custom quote.
              </h2>
              <p className="mt-4 leading-relaxed text-white/70">
                Every business is different. If you need a combination of services, more pages,
                extra products, multiple locations or bespoke functionality, we&apos;ll prepare a
                tailored proposal with a fixed price — free and without obligation.
              </p>
              <ul className="mt-6 space-y-2 text-white/80">
                <li>• Combined marketing + SEO + website bundles</li>
                <li>• Multi-location local SEO</li>
                <li>• Larger e-commerce catalogues</li>
                <li>• Website maintenance plans</li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/get-a-quote" size="lg">
                  Request a custom quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/contact" size="lg" variant="outline-light">
                  Ask a question
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="pricing-faq-heading">
        <div className="container-page max-w-4xl">
          <SectionHeading eyebrow="Pricing FAQ" title={<span id="pricing-faq-heading">Questions about pricing</span>} />
          <div className="mt-12">
            <FAQAccordion faqs={pricingFaqs} />
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema(pricingFaqs)} />

      <CTASection title="Not sure which package is right?" intro="Tell us about your business and goals. We’ll recommend the most cost-effective option — even if it’s a smaller package." />
    </>
  );
}
