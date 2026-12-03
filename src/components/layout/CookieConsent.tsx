"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OPEN_SETTINGS_EVENT, readConsent, writeConsent } from "@/lib/consent";
import { cn } from "@/lib/cn";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    // Defer to avoid a synchronous state update during the effect.
    const t = setTimeout(() => {
      if (!existing) setVisible(true);
      else {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
      }
    }, 400);
    const open = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => {
      clearTimeout(t);
      window.removeEventListener(OPEN_SETTINGS_EVENT, open);
    };
  }, []);

  const save = (choice: { analytics: boolean; marketing: boolean }) => {
    writeConsent(choice);
    setVisible(false);
    setShowPrefs(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md"
    >
      <div className="card animate-fade-up p-6 shadow-lift">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Cookie className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="cookie-title" className="text-lg font-bold">
              Your cookie choices
            </h2>
          </div>
          <button
            type="button"
            onClick={() => save({ analytics: false, marketing: false })}
            aria-label="Reject optional cookies and close"
            className="rounded-full p-1 text-muted hover:bg-surface hover:text-navy-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We use essential cookies to make this site work. With your permission, we would also like
          to use analytics cookies to understand how the site is used. Read our{" "}
          <Link href="/cookie-policy" className="font-medium text-brand-600 underline underline-offset-2">
            Cookie Policy
          </Link>
          .
        </p>

        {showPrefs && (
          <fieldset className="mt-4 space-y-3 rounded-xl bg-surface p-4">
            <legend className="sr-only">Cookie preferences</legend>
            <Toggle label="Strictly necessary" description="Required for the site to work." checked disabled />
            <Toggle
              label="Analytics"
              description="Anonymous usage statistics (Google Analytics)."
              checked={analytics}
              onChange={setAnalytics}
            />
            <Toggle
              label="Marketing"
              description="Measure the effectiveness of our advertising."
              checked={marketing}
              onChange={setMarketing}
            />
          </fieldset>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {showPrefs ? (
            <Button size="sm" onClick={() => save({ analytics, marketing })} className="flex-1">
              Save preferences
            </Button>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setShowPrefs(true)} className="flex-1">
              Manage
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={() => save({ analytics: false, marketing: false })} className="flex-1">
            Reject all
          </Button>
          <Button size="sm" onClick={() => save({ analytics: true, marketing: true })} className="flex-1">
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={cn("flex items-start justify-between gap-4", disabled ? "cursor-default" : "cursor-pointer")}>
      <span>
        <span className="block text-sm font-semibold text-navy-900">{label}</span>
        <span className="block text-xs text-muted">{description}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span
        aria-hidden="true"
        className={cn(
          "relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100",
          checked ? "bg-brand-600" : "bg-slate-300",
          disabled && "opacity-60",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-5",
          )}
        />
      </span>
    </label>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
