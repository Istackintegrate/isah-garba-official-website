import { NextResponse } from "next/server";

// HTTP Basic Auth for the admin inbox. Username: admin, password: ADMIN_PASSWORD.
export function middleware(req) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return new NextResponse("Admin is disabled. Set ADMIN_PASSWORD to enable it.", { status: 404 });
  }
  const header = req.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const [user, pass] = atob(header.slice(6)).split(":");
      if (user === "admin" && pass === password) return NextResponse.next();
    } catch {}
  }
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Istack admin", charset="UTF-8"' },
  });
}

export const config = { matcher: ["/admin/:path*"] };
