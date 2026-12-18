import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { applyEngagement, makeLimiter, parseEngagement, validSlug } from "@/lib/engagement";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allow = makeLimiter(30, 60_000);
const fail = (status, code, message) => NextResponse.json({ error: { code, message } }, { status });

export async function POST(req, { params }) {
  const { slug } = await params;
  if (!validSlug(slug)) return fail(404, "not_found", "Post not found.");
  let body;
  try {
    body = await req.json();
  } catch {
    return fail(400, "invalid_body", "Invalid request.");
  }
  const parsed = parseEngagement(body);
  if (parsed.error) return fail(422, parsed.error.code, parsed.error.message);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (!allow(`${ip}:${slug}`)) return fail(429, "rate_limited", "Too many requests. Please slow down.");

  if (!getPrisma()) return fail(503, "unavailable", "Counts are unavailable right now.");
  try {
    const counts = await applyEngagement(slug, parsed.action);
    if (!counts) return fail(404, "not_found", "Post not found.");
    return NextResponse.json({ ok: true, views: counts.views, likes: counts.likes });
  } catch (err) {
    console.error("blog engagement failed", err);
    return fail(500, "server_error", "Something went wrong. Please try again.");
  }
}
