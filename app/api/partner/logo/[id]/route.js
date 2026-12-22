import { getLogo } from "@/lib/partner";

export const runtime = "nodejs";

// Public logo of an approved partner that the owner chose to show.
export async function GET(_req, { params }) {
  const { id } = await params;
  if (!/^[a-z0-9]{20,32}$/.test(id)) return new Response("Not found", { status: 404 });
  const row = await getLogo(id).catch(() => null);
  if (!row?.logo) return new Response("Not found", { status: 404 });
  return new Response(row.logo, {
    headers: { "Content-Type": row.logoType, "Cache-Control": "public, max-age=300, s-maxage=300", "X-Content-Type-Options": "nosniff" },
  });
}
