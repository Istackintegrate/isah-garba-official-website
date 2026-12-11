import { headers } from "next/headers";
import { siteUrl } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";

// Each website lists only its own addresses: Google rejects sitemap entries from another host.
export default async function sitemap() {
  const now = new Date();
  const host = ((await headers()).get("host") || "").toLowerCase().split(":")[0];
  if (host === "gasrefil.ng" || host === "www.gasrefil.ng") {
    return [{ url: "https://gasrefil.ng", lastModified: now, changeFrequency: "monthly", priority: 1 }];
  }
  const url = siteUrl();
  const pages = ["", "/isah", "/about", "/services", "/partners", "/blog", "/privacy"].map((p) => ({
    url: `${url}${p}`,
    lastModified: now,
    changeFrequency: p === "/blog" ? "daily" : "monthly",
    priority: p === "" || p === "/isah" ? 1 : 0.7,
  }));
  const posts = (await getPublishedPosts(200)).map((p) => ({
    url: `${url}/blog/${p.slug}`,
    lastModified: p.publishedAt,
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [...pages, ...posts];
}
