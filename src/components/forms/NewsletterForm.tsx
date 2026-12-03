"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Status = { state: "idle" | "loading" | "success" | "error"; message?: string };

export function NewsletterForm({ source = "footer", tone = "dark" }: { source?: string; tone?: "dark" | "light" }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const id = useId();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
          consent: fd.get("consent") === "on",
          hp: fd.get("hp"),
          source,
        }),
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (res.ok && json.ok) {
        setStatus({ state: "success", message: json.message });
        form.reset();
      } else {
        setStatus({ state: "error", message: json.error || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <p role="status" className="flex items-start gap-2 text-sm text-cyan-300">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {status.message}
      </p>
    );
  }

  const light = tone === "light";
  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${id}-status`}>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={cn(
          "flex items-center rounded-full border p-1 pl-4 transition focus-within:ring-4",
          light
            ? "border-line bg-white focus-within:ring-brand-100"
            : "border-white/15 bg-white/5 focus-within:border-white/30 focus-within:ring-white/10",
        )}
      >
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className={cn(
            "min-w-0 flex-1 bg-transparent py-2 text-sm outline-none",
            light ? "text-ink placeholder:text-slate-400" : "text-white placeholder:text-white/40",
          )}
        />
        <button
          type="submit"
          disabled={status.state === "loading"}
          aria-label="Subscribe to newsletter"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition hover:bg-brand-500 disabled:opacity-60"
        >
          {status.state === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={cn("mt-3 flex items-start gap-2 text-xs", light ? "text-muted" : "text-white/55")}>
        <input type="checkbox" name="consent" required className="mt-0.5 accent-brand-600" />
        <span>
          I agree to receive occasional marketing emails from PASKX. Unsubscribe any time. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <p
        id={`${id}-status`}
        role={status.state === "error" ? "alert" : undefined}
        className={cn("mt-2 min-h-[1rem] text-xs", status.state === "error" ? "text-red-300" : "")}
      >
        {status.state === "error" ? status.message : ""}
      </p>
    </form>
  );
}
