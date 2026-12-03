import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, HelpCircle, Package } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact Us — UK Digital Marketing, SEO & Web Agency",
  description:
    "Contact PASKX LIMITED about digital marketing, SEO or website development for your UK business. Email Paskxtechlimited@gmail.com — we reply within one working day.",
  path: "/contact",
});

const shortcuts = [
  { icon: FileText, title: "Request a quote", text: "Get a tailored, fixed-price proposal.", href: "/get-a-quote" },
  { icon: Package, title: "Compare packages", text: "See all 15 packages and prices.", href: "/packages" },
  { icon: HelpCircle, title: "Read the FAQ", text: "Answers to common questions.", href: "/faq" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact us"
        title="Let’s talk about your business"
        intro={`Whether you have a clear brief or just a question, we’re happy to help. We reply ${siteConfig.responseTime}.`}
      />
      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="text-xl font-bold">Get in touch</h2>
              <p className="mt-2 text-[15px] text-muted">
                PASKX LIMITED works remotely with businesses throughout the United Kingdom. Contact
                us by email or the form — whichever suits you.
              </p>
              <div className="mt-6">
                <ContactDetails />
              </div>
            </div>
            <div className="space-y-3">
              {shortcuts.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <s.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block font-semibold text-navy-900">{s.title}</span>
                    <span className="block text-sm text-muted">{s.text}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </aside>
          <div className="card p-6 shadow-lift sm:p-10">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-muted">Fields marked * are required.</p>
            <div className="mt-8">
              <EnquiryForm type="contact" source="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
