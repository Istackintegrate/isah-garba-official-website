import { headers } from "next/headers";
import { siteUrl } from "@/lib/site";

export default async function robots() {
  const host = ((await headers()).get("host") || "").toLowerCase().split(":")[0];
  const base = host === "gasrefil.ng" || host === "www.gasrefil.ng" ? "https://gasrefil.ng" : siteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/blog/review", "/partners/review", "/partners/status"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
