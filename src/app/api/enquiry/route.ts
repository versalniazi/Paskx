import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryPayload } from "@/lib/forms";
import { deliverEnquiry } from "@/lib/delivery";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);
  if (!data) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: errors },
      { status: 422 },
    );
  }

  // Honeypot: bots fill hidden fields. Respond as accepted without sending.
  if (data.company_url) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!rateLimit(`enquiry:${clientIp(request.headers)}`)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later or email us directly." },
      { status: 429 },
    );
  }

  const result = await deliverEnquiry(data);
  if (!result.ok) {
    const error =
      result.reason === "not_configured"
        ? `Online forms are not yet connected. Please email us at ${siteConfig.email} and we will reply ${siteConfig.responseTime}.`
        : `Sorry, we could not send your message. Please try again or email us at ${siteConfig.email}.`;
    return NextResponse.json(
      { ok: false, error, reason: result.reason },
      { status: result.reason === "not_configured" ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
