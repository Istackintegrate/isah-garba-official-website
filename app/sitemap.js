import { siteUrl } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 3600;

export default async function sitemap() {
  const url = siteUrl();
  const now = new Date();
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
  return [...pages, ...posts, { url: "https://gasrefil.ng", lastModified: now, priority: 0.8 }];
}
