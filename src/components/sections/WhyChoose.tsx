import { whyChoose } from "@/data/services";

export function WhyChooseGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {whyChoose.map((item, i) => (
        <div
          key={item.title}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-white/20 hover:bg-white/[0.07]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyan-400 text-white">
            <item.icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/65">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
