import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PackageCard } from "@/components/sections/PackageCard";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getServiceCategory, serviceCategories } from "@/data/services";
import { packageExclusions, packagesByCategory } from "@/data/packages";
import { createMetadata } from "@/lib/metadata";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getServiceCategory(slug);
  if (!cat) return {};
  return createMetadata({
    title: cat.metaTitle,
    description: cat.metaDescription,
    path: cat.href,
    keywords: cat.keywords,
  });
}

const serviceFormDefault: Record<string, string> = {
  "digital-marketing": "Digital Marketing",
  seo: "SEO Services",
  "website-development": "Website Development",
};

export default async function ServiceCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getServiceCategory(slug);
  if (!cat) notFound();
  const pkgs = packagesByCategory(cat.id);
  const others = serviceCategories.filter((c) => c.id !== cat.id);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: cat.title, path: cat.href },
        ]}
        eyebrow={cat.eyebrow}
        title={cat.headline}
        intro={cat.intro}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#enquire" size="lg">
            Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="#packages" size="lg" variant="outline-light">
            View {cat.shortTitle} packages
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview + services */}
      <section className="section bg-white" aria-labelledby="what-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={`${cat.title} services`}
            title={<span id="what-heading">What we can do for you</span>}
            intro={cat.overview}
          />
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.services.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
                className="group card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-surface" aria-labelledby="benefits-heading">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Why PASKX"
            title={<span id="benefits-heading">The PASKX difference</span>}
            intro={`We keep ${cat.title.toLowerCase()} straightforward: clear deliverables, honest advice and regular, readable reporting.`}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {cat.benefits.map((b) => (
              <div key={b.title} data-reveal className="card p-6">
                <CheckCircle2 className="h-6 w-6 text-cyan-500" aria-hidden="true" />
                <h3 className="mt-4 text-[17px] font-bold">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white" aria-labelledby="process-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Our process" title={<span id="process-heading">How it works</span>} />
          <div className="mt-16">
            <ProcessSteps steps={cat.process} />
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="section bg-surface" aria-labelledby="pkg-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={`${cat.title} packages`}
            title={<span id="pkg-heading">Transparent pricing in GBP</span>}
            intro="Choose a package to get started, or ask for a custom quote tailored to your business."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pkgs.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
          <div data-reveal className="mx-auto mt-12 max-w-4xl rounded-2xl border border-line bg-white p-6 text-sm text-muted">
            <p className="font-semibold text-navy-900">Not included in package prices:</p>
            <p className="mt-2">{packageExclusions.slice(0, 4).join(" · ")}.</p>
            <p className="mt-3">
              <Link href="/packages" className="font-semibold text-brand-700 underline underline-offset-2">
                Compare all packages
              </Link>{" "}
              or{" "}
              <Link href="/get-a-quote" className="font-semibold text-brand-700 underline underline-offset-2">
                request a custom quote
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQ + enquiry form */}
      <section className="section bg-white" aria-labelledby="faq-heading">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={<span id="faq-heading">{cat.title} questions</span>}
            />
            <div className="mt-10">
              <FAQAccordion faqs={cat.faqs} />
            </div>
          </div>
          <div id="enquire" className="lg:pt-2">
            <div className="card p-7 sm:p-9 shadow-lift">
              <h2 className="text-2xl font-bold">Enquire about {cat.title.toLowerCase()}</h2>
              <p className="mt-2 text-muted">
                Tell us about your business and goals. We&apos;ll reply {siteConfig.responseTime} with
                honest recommendations.
              </p>
              <div className="mt-7">
                <EnquiryForm
                  type="service"
                  source={`service:${cat.slug}`}
                  defaultService={serviceFormDefault[cat.slug]}
                  compact
                  submitLabel="Send enquiry"
                />
              </div>
              <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-sm text-muted">
                <Mail className="h-4 w-4" aria-hidden="true" /> Prefer email?{" "}
                <a href={`mailto:${siteConfig.email}`} className="font-medium text-brand-700 hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="pb-4" aria-labelledby="related-heading">
        <div className="container-page">
          <h2 id="related-heading" className="text-2xl font-bold">
            Related services
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.id}
                href={o.href}
                className="group card flex items-center gap-5 p-6 transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-cyan-300">
                  <o.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold text-navy-900">{o.title}</span>
                  <span className="block text-sm text-muted">{o.intro.split(".")[0]}.</span>
                </span>
                <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      <JsonLd
        data={[
          serviceSchema({
            name: cat.title,
            description: cat.metaDescription,
            path: cat.href,
            serviceTypes: cat.services.map((s) => s.title),
            offers: pkgs,
          }),
          faqSchema(cat.faqs),
        ]}
      />
    </>
  );
}
