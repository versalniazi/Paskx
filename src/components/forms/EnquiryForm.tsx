"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  budgetOptions,
  serviceOptions,
  timelineOptions,
  validateEnquiry,
  type EnquiryPayload,
  type EnquiryType,
  type FieldErrors,
} from "@/lib/forms";
import { getPackage, packageCategories, packages, formatPrice, billingLabel } from "@/data/packages";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string; notConfigured?: boolean };

type Props = {
  type: EnquiryType;
  source: string;
  defaultService?: string;
  defaultPackage?: string;
  /** Read ?package= and ?service= from the URL (wrap in <Suspense>). */
  readQuery?: boolean;
  submitLabel?: string;
  compact?: boolean;
};

export function EnquiryForm(props: Props) {
  if (props.readQuery) return <EnquiryFormWithQuery {...props} />;
  return <EnquiryFormInner {...props} />;
}

function EnquiryFormWithQuery(props: Props) {
  const params = useSearchParams();
  const pkg = getPackage(params.get("package"));
  const service = params.get("service") || undefined;
  return (
    <EnquiryFormInner
      {...props}
      defaultPackage={pkg?.id ?? props.defaultPackage}
      defaultService={service && serviceOptions.includes(service) ? service : props.defaultService}
    />
  );
}

function Field({
  id,
  label,
  error,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label} {required ? <span className="text-brand-600" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

function EnquiryFormInner({
  type,
  source,
  defaultService,
  defaultPackage,
  submitLabel,
  compact,
}: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [selectedPackage, setSelectedPackage] = useState(defaultPackage ?? "");
  const [lastPayload, setLastPayload] = useState<EnquiryPayload | null>(null);

  const id = (name: string) => `${uid}-${name}`;
  const errProps = (name: keyof FieldErrors) =>
    errors[name]
      ? { "aria-invalid": true as const, "aria-describedby": `${id(name)}-error` }
      : {};

  const chosen = getPackage(selectedPackage);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => (fd.get(k) as string | null) ?? "";
    const pkg = getPackage(get("package"));
    const payload: Partial<EnquiryPayload> = {
      type,
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      company: get("company"),
      website: get("website"),
      service: get("service"),
      package: pkg ? `${pkg.name} (${formatPrice(pkg)} ${billingLabel(pkg.billing)})` : "",
      budget: get("budget"),
      timeline: get("timeline"),
      message: get("message"),
      consent: fd.get("consent") === "on",
      company_url: get("company_url"),
      source,
    };

    const { errors: v } = validateEnquiry(payload);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus({ state: "idle" });
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    setLastPayload(payload as EnquiryPayload);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        reason?: string;
        fieldErrors?: FieldErrors;
      };
      if (res.ok && json.ok) {
        setStatus({ state: "success" });
        formRef.current?.reset();
        return;
      }
      if (json.fieldErrors) setErrors(json.fieldErrors);
      setStatus({
        state: "error",
        message: json.error || "Something went wrong. Please try again.",
        notConfigured: json.reason === "not_configured",
      });
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Please check your connection and try again.",
      });
    }
  }

  const mailtoFallback = () => {
    const p = lastPayload;
    const subject = `${type === "quote" ? "Quote request" : "Enquiry"}${p?.package ? ` — ${p.package}` : ""}`;
    const body = p
      ? [
          `Name: ${p.name}`,
          `Email: ${p.email}`,
          p.phone && `Phone: ${p.phone}`,
          p.company && `Company: ${p.company}`,
          p.website && `Website: ${p.website}`,
          p.service && `Service: ${p.service}`,
          p.package && `Package: ${p.package}`,
          p.budget && `Budget: ${p.budget}`,
          p.timeline && `Timeline: ${p.timeline}`,
          "",
          p.message,
        ]
          .filter((l) => l !== undefined && l !== "")
          .join("\n")
      : "";
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold">Thank you — your message has been sent.</h3>
        <p className="mt-2 text-muted">
          We&apos;ve received your {type === "quote" ? "quote request" : "enquiry"} and will reply{" "}
          {siteConfig.responseTime}. Please check your spam folder if you don&apos;t hear from us.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  const showQuoteFields = type === "quote";
  const submitting = status.state === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={submitting}>
      <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input id={id("name")} name="name" type="text" autoComplete="name" className="form-input" required {...errProps("name")} />
        </Field>
        <Field id={id("email")} label="Email address" required error={errors.email}>
          <input id={id("email")} name="email" type="email" autoComplete="email" className="form-input" required {...errProps("email")} />
        </Field>
        <Field id={id("phone")} label="Phone number">
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" className="form-input" />
        </Field>
        <Field id={id("company")} label="Business name">
          <input id={id("company")} name="company" type="text" autoComplete="organization" className="form-input" />
        </Field>
      </div>

      {!compact && (
        <Field id={id("website")} label="Current website" hint="If you have one — e.g. www.yourbusiness.co.uk">
          <input id={id("website")} name="website" type="text" inputMode="url" autoComplete="url" className="form-input" />
        </Field>
      )}

      {showQuoteFields && (
        <div>
          <Field
            id={id("package")}
            label="Package"
            hint="Choose a package, or leave as ‘custom quote’ and tell us what you need."
          >
            <select
              id={id("package")}
              name="package"
              className="form-input"
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
            >
              <option value="">Custom quote / not sure yet</option>
              {packageCategories.map((cat) => (
                <optgroup key={cat.id} label={cat.label}>
                  {packages
                    .filter((p) => p.category === cat.id)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {p.billing === "from" ? "from " : ""}
                        {formatPrice(p)}
                        {p.billing === "monthly" ? "/month" : p.billing === "one-time" ? " one-time" : ""}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </Field>
          {chosen && (
            <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm">
              <p className="font-semibold text-navy-900">
                {chosen.name}: {chosen.billing === "from" ? "from " : ""}
                {formatPrice(chosen)} {billingLabel(chosen.billing)}
              </p>
              <p className="mt-1 text-muted">{chosen.features.slice(0, 4).join(" · ")}</p>
              <Link href={`/packages#${chosen.id}`} className="mt-1 inline-block font-medium text-brand-700 underline underline-offset-2">
                View full package details
              </Link>
            </div>
          )}
        </div>
      )}

      <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
        <Field
          id={id("service")}
          label="Service you're interested in"
          required={showQuoteFields && !chosen}
          error={errors.service}
        >
          <select id={id("service")} name="service" className="form-input" defaultValue={defaultService ?? ""} {...errProps("service")}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        {showQuoteFields ? (
          <Field id={id("budget")} label="Approximate budget">
            <select id={id("budget")} name="budget" className="form-input" defaultValue="">
              <option value="">Select a budget range</option>
              {budgetOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          !compact && (
            <Field id={id("timeline")} label="When would you like to start?">
              <select id={id("timeline")} name="timeline" className="form-input" defaultValue="">
                <option value="">Select a timeframe</option>
                {timelineOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
          )
        )}
      </div>

      {showQuoteFields && (
        <Field id={id("timeline")} label="When would you like to start?">
          <select id={id("timeline")} name="timeline" className="form-input" defaultValue="">
            <option value="">Select a timeframe</option>
            {timelineOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field id={id("message")} label={showQuoteFields ? "Project details" : "Your message"} required error={errors.message}>
        <textarea
          id={id("message")}
          name="message"
          rows={compact ? 4 : 5}
          className="form-input resize-y"
          placeholder={
            showQuoteFields
              ? "Tell us about your business, your goals and anything specific you need…"
              : "How can we help?"
          }
          required
          {...errProps("message")}
        />
      </Field>

      {/* Honeypot field — hidden from people, often filled by bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("company_url")}>Leave this field empty</label>
        <input id={id("company_url")} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-brand-600"
            {...errProps("consent")}
          />
          <span>
            I agree to PASKX LIMITED storing my details to respond to this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="font-medium text-brand-700 underline underline-offset-2">
              Privacy Policy
            </Link>
            . <span className="text-brand-600" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id={`${id("consent")}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {errors.consent}
          </p>
        )}
      </div>

      {status.state === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
          <a
            href={mailtoFallback()}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-red-900 underline underline-offset-2"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {status.notConfigured ? "Send your message by email instead" : "Email us your message instead"}
          </a>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              {submitLabel ?? (showQuoteFields ? "Request my free quote" : "Send message")}
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-xs text-muted">We reply {siteConfig.responseTime}. No spam, ever.</p>
      </div>
    </form>
  );
}
