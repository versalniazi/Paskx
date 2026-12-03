import type { Metadata } from "next";
import {
  ArrowRight,
  Briefcase,
  Eye,
  HeartHandshake,
  Lightbulb,
  Rocket,
  ShoppingBag,
  Store,
  Target,
  UserRound,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { WhyChooseGrid } from "@/components/sections/WhyChoose";
import { CTASection } from "@/components/sections/CTASection";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "About Us — A UK-Focused Digital Agency",
  description:
    "PASKX LIMITED is a digital marketing, SEO and website development agency helping UK small businesses, startups and e-commerce brands grow online. Led by director Muhammad Sajjad.",
  path: "/about",
});

const values = [
  {
    icon: Eye,
    title: "Transparency",
    text: "Clear pricing, clear deliverables and clear reporting. You always know what you are paying for and why.",
  },
  {
    icon: HeartHandshake,
    title: "Integrity",
    text: "We give honest advice — even when that means recommending a smaller package or telling you what won’t work.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We use modern technology and current best practice so your business benefits from what works today.",
  },
  {
    icon: Target,
    title: "Focus on outcomes",
    text: "Every recommendation is tied to your business goals, not vanity metrics.",
  },
];

const audiences = [
  { icon: Store, title: "Small businesses", text: "Local shops, trades, clinics and service providers building a stronger online presence." },
  { icon: Rocket, title: "Startups", text: "New ventures that need a professional launch and a foundation for growth." },
  { icon: Briefcase, title: "Entrepreneurs", text: "Founders and consultants who want a credible brand and a steady stream of enquiries." },
  { icon: ShoppingBag, title: "E-commerce brands", text: "Online retailers looking to improve their store, visibility and sales channels." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "About Us", path: "/about" }]}
        eyebrow="About PASKX"
        title={
          <>
            A digital partner for <span className="text-gradient-light">ambitious UK businesses</span>
          </>
        }
        intro="PASKX LIMITED brings together digital marketing, search engine optimisation and website development to help UK businesses grow online — with clarity, honesty and modern expertise."
      />

      {/* Story */}
      <section className="section bg-white" aria-labelledby="story-heading">
        <div className="container-page grid items-start gap-14 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title={<span id="story-heading">Why PASKX exists</span>}
          />
          <div data-reveal className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Too many small businesses are let down by digital services that are confusing,
              overpriced or simply don&apos;t deliver. Websites that are slow and hard to update.
              Marketing with no clear plan. SEO packages that promise the world and report nothing.
            </p>
            <p>
              PASKX LIMITED was founded to do things differently. We combine marketing, SEO and web
              development under one roof, so your online presence works as a single, joined-up
              system — and we explain everything in plain English.
            </p>
            <p>
              We work with UK businesses of every kind, from sole traders and startups to growing
              e-commerce brands, and we price our services transparently in GBP so you can make
              confident decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-surface" aria-label="Mission and vision">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div data-reveal className="rounded-3xl bg-navy-900 p-10 text-white">
            <p className="text-sm font-semibold tracking-wide text-cyan-300 uppercase">Our mission</p>
            <h2 className="mt-4 text-2xl leading-snug font-bold text-white sm:text-3xl">
              To make professional digital growth accessible, transparent and effective for every UK
              business.
            </h2>
          </div>
          <div data-reveal className="card rounded-3xl p-10">
            <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">Our vision</p>
            <h2 className="mt-4 text-2xl leading-snug font-bold sm:text-3xl">
              To be the trusted digital partner UK businesses recommend — for our honesty as much as
              our results.
            </h2>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white" aria-labelledby="values-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Our values" title={<span id="values-heading">What we stand for</span>} />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="card p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <v.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section bg-surface" aria-labelledby="leadership-heading">
        <div className="container-page">
          <div data-reveal className="card mx-auto grid max-w-5xl items-center gap-10 p-8 sm:p-12 md:grid-cols-[auto_1fr]">
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-600 to-cyan-400 text-white shadow-glow">
              <UserRound className="h-16 w-16" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">Leadership</p>
              <h2 id="leadership-heading" className="mt-2 text-3xl font-bold">
                {siteConfig.director}
              </h2>
              <p className="font-medium text-muted">Director, {siteConfig.name}</p>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Muhammad Sajjad leads PASKX LIMITED with a simple commitment: treat every client&apos;s
                business as if it were our own. That means listening carefully, recommending only what
                genuinely helps, and staying accountable for the quality of every project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="section bg-white" aria-labelledby="who-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Who we work with"
            title={<span id="who-heading">Built for UK businesses</span>}
            intro="We work remotely with clients across England, Scotland, Wales and Northern Ireland."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.title} data-reveal className="rounded-2xl border border-line p-7 text-center">
                <a.icon className="mx-auto h-8 w-8 text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section bg-navy-900" aria-labelledby="why-heading">
        <div className="container-page">
          <SectionHeading
            tone="light"
            eyebrow="Our commitment to you"
            title={<span id="why-heading">Why businesses choose PASKX</span>}
          />
          <div className="mt-16">
            <WhyChooseGrid />
          </div>
          <div className="mt-14 flex justify-center">
            <ButtonLink href="/services" size="lg" variant="white">
              Explore our services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
