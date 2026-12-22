import { withDb } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Admin-only preview of a received logo, whether or not the partner is listed publicly.
// Sits under /admin, so the Basic auth in middleware protects it.
export async function GET(_req, { params }) {
  const { id } = await params;
  if (!/^[a-z0-9]{20,32}$/.test(id)) return new Response("Not found", { status: 404 });
  const row = await withDb((db) => db.partnerRequest.findUnique({ where: { id }, select: { logo: true, logoType: true } })).catch(() => null);
  if (!row?.logo) return new Response("Not found", { status: 404 });
  return new Response(row.logo, { headers: { "Content-Type": row.logoType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
