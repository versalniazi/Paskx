import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-9 w-9 shrink-0", className)}>
      <defs>
        <linearGradient id="paskx-mark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2864F0" />
          <stop offset="1" stopColor="#28C7D9" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#paskx-mark)" />
      <path
        d="M13 29V11h8.2c4 0 6.6 2.4 6.6 5.9 0 3.6-2.6 6-6.6 6H17.4"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 25.5l4 3.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="PASKX LIMITED — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[-6deg]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold tracking-[0.08em]",
            tone === "dark" ? "text-navy-900" : "text-white",
          )}
        >
          PASKX
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.6rem] font-semibold tracking-[0.42em]",
            tone === "dark" ? "text-muted" : "text-white/60",
          )}
        >
          LIMITED
        </span>
      </span>
    </Link>
  );
}
