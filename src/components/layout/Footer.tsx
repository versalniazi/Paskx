import Link from "next/link";
import { Mail, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";
import { footerNav } from "@/lib/navigation";
import { siteConfig, whatsappLink } from "@/lib/site";

export function Footer() {
  const wa = whatsappLink();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm leading-relaxed text-white/65">
              Digital marketing, SEO and website development for UK businesses that want to grow
              with clarity and confidence.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                    <WhatsAppIcon className="h-4 w-4 text-cyan-400" />
                    Chat on WhatsApp
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                {siteConfig.hours}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                Serving businesses across the United Kingdom
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            {[
              { title: "Services", links: footerNav.services },
              { title: "Company", links: footerNav.company },
              { title: "Legal", links: footerNav.legal },
            ].map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-white/65 transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Growth insights
            </h2>
            <p className="mt-4 mb-4 text-sm leading-relaxed text-white/65">
              Practical marketing, SEO and website tips for UK businesses. No spam — just useful
              advice, occasionally.
            </p>
            <NewsletterForm source="footer" />
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex sm:items-center sm:justify-between">
          <p className="font-display text-lg font-semibold">Ready to move your business forward?</p>
          <Link
            href="/get-a-quote"
            className="mt-4 inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-white sm:mt-0"
          >
            Request your free quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved. Director: {siteConfig.director}.
            {siteConfig.companyNumber && (
              <> Registered in England &amp; Wales, company no. {siteConfig.companyNumber}.</>
            )}
            {siteConfig.registeredOffice && <> Registered office: {siteConfig.registeredOffice}.</>}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookies</Link>
            <CookieSettingsButton className="hover:text-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}
