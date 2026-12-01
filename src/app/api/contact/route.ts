import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  // Honeypot: hidden field that real users never fill in.
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MAX_BODY_CHARS = 10_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// Best-effort in-memory limiter. On serverless hosts each instance keeps its own
// counter, so this slows down casual abuse but is not a hard global limit.
const requestLog = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(key, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(key, recent);

  // Keep the map from growing without bound.
  if (requestLog.size > 500) {
    for (const [storedKey, timestamps] of requestLog) {
      if (timestamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(storedKey);
      }
    }
  }

  return false;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

// Browsers always send an Origin header on POST. Reject it only when it is present
// and points at a different host, so curl/health checks without Origin still work.
function isCrossOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  if (isCrossOrigin(request)) {
    return NextResponse.json(
      { ok: false, message: "Cross-origin requests are not allowed." },
      { status: 403 }
    );
  }

  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { ok: false, message: "Too many messages sent recently. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000) } }
    );
  }

  let body: ContactBody;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) {
      return NextResponse.json(
        { ok: false, message: "Request payload is too large." },
        { status: 413 }
      );
    }
    body = JSON.parse(raw) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot tripped: respond as if the message was handled, but do nothing with it.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: false, reason: "no_mail_service" });
  }

  const name = typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const email = typeof body.email === "string" ? sanitizeHeaderValue(body.email) : "";
  const subject = typeof body.subject === "string" ? sanitizeHeaderValue(body.subject) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2 to 100 characters).";
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 160) {
    errors.subject = "Please add a short subject (3 to 160 characters).";
  }
  if (message.length < 15 || message.length > 3000) {
    errors.message = "Please include 15 to 3000 characters in your message.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors, message: "Validation failed. Please review the form fields." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>",
          to: [PROFILE.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: "Configured email provider failed to deliver the message.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true });
    } catch {
      return NextResponse.json(
        { ok: false, message: "Unable to contact configured email provider." },
        { status: 502 }
      );
    }
  }

  // Honest response: validation succeeded, no email service configured.
  return NextResponse.json({
    ok: true,
    delivered: false,
    reason: "no_mail_service",
  });
}
