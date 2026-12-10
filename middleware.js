import { NextResponse } from "next/server";

const GASREFIL_HOSTS = new Set(["gasrefil.ng", "www.gasrefil.ng"]);

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const host = (req.headers.get("host") || "").toLowerCase().split(":")[0];

  // gasrefil.ng shows the GasRefil site at its root.
  if (GASREFIL_HOSTS.has(host) && pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/gasrefil";
    return NextResponse.rewrite(url);
  }

  // HTTP Basic Auth for the admin inbox. Username: admin, password: ADMIN_PASSWORD.
  if (pathname.startsWith("/admin")) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) return new NextResponse("Admin is disabled. Set ADMIN_PASSWORD to enable it.", { status: 404 });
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

  return NextResponse.next();
}

export const config = { matcher: ["/", "/admin/:path*"] };
