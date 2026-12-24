// Loads the Hausa versions kept in content/hausa/*.json into the database during the build.
// Each file: { "slug", "titleHa", "excerptHa", "contentHa", and optionally "en": { title, excerpt, content } }.
// "en" refreshes the English text of an already published post. Running it twice changes nothing.
import { readdir, readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL) {
  console.log("seed-hausa: no database, skipping");
  process.exit(0);
}

const HAUSA_SYSTEM = `You translate blog posts from English into natural, everyday Hausa as spoken and read in Katsina and Kano, for traders, business owners, students and young professionals. Write clear, warm, respectful Hausa, not stiff textbook Hausa. Use hooked letters correctly (ɗ, ɓ, ƙ, ƴ). Keep common loanwords people really use (account, bank, app, PIN, OTP, screenshot, WhatsApp, website, Google). Keep the Markdown structure exactly (## and ### headings, lists, bold). Do not add or remove ideas, and do not invent facts. Reply with JSON only: {"titleHa": string, "excerptHa": string, "contentHa": string}.`;

const prisma = new PrismaClient();
try {
  const dir = new URL("../content/hausa/", import.meta.url);
  const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
  for (const f of files) {
    const item = JSON.parse(await readFile(new URL(f, dir), "utf8"));
    const post = await prisma.blogPost.findUnique({ where: { slug: item.slug } });
    if (!post) {
      console.log(`seed-hausa: no post "${item.slug}", skipping`);
      continue;
    }
    const data = { titleHa: item.titleHa, excerptHa: item.excerptHa, contentHa: item.contentHa };
    if (item.en) {
      if (item.en.title) data.title = item.en.title;
      if (item.en.excerpt) data.excerpt = item.en.excerpt;
      if (item.en.content) {
        data.content = item.en.content;
        data.readingMinutes = Math.max(1, Math.round(item.en.content.split(/\s+/).filter(Boolean).length / 220));
      }
    }
    await prisma.blogPost.update({ where: { id: post.id }, data });
    console.log(`seed-hausa: updated ${item.slug}`);
  }

  // Translate any other published post that has no Hausa yet (needs BLOG_AI_BASE_URL, BLOG_AI_KEY, BLOG_AI_MODEL).
  const { BLOG_AI_BASE_URL: base, BLOG_AI_KEY: key, BLOG_AI_MODEL: model } = process.env;
  if (base && key && model) {
    const todo = await prisma.blogPost.findMany({ where: { status: "PUBLISHED", contentHa: null } });
    const started = Date.now();
    for (const post of todo) {
      if (Date.now() - started > 8 * 60 * 1000) break;
      try {
        const res = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model,
            temperature: 0.3,
            messages: [
              { role: "system", content: HAUSA_SYSTEM },
              { role: "user", content: JSON.stringify({ title: post.title, excerpt: post.excerpt, content: post.content }) },
            ],
          }),
          signal: AbortSignal.timeout(150000),
        });
        const text = (await res.json())?.choices?.[0]?.message?.content || "";
        const out = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
        if (!out.titleHa || !out.contentHa || out.contentHa.length < post.content.length * 0.5) throw new Error("incomplete");
        await prisma.blogPost.update({
          where: { id: post.id },
          data: { titleHa: String(out.titleHa).slice(0, 300), excerptHa: String(out.excerptHa || "").slice(0, 600), contentHa: String(out.contentHa) },
        });
        console.log(`seed-hausa: translated ${post.slug}`);
      } catch (err) {
        console.warn(`seed-hausa: could not translate ${post.slug}: ${err.message}`);
      }
    }
  }
} catch (err) {
  console.warn("seed-hausa: could not finish (non-fatal):", err.message);
} finally {
  await prisma.$disconnect();
}
