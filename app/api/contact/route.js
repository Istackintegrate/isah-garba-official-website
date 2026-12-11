import { NextResponse } from "next/server";
import { getPrisma, withDb } from "@/lib/prisma";
import { sendEnquiryNotification } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Light per-instance rate limit: 5 messages per IP every 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots move on.
  if (body.company_website) {
    return NextResponse.json({ ok: true, message: "Message received." });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const company = clean(body.company, 160);
  const service = clean(body.service, 80);
  const budget = clean(body.budget, 40);
  const timeline = clean(body.timeline, 40);
  const subject = clean(body.subject, 200) || (service ? `Enquiry: ${service}` : "");
  const message = clean(body.message, 5000);

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 422 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (message.length < 10) return NextResponse.json({ error: "Your message is a little short." }, { status: 422 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Inbox not connected." }, { status: 503 });
  }

  try {
    const saved = await withDb((db) => db.contactMessage.create({
      data: {
        name,
        email,
        phone: phone || null,
        company: company || null,
        service: service || null,
        budget: budget || null,
        timeline: timeline || null,
        subject: subject || null,
        message,
        userAgent: clean(req.headers.get("user-agent") || "", 400) || null,
      },
    }));
    const note = await sendEnquiryNotification(saved);
    if (!note.sent) console.warn("enquiry email not sent:", note.error);
    return NextResponse.json({ ok: true, message: "Request received. We'll reply within one working day." }, { status: 201 });
  } catch (err) {
    console.error("contact: failed to save message", err);
    return NextResponse.json({ error: "Inbox not available." }, { status: 503 });
  }
}
