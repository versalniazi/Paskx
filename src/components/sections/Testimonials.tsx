import { MessageSquareQuote, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

/**
 * Shows real testimonials from src/data/testimonials.ts. While none have been
 * added, clearly labelled placeholder slots are shown — never invented reviews.
 */
export function Testimonials() {
  if (testimonials.length > 0) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name + t.company} data-reveal className="card flex h-full flex-col p-7">
            <Quote className="h-8 w-8 text-brand-200" aria-hidden="true" />
            <blockquote className="mt-4 flex-1 leading-relaxed text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-6 border-t border-line pt-5">
              <p className="font-semibold text-navy-900">{t.name}</p>
              <p className="text-sm text-muted">
                {t.role}, {t.company}
                {t.service ? ` · ${t.service}` : ""}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${n * 80}ms` }}
          className="flex h-full flex-col rounded-2xl border-2 border-dashed border-line bg-white/60 p-7"
        >
          <div className="flex items-center justify-between">
            <MessageSquareQuote className="h-8 w-8 text-brand-200" aria-hidden="true" />
            <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold tracking-wide text-muted uppercase">
              Placeholder
            </span>
          </div>
          <p className="mt-5 flex-1 leading-relaxed text-muted italic">
            Client testimonial slot {n}. Genuine reviews from PASKX clients will appear here once
            they have been received and approved for publication.
          </p>
          <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span className="h-10 w-10 rounded-full bg-surface" aria-hidden="true" />
            <div className="space-y-1.5" aria-hidden="true">
              <span className="block h-2 w-24 rounded bg-line" />
              <span className="block h-2 w-16 rounded bg-line" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
