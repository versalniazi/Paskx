import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  breadcrumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-[100px]" aria-hidden="true" />
      <div className={cn("container-page relative py-16 sm:py-20 lg:py-24", Boolean(aside) && "grid items-center gap-12 lg:grid-cols-2")}>
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow-dark mt-8 animate-fade-up">{eyebrow}</span>
          <h1 className="mt-5 max-w-3xl animate-fade-up text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/70 [animation-delay:80ms]">
            {intro}
          </p>
          {children && <div className="mt-9 animate-fade-up [animation-delay:160ms]">{children}</div>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:200ms]">{aside}</div>}
      </div>
    </section>
  );
}
