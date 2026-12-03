import type { PortfolioItem } from "@/data/portfolio";

/** Stylised, illustrative mock-up for a portfolio concept (no real screenshots). */
export function PortfolioMockup({ item }: { item: PortfolioItem }) {
  const { from, to, accent } = item.theme;
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
      role="img"
      aria-label={`Illustrative mock-up: ${item.title}`}
    >
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute inset-x-6 top-6 bottom-0 overflow-hidden rounded-t-xl bg-white shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-slate-200" />
          <span className="h-2 w-2 rounded-full bg-slate-200" />
          <span className="h-2 w-2 rounded-full bg-slate-200" />
        </div>
        {item.layout === "website" && (
          <div className="p-4">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-14 rounded" style={{ background: from }} />
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-6 rounded bg-slate-200" />
                ))}
              </span>
            </div>
            <div className="mt-4 rounded-lg p-4" style={{ background: `${to}14` }}>
              <span className="block h-3 w-3/4 rounded" style={{ background: from }} />
              <span className="mt-2 block h-2 w-1/2 rounded bg-slate-300" />
              <span className="mt-3 inline-block h-4 w-16 rounded-full" style={{ background: to }} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-slate-100 p-2">
                  <span className="block h-4 w-4 rounded" style={{ background: accent }} />
                  <span className="mt-2 block h-1.5 w-full rounded bg-slate-200" />
                  <span className="mt-1 block h-1.5 w-2/3 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        )}
        {item.layout === "store" && (
          <div className="p-4">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-12 rounded" style={{ background: from }} />
              <span className="h-4 w-4 rounded-full" style={{ background: accent }} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i}>
                  <div className="aspect-[3/4] rounded-md" style={{ background: i % 2 ? `${to}22` : `${accent}55` }} />
                  <span className="mt-1.5 block h-1.5 w-full rounded bg-slate-200" />
                  <span className="mt-1 block h-1.5 w-1/3 rounded" style={{ background: to }} />
                </div>
              ))}
            </div>
          </div>
        )}
        {item.layout === "dashboard" && (
          <div className="grid grid-cols-3 gap-2 p-4">
            <div className="col-span-2 rounded-md border border-slate-100 p-3">
              <span className="block h-1.5 w-1/3 rounded bg-slate-300" />
              <div className="mt-3 flex h-20 items-end gap-1.5">
                {[30, 45, 40, 58, 52, 70, 66, 82].map((h, i) => (
                  <span key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i > 5 ? to : `${to}55` }} />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-slate-100 p-2">
                  <span className="block h-1.5 w-2/3 rounded bg-slate-200" />
                  <span className="mt-2 block h-2 w-1/2 rounded" style={{ background: accent }} />
                </div>
              ))}
            </div>
            <div className="col-span-3 rounded-md border border-slate-100 p-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2 py-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: to }} />
                  <span className="h-1.5 flex-1 rounded bg-slate-200" />
                  <span className="h-1.5 w-8 rounded" style={{ background: `${accent}` }} />
                </div>
              ))}
            </div>
          </div>
        )}
        {item.layout === "social" && (
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-full" style={{ background: `linear-gradient(135deg, ${to}, ${accent})` }} />
              <span className="space-y-1">
                <span className="block h-1.5 w-16 rounded bg-slate-300" />
                <span className="block h-1.5 w-10 rounded bg-slate-200" />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded"
                  style={{ background: [to, `${accent}aa`, from, `${accent}66`, `${to}88`, accent][i] }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
