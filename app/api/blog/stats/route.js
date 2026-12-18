import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { getAllCounts } from "@/lib/engagement";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!getPrisma()) return NextResponse.json({ error: { code: "unavailable", message: "Counts are not available right now." } }, { status: 503 });
  try {
    const counts = await getAllCounts();
    return NextResponse.json({ ok: true, counts }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: { code: "unavailable", message: "Counts are not available right now." } }, { status: 503 });
  }
}
