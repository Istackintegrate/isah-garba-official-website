import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";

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
  const prisma = getPrisma();
  if (!prisma) return NextResponse.json({ error: "Sign-ups are unavailable right now." }, { status: 503 });
  try {
    await prisma.subscriber.upsert({ where: { email }, update: {}, create: { email, source } });
    return NextResponse.json({ ok: true, message: "You're subscribed. Thank you." });
  } catch (err) {
    console.error("subscribe failed", err);
    return NextResponse.json({ error: "Couldn't subscribe right now. Please try again." }, { status: 500 });
  }
}
