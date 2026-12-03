import { cn } from "@/lib/cn";

export function ProcessSteps({
  steps,
  tone = "light",
}: {
  steps: { title: string; description: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div
        className={cn(
          "pointer-events-none absolute top-7 right-[12%] left-[12%] hidden h-px lg:block",
          dark ? "bg-white/15" : "bg-gradient-to-r from-brand-200 via-cyan-300 to-brand-200",
        )}
        aria-hidden="true"
      />
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
          className="relative text-center lg:px-2"
        >
          <span
            className={cn(
              "relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-bold",
              dark
                ? "border border-white/15 bg-navy-800 text-cyan-300"
                : "bg-white text-brand-600 shadow-card ring-1 ring-line",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-5 text-lg font-bold", dark && "text-white")}>{step.title}</h3>
          <p className={cn("mt-2 text-[15px] leading-relaxed", dark ? "text-white/65" : "text-muted")}>
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
