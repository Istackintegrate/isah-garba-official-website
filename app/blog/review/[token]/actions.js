"use server";

import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { decide } from "@/lib/blog";

export async function reviewAction(formData) {
  const token = String(formData.get("token") || "");
  const decision = String(formData.get("decision") || "");
  const prisma = getPrisma();
  if (!prisma || !token || !["publish", "reject"].includes(decision)) return;
  const post = await prisma.blogPost.findUnique({ where: { reviewToken: token } });
  if (!post) return;
  await decide({ id: post.id }, decision);
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath(`/blog/review/${token}`);
}
