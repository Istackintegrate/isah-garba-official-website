import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { getPrisma, withDb } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|uptime|monitor|vercel|curl|wget|python|node-fetch|axios/i;

export async function POST(req) {
  try {
    const prisma = getPrisma();
    if (!prisma) return new NextResponse(null, { status: 204 });
    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });
    let body = {};
    try { body = JSON.parse(await req.text()); } catch {}
    const path = String(body.path || "/").split("?")[0].slice(0, 200);
    if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api")) return new NextResponse(null, { status: 204 });

    const host = (req.headers.get("host") || "").toLowerCase();
    const site = host.includes("gasrefil") || path.startsWith("/gasrefil") ? "gasrefil" : "istack";
    const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase().slice(0, 2) || null;
    let city = req.headers.get("x-vercel-ip-city") || "";
    try { city = decodeURIComponent(city); } catch {}
    city = city.slice(0, 80) || null;
    const device = /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";
    let referrer = null;
    try {
      const r = new URL(String(body.referrer || "")).hostname.replace(/^www\./, "");
      if (r && !host.includes(r)) referrer = r.slice(0, 120);
    } catch {}
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
    const day = new Date().toISOString().slice(0, 10);
    const visitor = createHash("sha256").update(`${ip}|${ua}|${day}|${process.env.ADMIN_PASSWORD || "istack"}`).digest("hex").slice(0, 24);

    await withDb((db) => db.visit.create({ data: { site, path, country, city, device, referrer, visitor } }));
  } catch {}
  return new NextResponse(null, { status: 204 });
}
