import "server-only";
import type { EnquiryPayload } from "./forms";
import { siteConfig } from "./site";

/**
 * Delivers form submissions. Supports two integrations, configured with
 * environment variables (see .env.example and README):
 *   1. Resend (RESEND_API_KEY + FORM_FROM_EMAIL [+ FORM_TO_EMAIL])
 *   2. Generic JSON webhook (FORM_WEBHOOK_URL)
 * If neither is configured, delivery reports "not_configured" and the API
 * returns an error, so visitors never see a false success message.
 */
export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const typeLabel: Record<EnquiryPayload["type"], string> = {
  contact: "Contact enquiry",
  quote: "Quote request",
  service: "Service enquiry",
};

function rows(data: EnquiryPayload) {
  return [
    ["Enquiry type", typeLabel[data.type]],
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Company", data.company],
    ["Website", data.website],
    ["Service", data.service],
    ["Package", data.package],
    ["Budget", data.budget],
    ["Timeline", data.timeline],
    ["Submitted from", data.source],
  ].filter(([, v]) => v) as [string, string][];
}

export function isDeliveryConfigured() {
  return Boolean(
    (process.env.RESEND_API_KEY && process.env.FORM_FROM_EMAIL) || process.env.FORM_WEBHOOK_URL,
  );
}

async function sendViaResend(data: EnquiryPayload) {
  const to = process.env.FORM_TO_EMAIL || siteConfig.email;
  const subjectBits = [typeLabel[data.type], data.package || data.service, data.name].filter(Boolean);
  const html = `
    <div style="font-family:Arial,sans-serif;color:#20283A">
      <h2 style="color:#101B35">New ${escapeHtml(typeLabel[data.type].toLowerCase())} — PASKX website</h2>
      <table cellpadding="8" style="border-collapse:collapse">
        ${rows(data)
          .map(
            ([k, v]) =>
              `<tr><td style="font-weight:bold;border-bottom:1px solid #eee">${escapeHtml(k)}</td><td style="border-bottom:1px solid #eee">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="color:#101B35">Message</h3>
      <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
      <p style="color:#5B6478;font-size:12px">The sender consented to be contacted about this enquiry.</p>
    </div>`;
  const text = `${rows(data)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nMessage:\n${data.message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.FORM_FROM_EMAIL,
      to: [to],
      reply_to: data.email,
      subject: subjectBits.join(" — "),
      html,
      text,
    }),
  });
  if (!res.ok) {
    console.error("Resend delivery failed", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

async function sendViaWebhook(data: EnquiryPayload) {
  const res = await fetch(process.env.FORM_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, company_url: undefined, submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) {
    console.error("Webhook delivery failed", res.status);
    return false;
  }
  return true;
}

export async function deliverEnquiry(data: EnquiryPayload): Promise<DeliveryResult> {
  const useResend = Boolean(process.env.RESEND_API_KEY && process.env.FORM_FROM_EMAIL);
  const useWebhook = Boolean(process.env.FORM_WEBHOOK_URL);
  if (!useResend && !useWebhook) return { ok: false, reason: "not_configured" };

  const results = await Promise.allSettled([
    useResend ? sendViaResend(data) : Promise.resolve(null),
    useWebhook ? sendViaWebhook(data) : Promise.resolve(null),
  ]);
  // Succeed if at least one configured channel accepted the submission.
  const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);
  return delivered ? { ok: true } : { ok: false, reason: "failed" };
}

/* ---------------- Newsletter ---------------- */

export function newsletterProvider() {
  const p = (process.env.NEWSLETTER_PROVIDER || "").toLowerCase();
  if (p === "mailchimp" && process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_AUDIENCE_ID)
    return "mailchimp" as const;
  if (p === "webhook" && process.env.NEWSLETTER_WEBHOOK_URL) return "webhook" as const;
  return null;
}

export async function subscribeNewsletter(
  email: string,
  source: string,
): Promise<{ ok: true; already?: boolean; doubleOptIn?: boolean } | { ok: false; reason: "not_configured" | "failed" }> {
  const provider = newsletterProvider();
  if (!provider) return { ok: false, reason: "not_configured" };

  if (provider === "mailchimp") {
    const key = process.env.MAILCHIMP_API_KEY!;
    const dc = key.split("-")[1];
    if (!dc) return { ok: false, reason: "not_configured" };
    const res = await fetch(
      `https://${dc}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`paskx:${key}`).toString("base64")}`,
          "Content-Type": "application/json",
        },
        // "pending" triggers Mailchimp's double opt-in confirmation email.
        body: JSON.stringify({ email_address: email, status: "pending", tags: ["website", source] }),
      },
    );
    if (res.ok) return { ok: true, doubleOptIn: true };
    const body = (await res.json().catch(() => ({}))) as { title?: string };
    if (body.title === "Member Exists") return { ok: true, already: true };
    console.error("Mailchimp subscribe failed", res.status, body);
    return { ok: false, reason: "failed" };
  }

  const res = await fetch(process.env.NEWSLETTER_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source, consent: true, timestamp: new Date().toISOString() }),
  });
  return res.ok ? { ok: true } : { ok: false, reason: "failed" };
}
