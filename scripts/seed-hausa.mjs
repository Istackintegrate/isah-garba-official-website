// Loads the Hausa versions kept in content/hausa/*.json into the database during the build.
// Each file: { "slug", "titleHa", "excerptHa", "contentHa", and optionally "en": { title, excerpt, content } }.
// "en" refreshes the English text of an already published post. Running it twice changes nothing.
import { readdir, readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL) {
  console.log("seed-hausa: no database, skipping");
  process.exit(0);
}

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
} catch (err) {
  console.warn("seed-hausa: could not finish (non-fatal):", err.message);
} finally {
  await prisma.$disconnect();
}
