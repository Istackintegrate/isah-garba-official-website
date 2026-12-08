import { randomBytes } from "node:crypto";
import { getPrisma } from "./prisma";
import { writePost } from "./ai";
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
      select: { slug: true, title: true, excerpt: true, tags: true, readingMinutes: true, publishedAt: true },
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

// Draft a post with the AI writer, store it as PENDING and email it for approval.
export async function createDraft({ topic } = {}) {
  const prisma = getPrisma();
  if (!prisma) throw new Error("No database connected. Connect Neon in Vercel → Storage first.");

  const recent = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" }, take: 25, select: { title: true } });
  const draft = await writePost({ topic: topic?.trim() || undefined, avoidTitles: recent.map((r) => r.title) });

  let slug = slugify(draft.title);
  if (await prisma.blogPost.findUnique({ where: { slug } })) slug = `${slug}-${randomBytes(2).toString("hex")}`;

  const post = await prisma.blogPost.create({
    data: {
      slug,
      title: draft.title,
      excerpt: draft.excerpt,
      content: draft.content,
      tags: draft.tags,
      topic: topic?.trim() || null,
      readingMinutes: Math.max(1, Math.round(words(draft.content) / 220)),
      reviewToken: randomBytes(24).toString("base64url"),
    },
  });

  return emailForApproval(post.id);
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
