import { NextResponse } from "next/server";
import { getPrisma, withDb } from "@/lib/prisma";
import { sendWelcomeEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true, message: "Subscribed." }); // honeypot
  const email = String(body.email || "").trim().toLowerCase().slice(0, 200);
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
  const source = ["istack", "gasrefil"].includes(body.source) ? body.source : "istack";
  const city = String(body.city || "").replace(/\s+/g, " ").trim().slice(0, 80).replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  if (source === "gasrefil" && city.length < 2) return NextResponse.json({ error: "Enter your city." }, { status: 422 });
  const prisma = getPrisma();
  if (!prisma) return NextResponse.json({ error: "Sign-ups are unavailable right now." }, { status: 503 });
  try {
    let isNew = true;
    try {
      await withDb((db) => db.subscriber.create({ data: { email, source, city: city || null } }));
    } catch (err) {
      if (err?.code === "P2002") {
        isNew = false; // already on the list
        if (city) await withDb((db) => db.subscriber.update({ where: { email }, data: { city } })).catch(() => {});
      }
      else throw err;
    }
    const mail = isNew ? await sendWelcomeEmail(email, source) : { sent: false };
    if (isNew && !mail.sent) console.warn("welcome email not sent:", mail.error);
    return NextResponse.json({
      ok: true,
      message: mail.sent ? "You're subscribed. Check your inbox for a welcome email." : "You're subscribed. Thank you.",
    });
  } catch (err) {
    console.error("subscribe failed", err);
    return NextResponse.json({ error: "Couldn't subscribe right now. Please try again." }, { status: 500 });
  }
}
