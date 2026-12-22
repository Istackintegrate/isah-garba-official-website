import { NextResponse } from "next/server";
import { hasDatabase } from "@/lib/prisma";
import { validatePartner, makeLimiter } from "@/lib/partner-rules";
import { createPartnerRequest } from "@/lib/partner";
import { sendPartnerOwnerEmail, sendPartnerReceipt } from "@/lib/email";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const limited = makeLimiter(4, 10 * 60 * 1000); // 4 requests per IP every 10 minutes
const fail = (code, message, status, extra) => NextResponse.json({ error: { code, message, ...extra } }, { status });

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return fail("bad_request", "Invalid request.", 400);
  }

  // Bots: a filled hidden field, or a form submitted faster than a person could type it.
  if (body?.company_website || (Number(body?.elapsedMs) || 0) < 3000) {
    return NextResponse.json({ ok: true, ref: "IST-PENDING", statusUrl: "/partners" }, { status: 201 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail("rate_limited", "Too many requests. Please try again in a few minutes.", 429);

  const result = validatePartner(body);
  if (!result.ok) return fail("validation_failed", "Please check the highlighted fields.", 422, { fields: result.errors });

  if (!hasDatabase()) return fail("unavailable", "The request desk is briefly unavailable.", 503);

  let saved;
  try {
    saved = await createPartnerRequest(result.data, req.headers.get("user-agent"));
  } catch (err) {
    console.error("partner: failed to save request", err?.code || err);
    return fail("unavailable", "The request desk is briefly unavailable.", 503);
  }

  // Emails never block the response. Errors are logged, the request is already safe in the database.
  const [owner, receipt] = await Promise.all([sendPartnerOwnerEmail(saved), sendPartnerReceipt(saved)]);
  if (!owner.sent) console.warn("partner owner email not sent:", owner.error);
  if (!receipt.sent) console.warn("partner receipt not sent:", receipt.error);

  return NextResponse.json(
    { ok: true, ref: saved.ref, statusUrl: `${siteUrl()}/partners/status/${saved.statusToken}`, emailed: receipt.sent },
    { status: 201 }
  );
}
