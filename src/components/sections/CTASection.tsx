import { ArrowRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";

export function CTASection({
  title = "Let’s build your next stage of growth.",
  intro = "Book a free, no-obligation consultation. We’ll review your current online presence and recommend clear next steps — with transparent pricing.",
}: {
  title?: string;
  intro?: string;
}) {
  const wa = whatsappLink();
  return (
    <section className="section bg-white">
      <div className="container-page">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center text-white sm:px-12 lg:py-20"
        >
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/40 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow-dark">Free consultation</span>
            <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-white/70">{intro}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/get-a-quote" size="lg">
                Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
                </a>
              ) : (
                <ButtonLink href="/contact" variant="outline-light" size="lg">
                  Contact us
                </ButtonLink>
              )}
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
