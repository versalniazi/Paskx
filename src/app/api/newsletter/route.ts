import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/forms";
import { subscribeNewsletter } from "@/lib/delivery";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean; source?: string; hp?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const email = (body.email || "").trim().slice(0, 200);
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { ok: false, error: "Please agree to receive our newsletter." },
      { status: 422 },
    );
  }
  if (body.hp) return NextResponse.json({ ok: true });
  if (!rateLimit(`newsletter:${clientIp(request.headers)}`, 5)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please try later." }, { status: 429 });
  }

  const result = await subscribeNewsletter(email, (body.source || "website").slice(0, 60));
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        reason: result.reason,
        error:
          result.reason === "not_configured"
            ? "Newsletter sign-up is not available yet. Please check back soon."
            : "Sorry, we could not subscribe you right now. Please try again later.",
      },
      { status: result.reason === "not_configured" ? 503 : 502 },
    );
  }
  return NextResponse.json({
    ok: true,
    message: result.already
      ? "You're already subscribed — thank you!"
      : result.doubleOptIn
        ? "Thanks! Please check your inbox to confirm your subscription."
        : "Thanks for subscribing!",
  });
}
