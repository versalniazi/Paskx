import { ArrowRight, Check, Clock, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice, type ServicePackage } from "@/data/packages";
import { cn } from "@/lib/cn";

const billingBadge: Record<ServicePackage["billing"], string> = {
  monthly: "Monthly subscription",
  "one-time": "One-time project",
  from: "Custom project",
};

export function PackageCard({
  pkg,
  showDetails = true,
  headingLevel = "h3",
}: {
  pkg: ServicePackage;
  showDetails?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const featured = pkg.popular;
  return (
    <article
      id={pkg.id}
      data-reveal
      className={cn(
        "relative flex h-full flex-col rounded-3xl border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        featured ? "border-brand-600 shadow-lift ring-1 ring-brand-600" : "border-line shadow-card",
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-brand-600 to-cyan-400 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
          Most popular
        </span>
      )}
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase",
            pkg.billing === "monthly" ? "bg-cyan-400/10 text-cyan-500" : "bg-brand-50 text-brand-700",
          )}
        >
          {billingBadge[pkg.billing]}
        </span>
        <span className="text-xs font-medium text-muted">Package {pkg.number}</span>
      </div>
      <Heading className="mt-5 text-xl font-bold">{pkg.name}</Heading>
      <p className="mt-2 min-h-[3rem] text-[15px] leading-relaxed text-muted">{pkg.summary}</p>

      <div className="mt-6 flex items-end gap-2">
        {pkg.billing === "from" && <span className="mb-1.5 text-sm font-medium text-muted">from</span>}
        <span className="font-display text-[2.6rem] leading-none font-extrabold text-navy-900">
          {formatPrice(pkg)}
        </span>
        <span className="mb-1 text-sm font-medium text-muted">
          {pkg.billing === "monthly" ? "/month" : pkg.billing === "one-time" ? "one-time" : ""}
        </span>
      </div>
      <p className="mt-2 text-xs text-muted">
        {pkg.priceNote ??
          (pkg.billing === "monthly"
            ? "Billed monthly · 3-month minimum term"
            : pkg.billing === "one-time"
              ? "Fixed project price"
              : "Final price agreed before work starts")}
      </p>

      <ul className="mt-6 space-y-3 border-t border-line pt-6">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[15px]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      {showDetails && (
        <div className="mt-6 space-y-3 rounded-2xl bg-surface p-4 text-sm">
          <p className="flex items-start gap-2 text-ink">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>
              <span className="font-semibold">Turnaround: </span>
              {pkg.turnaround}
            </span>
          </p>
          <div className="flex items-start gap-2 text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <ul className="space-y-1">
              {pkg.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="mt-auto pt-7">
        <p className="mb-3 text-xs text-muted">
          <span className="font-semibold text-ink">Best for:</span> {pkg.bestFor}
        </p>
        <ButtonLink
          href={`/get-a-quote?package=${pkg.id}`}
          variant={featured ? "primary" : "secondary"}
          className="w-full"
          aria-label={`Get started with the ${pkg.name} package`}
        >
          Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>
    </article>
  );
}
