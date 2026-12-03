import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Code2,
  Megaphone,
  PoundSterling,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { WhyChooseGrid } from "@/components/sections/WhyChoose";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PackageCard } from "@/components/sections/PackageCard";
import { PortfolioMockup } from "@/components/sections/PortfolioMockup";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { serviceCategories, workingProcess } from "@/data/services";
import { packages } from "@/data/packages";
import { portfolioItems } from "@/data/portfolio";
import { homeFaqs } from "@/data/faqs";
import { createMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "PASKX LIMITED | Digital Marketing Agency UK — SEO & Website Development",
  absoluteTitle: true,
  description:
    "UK digital agency for small businesses, startups and e-commerce brands. Digital marketing, SEO services and professional website development with clear GBP pricing.",
  path: "/",
  keywords: [
    "digital marketing agency UK",
    "SEO services UK",
    "website development UK",
    "professional website design UK",
    "small business digital marketing",
  ],
});

const trustPoints = [
  { icon: PoundSterling, label: "Transparent GBP pricing" },
  { icon: ShieldCheck, label: "Ethical, honest approach" },
  { icon: BadgeCheck, label: "Free consultation" },
];

const growthPillars = [
  {
    icon: Search,
    title: "Get found",
    text: "SEO and local search help customers discover you when they are actively looking.",
    href: "/services/seo",
  },
  {
    icon: Code2,
    title: "Get chosen",
    text: "A fast, professional website builds trust and turns visitors into enquiries.",
    href: "/services/website-development",
  },
  {
    icon: Megaphone,
    title: "Get customers",
    text: "Social media and paid advertising put your offer in front of the right audience.",
    href: "/services/digital-marketing",
  },
];

export default function HomePage() {
  const featured = packages.filter((p) => p.popular);
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full bg-brand-600/30 blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-16 pt-16 pb-24 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pt-24 lg:pb-32">
          <div>
            <span className="eyebrow-dark animate-fade-up">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Digital agency for UK businesses
            </span>
            <h1 className="mt-6 animate-fade-up text-[2.6rem] leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-[4.1rem]">
              Digital Solutions That <span className="text-gradient-light">Move Your Business</span>{" "}
              Forward.
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/70 [animation-delay:80ms] sm:text-xl">
              PASKX LIMITED helps UK businesses grow online with results-focused digital marketing,
              ethical SEO and fast, professional websites — all from one dedicated team, with
              clear pricing and no jargon.
            </p>
            <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:160ms] sm:flex-row">
              <ButtonLink href="/services" size="lg">
                Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/get-a-quote" size="lg" variant="outline-light">
                Get a Free Quote
              </ButtonLink>
            </div>
            <ul className="mt-10 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 [animation-delay:240ms]">
              {trustPoints.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm text-white/70">
                  <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-fade-up [animation-delay:200ms]">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ---------------- Services overview ---------------- */}
      <section className="section bg-white" aria-labelledby="services-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title={
              <span id="services-heading">
                Everything you need to <span className="text-gradient">grow online</span>
              </span>
            }
            intro="Three core services that work even better together. Choose one, or combine them into a joined-up growth strategy."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {serviceCategories.map((cat, i) => (
              <article
                key={cat.id}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                className="group card flex flex-col p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-400 text-white shadow-glow">
                  <cat.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{cat.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{cat.intro}</p>
                <ul className="mt-6 space-y-2.5">
                  {cat.services.slice(0, 5).map((s) => (
                    <li key={s.title} className="flex items-center gap-2.5 text-[15px] text-ink">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      {s.title}
                    </li>
                  ))}
                </ul>
                <Link
                  href={cat.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold text-brand-700 transition group-hover:gap-2.5"
                >
                  Explore {cat.title.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Why choose ---------------- */}
      <section className="section relative overflow-hidden bg-navy-900" aria-labelledby="why-heading">
        <div className="pointer-events-none absolute top-0 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px]" aria-hidden="true" />
        <div className="container-page relative">
          <SectionHeading
            tone="light"
            eyebrow="Why choose PASKX"
            title={<span id="why-heading">A digital partner you can rely on</span>}
            intro="We keep things clear, honest and focused on what actually moves your business forward."
          />
          <div className="mt-16">
            <WhyChooseGrid />
          </div>
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="section bg-surface" aria-labelledby="process-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our working process"
            title={<span id="process-heading">From first call to measurable progress</span>}
            intro="A simple, transparent process so you always know what is happening and what comes next."
          />
          <div className="mt-16">
            <ProcessSteps steps={workingProcess} />
          </div>
        </div>
      </section>

      {/* ---------------- Featured packages ---------------- */}
      <section className="section bg-white" aria-labelledby="packages-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured packages"
            title={<span id="packages-heading">Clear pricing. Real deliverables.</span>}
            intro="Our most popular packages across marketing, SEO and web development. All prices in GBP, with exactly what is included spelled out."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {featured.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} showDetails={false} />
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/packages" variant="secondary" size="lg">
              View all 15 packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/get-a-quote" variant="outline" size="lg">
              Request a custom quote
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------------- Portfolio ---------------- */}
      <section className="section bg-surface" aria-labelledby="work-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our work"
              title={<span id="work-heading">Sample project concepts</span>}
              intro="Illustrative concepts showing how we approach websites, SEO and marketing for different industries. These are not client projects."
            />
            <ButtonLink href="/portfolio" variant="outline" className="shrink-0">
              View all concepts <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                href={`/portfolio#${item.id}`}
                data-reveal
                className="group card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <PortfolioMockup item={item} />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">Sample concept</span>
                    <span className="text-muted">{item.category}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold group-hover:text-brand-700">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[15px] text-muted">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Business growth ---------------- */}
      <section className="section overflow-hidden bg-white" aria-labelledby="growth-heading">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Business growth"
              title={<span id="growth-heading">One joined-up strategy for sustainable growth</span>}
              intro="Most businesses don’t need more tools — they need the right pieces working together. We connect your search visibility, website and marketing so each one strengthens the others."
            />
            <ul className="mt-8 space-y-3" data-reveal>
              {[
                "A clear plan tied to your business goals",
                "Monthly reporting in plain English",
                "Flexible packages that grow with you",
                "One point of contact for all things digital",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-ink">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-500" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row" data-reveal>
              <ButtonLink href="/get-a-quote" size="lg">
                Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline" size="lg">
                About PASKX
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-50 to-cyan-400/10" aria-hidden="true" />
            <div className="relative space-y-4">
              {growthPillars.map((p, i) => (
                <Link
                  key={p.title}
                  href={p.href}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
                  className="group card flex items-start gap-5 p-6 transition hover:-translate-y-0.5 hover:shadow-lift sm:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-cyan-300">
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between">
                      <span className="font-display text-xl font-bold text-navy-900">
                        <span className="mr-2 text-brand-600">0{i + 1}</span>
                        {p.title}
                      </span>
                      <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block leading-relaxed text-muted">{p.text}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="section bg-surface" aria-labelledby="testimonials-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Client feedback"
            title={<span id="testimonials-heading">What our clients say</span>}
            intro="We only publish genuine, verified feedback from real clients. Reviews will be added here as projects are completed."
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section bg-white" aria-labelledby="faq-heading">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={<span id="faq-heading">Questions, answered</span>}
              intro="The things UK business owners most often ask us before getting started."
            />
            <ButtonLink href="/faq" variant="outline" className="mt-8">
              Read all FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <FAQAccordion faqs={homeFaqs} />
        </div>
      </section>
      <JsonLd data={faqSchema(homeFaqs)} />

      <CTASection />
    </>
  );
}
