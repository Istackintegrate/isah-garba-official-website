// Views and likes for blog posts. All database access goes through Prisma (no raw SQL).
import { withDb } from "./prisma";

export { SLUG_RE, ACTIONS, parseEngagement, validSlug, makeLimiter } from "./engagement-rules";

// Returns the post's counts after applying the action, or null when no published post has that slug.
export async function applyEngagement(slug, action) {
  const where = { slug, status: "PUBLISHED" };
  return withDb(async (db) => {
    if (action === "view") await db.blogPost.updateMany({ where, data: { views: { increment: 1 } } });
    else if (action === "like") await db.blogPost.updateMany({ where, data: { likes: { increment: 1 } } });
    else if (action === "unlike") await db.blogPost.updateMany({ where: { ...where, likes: { gt: 0 } }, data: { likes: { decrement: 1 } } });
    return db.blogPost.findFirst({ where, select: { views: true, likes: true } });
  });
}

// Live counts for every published post, keyed by slug.
export async function getAllCounts() {
  return withDb(async (db) => {
    const rows = await db.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, views: true, likes: true } });
    return Object.fromEntries(rows.map((r) => [r.slug, { views: r.views, likes: r.likes }]));
  });
}
