import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "dark",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && <span className={tone === "dark" ? "eyebrow" : "eyebrow-dark"}>{eyebrow}</span>}
      <Tag
        className={cn(
          "mt-4 text-3xl font-bold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            tone === "dark" ? "text-muted" : "text-white/70",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
