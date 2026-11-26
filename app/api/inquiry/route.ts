import { NextResponse } from "next/server";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * Receives event inquiries and contact messages.
 *
 * Delivery is NOT simulated. Set INQUIRY_WEBHOOK_URL (e.g. a CRM, Zapier/Make hook,
 * or email-service endpoint) to forward submissions as JSON. Without it the route
 * validates the payload and replies 503 so the UI can tell the visitor honestly
 * that online delivery is not yet connected.
 */
export async function POST(request: Request) {
  let body: Inquiry;
  try {
    body = (await request.json()) as Inquiry;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body?.kind !== "event" && body?.kind !== "contact") {
    return NextResponse.json({ ok: false, error: "Unknown submission type." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Accept silently, deliver nothing.
  if (body.website) return NextResponse.json({ ok: true, delivered: false, reference: null });

  const errors = validateInquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const reference = `KCC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const webhook = process.env.INQUIRY_WEBHOOK_URL;

  if (!webhook) {
    return NextResponse.json(
      { ok: false, delivered: false, notConfigured: true, error: "Online delivery is not yet connected." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, receivedAt: new Date().toISOString(), ...body, website: undefined }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[inquiry] delivery failed", err);
    return NextResponse.json({ ok: false, delivered: false, error: "We could not deliver your message. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true, reference });
}
