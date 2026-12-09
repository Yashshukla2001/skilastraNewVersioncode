import { NextResponse } from "next/server";
import { sanitize, summarise, validate } from "@/lib/enquiry";

/**
 * POST /api/enquiry
 * Validates, applies light spam protection, and forwards the enquiry to
 * ENQUIRY_WEBHOOK_URL. If no destination is configured it returns 503 with
 * `configured: false` so the UI can tell the visitor the truth and offer a
 * direct channel instead. It never reports success unless the destination
 * accepted the enquiry.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: "Too many enquiries from this connection. Try again in a few minutes." },
      { status: 429 },
    );
  }

  const payload = sanitize(raw);

  // Spam protection: honeypot + minimum time on form
  if (payload.website) return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });
  if (!payload.startedAt || Date.now() - payload.startedAt < 2500) {
    return NextResponse.json(
      { ok: false, error: "too_fast", message: "That was quick — please check your details and submit again." },
      { status: 400 },
    );
  }

  const errors = validate(payload);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: false, configured: false, error: "not_configured" }, { status: 503 });
  }

  const { website: _hp, startedAt: _t, ...clean } = payload;
  void _hp;
  void _t;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Enquiry-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({ ...clean, summary: summarise(payload), receivedAt: new Date().toISOString(), source: "skilastra-website" }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[enquiry] forward failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ configured: Boolean(process.env.ENQUIRY_WEBHOOK_URL) });
}
