import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_SUBMISSION_AGE_MS = 2000;
const MAX_TOKEN_AGE_MS = 6 * 60 * 60 * 1000;

const submissionHistory = new Map<string, number[]>();

const ALLOWED_SERVICES = new Set([
  "seo",
  "social-media-marketing",
  "google-and-meta-ads",
  "content-marketing",
  "email-marketing",
  "website-design-and-landing-pages",
  "foundation",
  "growth-direction",
  "full-funnel-partnership",
  "general",
]);

function getSigningSecret(): string {
  const configured = process.env.CONTACT_FORM_SECRET?.trim();
  if (configured) {
    return configured;
  }
  return crypto
    .createHash("sha256")
    .update(`${BRAND.domain}:${CONTACT_CONFIG.email}:form-guard`)
    .digest("hex");
}

function createFormToken(timestamp: number): string {
  const payload = String(timestamp);
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verifyFormToken(
  token: unknown
): { valid: true } | { valid: false; reason: string } {
  if (typeof token !== "string" || !token.includes(".")) {
    return { valid: false, reason: "Missing verification token. Please reload the page and try again." };
  }
  const [tsRaw, sig] = token.split(".");
  if (!tsRaw || !sig || !/^\d+$/.test(tsRaw)) {
    return { valid: false, reason: "Invalid verification token. Please reload and try again." };
  }
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(tsRaw)
    .digest("hex");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return { valid: false, reason: "Verification check failed. Please reload and try again." };
  }

  const issuedAt = Number(tsRaw);
  const ageMs = Date.now() - issuedAt;
  if (ageMs < MIN_SUBMISSION_AGE_MS) {
    return {
      valid: false,
      reason: "Submission arrived too quickly. Please wait a moment and submit again.",
    };
  }
  if (ageMs > MAX_TOKEN_AGE_MS) {
    return {
      valid: false,
      reason: "Your form session expired. Please refresh the page and send again.",
    };
  }
  return { valid: true };
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionHistory.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionHistory.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissionHistory.set(ip, recent);
  return false;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export async function GET() {
  return NextResponse.json(
    {
      token: createFormToken(Date.now()),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot trap
  const honeypot = typeof body.companyWebsite === "string" ? body.companyWebsite.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  const tokenCheck = verifyFormToken(body.formToken);
  if (!tokenCheck.valid) {
    return NextResponse.json(
      { ok: false, error: tokenCheck.reason },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests in a short window. Please wait a few minutes or email ${CONTACT_CONFIG.email} directly.`,
      },
      { status: 429 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2 to 100 characters)." },
      { status: 400 }
    );
  }
  if (!isValidEmail(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (businessName.length < 2 || businessName.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your business name (2 to 120 characters)." },
      { status: 400 }
    );
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid service or option." },
      { status: 400 }
    );
  }
  if (message.length < 15 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please write a brief message between 15 and 3000 characters.",
      },
      { status: 400 }
    );
  }

  const urlMatches = message.match(/https?:\/\//gi) || [];
  if (urlMatches.length > 4 || message.includes("\u0000")) {
    return NextResponse.json(
      {
        ok: false,
        error: `Message flagged by spam filters. Please shorten links or email ${CONTACT_CONFIG.email} directly.`,
      },
      { status: 400 }
    );
  }

  const destinationEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_CONFIG.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!resendApiKey && !webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        notConfigured: true,
        error: `Email delivery is not configured on this server yet. Please write to ${destinationEmail} directly while environment keys are being added.`,
      },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toISOString();

  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      `${BRAND.name} <noreply@${BRAND.domain}>`;

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [destinationEmail],
          reply_to: email,
          subject: `[${BRAND.name} Inquiry] ${businessName} — ${service}`,
          text: [
            `New inquiry received via ${BRAND.domain}`,
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Business: ${businessName}`,
            `Service: ${service}`,
            `Submitted: ${submittedAt}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `We could not deliver your message right now. Please email ${destinationEmail} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: `Your message has been delivered to ${destinationEmail}. We reply within one business day.`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Delivery request failed. Please email ${destinationEmail} directly.`,
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (webhookSecret) {
      headers.Authorization = `Bearer ${webhookSecret}`;
    }

    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          destinationEmail,
          name,
          email,
          businessName,
          service,
          message,
          submittedAt,
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `We could not deliver your message right now. Please email ${destinationEmail} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: `Your message has been delivered to ${destinationEmail}. We reply within one business day.`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Delivery request failed. Please email ${destinationEmail} directly.`,
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      error: `Delivery failed. Please email ${destinationEmail} directly.`,
    },
    { status: 500 }
  );
}
