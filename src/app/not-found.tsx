import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const helpful = [
  { label: "Our Services", href: "/services" },
  { label: "Packages & Pricing", href: "/packages" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" aria-hidden="true" />
      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-gradient-light font-display text-8xl font-extrabold sm:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">This page has moved on</h1>
        <p className="mt-4 max-w-lg text-lg text-white/70">
          The page you are looking for doesn&apos;t exist or may have been moved. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            <Home className="h-4 w-4" aria-hidden="true" /> Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" size="lg">
            Contact us
          </ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
          {helpful.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex items-center gap-1 text-white/70 hover:text-white">
                {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
