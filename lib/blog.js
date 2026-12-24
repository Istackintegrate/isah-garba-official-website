import { randomBytes } from "node:crypto";
import { getPrisma } from "./prisma";
import { writePost, translateToHausa } from "./ai";
import { sendApprovalEmail } from "./email";

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "post";
}

const words = (s) => s.split(/\s+/).filter(Boolean).length;

export async function getPublishedPosts(limit = 50) {
  const prisma = getPrisma();
  if (!prisma) return [];
  try {
    return await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: limit,
      select: { slug: true, title: true, titleHa: true, excerpt: true, tags: true, readingMinutes: true, publishedAt: true, views: true, likes: true },
    });
  } catch (err) {
    console.error("blog: could not load posts", err);
    return [];
  }
}

export async function getPublishedPost(slug) {
  const prisma = getPrisma();
  if (!prisma) return null;
  try {
    return await prisma.blogPost.findFirst({ where: { slug, status: "PUBLISHED" } });
  } catch {
    return null;
  }
}

// Save a finished draft as PENDING and email it for approval.
// Used by the AI writer and by the MCP connector (where Claude writes the post).
export async function submitDraft({ title, excerpt, content, tags = [], topic = null, titleHa = null, excerptHa = null, contentHa = null }) {
  const prisma = getPrisma();
  if (!prisma) throw new Error("No database connected.");
  title = String(title || "").trim().slice(0, 200);
  content = String(content || "").trim();
  if (title.length < 5) throw new Error("A title is required.");
  if (words(content) < 120) throw new Error("The post body is too short (at least 120 words).");

  let slug = slugify(title);
  if (await prisma.blogPost.findUnique({ where: { slug } })) slug = `${slug}-${randomBytes(2).toString("hex")}`;

  const post = await prisma.blogPost.create({
    data: {
      slug,
      title,
      excerpt: String(excerpt || "").trim().slice(0, 400),
      content,
      titleHa: titleHa ? String(titleHa).trim().slice(0, 300) : null,
      excerptHa: excerptHa ? String(excerptHa).trim().slice(0, 600) : null,
      contentHa: contentHa ? String(contentHa).trim() : null,
      tags: (Array.isArray(tags) ? tags : []).slice(0, 4).map((t) => String(t).toLowerCase().slice(0, 30)),
      topic: topic ? String(topic).slice(0, 300) : null,
      readingMinutes: Math.max(1, Math.round(words(content) / 220)),
      reviewToken: randomBytes(24).toString("base64url"),
    },
  });
  return emailForApproval(post.id);
}

// Draft a post with the site's own AI writer, then submit it for approval.
export async function createDraft({ topic } = {}) {
  const prisma = getPrisma();
  if (!prisma) throw new Error("No database connected. Connect Neon in Vercel → Storage first.");
  const recent = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" }, take: 25, select: { title: true } });
  const draft = await writePost({ topic: topic?.trim() || undefined, avoidTitles: recent.map((r) => r.title) });
  let ha = {};
  try {
    ha = await translateToHausa(draft);
  } catch (err) {
    console.error("blog: Hausa translation failed, saving English only", err);
  }
  return submitDraft({ ...draft, ...ha, topic: topic?.trim() || null });
}

export async function emailForApproval(id) {
  const prisma = getPrisma();
  const post = await prisma.blogPost.findUnique({ where: { id } });
  const result = await sendApprovalEmail(post);
  return prisma.blogPost.update({
    where: { id },
    data: { emailSent: result.sent, emailError: result.error ? result.error.slice(0, 400) : null },
  });
}

export async function decide(where, decision) {
  const prisma = getPrisma();
  const now = new Date();
  return prisma.blogPost.update({
    where,
    data:
      decision === "publish"
        ? { status: "PUBLISHED", reviewedAt: now, publishedAt: now }
        : { status: "REJECTED", reviewedAt: now },
  });
}


// Translates one published post into Hausa if it has none yet. Safe to call repeatedly.
const inFlight = new Set();
export async function ensureHausa(id) {
  const prisma = getPrisma();
  if (!prisma || inFlight.has(id)) return;
  inFlight.add(id);
  try {
    const post = await prisma.blogPost.findUnique({ where: { id } });
    if (!post || post.status !== "PUBLISHED" || post.contentHa) return;
    const ha = await translateToHausa(post);
    if (ha.contentHa.length < post.content.length * 0.5) throw new Error("translation looked incomplete");
    await prisma.blogPost.update({
      where: { id },
      data: { titleHa: ha.titleHa.slice(0, 300), excerptHa: ha.excerptHa.slice(0, 600), contentHa: ha.contentHa },
    });
  } catch (err) {
    console.error("blog: Hausa translation failed for", id, err);
  } finally {
    inFlight.delete(id);
  }
}
