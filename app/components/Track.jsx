"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Sends one anonymous page-view ping per page so the admin dashboard can show where visitors come from.
export default function Track() {
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    try {
      const data = JSON.stringify({ path: pathname, referrer: document.referrer || "" });
      if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([data], { type: "text/plain" }));
      else fetch("/api/track", { method: "POST", body: data, keepalive: true });
    } catch {}
  }, [pathname]);
  return null;
}
