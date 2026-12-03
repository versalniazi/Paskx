import { BarChart3, Globe, MousePointerClick, Search, Smartphone, TrendingUp } from "lucide-react";

/**
 * Illustrative product-style visual for the homepage hero. Figures shown are
 * clearly sample interface data, not client results.
 */
export function HeroVisual() {
  const bars = [38, 52, 45, 63, 58, 74, 69, 88];
  return (
    <div className="relative mx-auto w-full max-w-xl" role="img" aria-label="Illustration of a website, SEO and marketing performance dashboard">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-brand-600/25 blur-[90px]" aria-hidden="true" />

      {/* Browser window */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-800/80 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 flex flex-1 items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/50">
            <Globe className="h-3 w-3" aria-hidden="true" /> yourbusiness.co.uk
          </span>
        </div>
        <div className="grid grid-cols-5 gap-4 p-5">
          <div className="col-span-3 space-y-4">
            <div className="rounded-xl bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/60">Organic visibility</p>
                <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">Sample</span>
              </div>
              <div className="mt-4 flex h-28 items-end gap-2">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-cyan-400"
                    style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Search, label: "Keywords tracked" },
                { icon: MousePointerClick, label: "Campaigns live" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-xl bg-white/5 p-3">
                  <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <p className="mt-2 text-[11px] text-white/55">{label}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10">
                    <div className="h-1.5 w-2/3 rounded-full bg-cyan-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-2 space-y-3">
            {["Technical SEO", "Page speed", "Mobile UX", "Content"].map((label, i) => (
              <div key={label} className="rounded-xl bg-white/5 p-3">
                <div className="flex items-center justify-between text-[11px] text-white/60">
                  <span>{label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10">
                  <div className="h-1.5 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400" style={{ width: `${92 - i * 9}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute -bottom-8 -left-4 hidden animate-float rounded-2xl border border-white/10 bg-white p-4 shadow-lift sm:block">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-muted">Growth plan</p>
            <p className="font-display text-sm font-bold text-navy-900">Strategy → Results</p>
          </div>
        </div>
      </div>
      <div className="absolute -top-6 -right-3 hidden animate-float rounded-2xl border border-white/10 bg-white p-4 shadow-lift [animation-delay:1.5s] sm:block">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-muted">Responsive</p>
            <p className="font-display text-sm font-bold text-navy-900">Every device</p>
          </div>
        </div>
      </div>
      <div className="absolute right-6 -bottom-10 hidden animate-float rounded-2xl border border-white/10 bg-navy-900 px-4 py-3 shadow-lift [animation-delay:3s] lg:block">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <BarChart3 className="h-4 w-4 text-cyan-300" aria-hidden="true" /> Monthly reporting
        </div>
      </div>
    </div>
  );
}
