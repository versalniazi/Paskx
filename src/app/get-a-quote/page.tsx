import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Get a Free Quote — Digital Marketing, SEO & Websites",
  description:
    "Request a free, no-obligation quote from PASKX LIMITED for digital marketing, SEO or website development. Choose a package or tell us what you need.",
  path: "/get-a-quote",
});

const nextSteps = [
  "We review your enquiry and your current online presence",
  "We reply within one working day to arrange a short call",
  "You receive a clear written proposal with a fixed price",
  "No obligation — you decide if and when to go ahead",
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Get a Free Quote", path: "/get-a-quote" }]}
        eyebrow="Free quote"
        title="Request your free, no-obligation quote"
        intro="Choose a package or describe what you need. We’ll come back with honest advice and a clear, fixed price."
      />
      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="card p-6 shadow-lift sm:p-10">
            <h2 className="text-2xl font-bold">Tell us about your project</h2>
            <p className="mt-2 text-muted">Fields marked * are required.</p>
            <div className="mt-8">
              <Suspense fallback={<EnquiryForm type="quote" source="get-a-quote" />}>
                <EnquiryForm type="quote" source="get-a-quote" readQuery />
              </Suspense>
            </div>
          </div>
          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="text-lg font-bold">What happens next?</h2>
              <ol className="mt-5 space-y-4">
                {nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-3 text-[15px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="card p-7">
              <h2 className="text-lg font-bold">Prefer to talk directly?</h2>
              <div className="mt-5">
                <ContactDetails />
              </div>
            </div>
            <div className="rounded-2xl bg-navy-900 p-7 text-white">
              <ul className="space-y-3 text-sm text-white/80">
                {["Free consultation", "Transparent GBP pricing", "No hidden fees", "You own your accounts & website"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
