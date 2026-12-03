import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqGroups } from "@/data/faqs";
import { serviceCategories } from "@/data/services";
import { createMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about PASKX LIMITED's digital marketing, SEO and website development services, pricing, contracts and reporting.",
  path: "/faq",
});

const groups = [
  ...faqGroups,
  ...serviceCategories.map((c) => ({ title: c.title, id: c.slug, faqs: c.faqs })),
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Straight answers about how we work, what our packages include and what you can expect."
      />
      <section className="section bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">Topics</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-lg px-3 py-2 text-[15px] font-medium text-navy-900 transition hover:bg-white hover:text-brand-700"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
                <h2 id={`${g.id}-h`} className="mb-6 text-2xl font-bold">
                  {g.title}
                </h2>
                <FAQAccordion faqs={g.faqs} defaultOpen={null} />
              </section>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema(groups.flatMap((g) => g.faqs))} />
      <CTASection title="Still have a question?" intro="Get in touch and we’ll give you a straight answer — usually within one working day." />
    </>
  );
}
