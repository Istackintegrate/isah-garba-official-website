import { NextResponse } from "next/server";
import { createDraft } from "@/lib/blog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

// Daily (08:00 Lagos): the AI writer drafts a post and emails it for approval.
export async function GET(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const post = await createDraft();
    return NextResponse.json({ ok: true, id: post.id, title: post.title, emailSent: post.emailSent });
  } catch (err) {
    console.error("cron/blog failed", err);
    return NextResponse.json({ error: String(err.message || err) }, { status: 500 });
  }
}
