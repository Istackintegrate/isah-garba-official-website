// MCP endpoint (Streamable HTTP, stateless, JSON responses).
// Connector URL: https://<site>/api/mcp/<MCP_SECRET>
// The secret in the path is the password, so keep the URL private.
import { timingSafeEqual } from "node:crypto";
import { handleMessage } from "@/lib/mcp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function authorised(key, req) {
  const secret = process.env.MCP_SECRET || "";
  if (secret.length < 24) return false;
  const bearer = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const given = key === "connect" ? bearer : key;
  const a = Buffer.from(String(given || ""));
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function POST(req, { params }) {
  const { key } = await params;
  if (!authorised(key, req)) return json({ jsonrpc: "2.0", id: null, error: { code: -32001, message: "Unauthorized" } }, 401);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }

  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map(handleMessage))).filter(Boolean);
    return out.length ? json(out) : new Response(null, { status: 202 });
  }
  const res = await handleMessage(body);
  return res ? json(res) : new Response(null, { status: 202 });
}

// No server-initiated stream and no sessions.
export async function GET() {
  return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
}
export async function DELETE() {
  return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
}
