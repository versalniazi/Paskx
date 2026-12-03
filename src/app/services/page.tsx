import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CTASection } from "@/components/sections/CTASection";
import { serviceCategories, workingProcess } from "@/data/services";
import { packages } from "@/data/packages";
import { createMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Our Services — Digital Marketing, SEO & Website Development UK",
  description:
    "Explore PASKX services for UK businesses: digital marketing and social media, SEO and local SEO, and professional website and Shopify development.",
  path: "/services",
});

function lowestPrice(categoryId: string) {
  const p = packages.filter((x) => x.category === categoryId).sort((a, b) => a.price - b.price)[0];
  return p ? `From £${p.price}${p.billing === "monthly" ? "/month" : ""}` : "";
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Our services"
        title={
          <>
            Digital services built around <span className="text-gradient-light">your growth</span>
          </>
        }
        intro="Digital marketing, SEO and website development for UK small businesses, startups and e-commerce brands — delivered by one joined-up team with transparent pricing."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/get-a-quote" size="lg">
            Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/packages" size="lg" variant="outline-light">
            View Packages & Pricing
          </ButtonLink>
        </div>
      </PageHero>

      {serviceCategories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.slug}
          className={idx % 2 ? "section bg-surface" : "section bg-white"}
          aria-labelledby={`${cat.slug}-heading`}
        >
          <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-400 text-white shadow-glow">
                <cat.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-wide text-brand-700 uppercase">{cat.eyebrow}</p>
              <h2 id={`${cat.slug}-heading`} className="mt-3 text-3xl font-bold sm:text-4xl">
                {cat.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{cat.intro}</p>
              <p className="mt-5 inline-flex rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
                {lowestPrice(cat.id)}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={cat.href}>
                  Explore {cat.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={`/packages#${cat.id}`} variant="outline">
                  See packages
                </ButtonLink>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {cat.services.map((s, i) => (
                <li
                  key={s.title}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${(i % 2) * 70}ms` }}
                  className="card p-6"
                >
                  <s.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  <h3 className="mt-4 text-[17px] font-bold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <JsonLd
            data={serviceSchema({
              name: cat.title,
              description: cat.metaDescription,
              path: cat.href,
              serviceTypes: cat.services.map((s) => s.title),
            })}
          />
        </section>
      ))}

      <section className="section bg-navy-900" aria-labelledby="how-heading">
        <div className="container-page">
          <SectionHeading
            tone="light"
            eyebrow="How we work"
            title={<span id="how-heading">A simple, transparent process</span>}
            intro="Whichever service you choose, you get the same clear process and honest communication."
          />
          <div className="mt-16">
            <ProcessSteps steps={workingProcess} tone="dark" />
          </div>
          <p className="mt-14 text-center text-white/70">
            Not sure which service you need?{" "}
            <Link href="/contact" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white">
              Talk to us
            </Link>{" "}
            — we&apos;ll recommend the right starting point.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
