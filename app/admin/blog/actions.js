"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getPrisma } from "@/lib/prisma";
import { createDraft, decide, emailForApproval } from "@/lib/blog";

function refresh(slug) {
  revalidatePath("/");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
}

export async function generateAction(formData) {
  const topic = String(formData.get("topic") || "").slice(0, 300);
  let msg;
  try {
    const post = await createDraft({ topic });
    msg = post.emailSent ? `Draft ready: "${post.title}". Approval email sent.` : `Draft ready: "${post.title}". Email not sent: ${post.emailError}`;
  } catch (err) {
    msg = `Couldn't write a draft: ${String(err.message || err).slice(0, 220)}`;
  }
  redirect(`/admin/blog?msg=${encodeURIComponent(msg)}`);
}

export async function decideAction(formData) {
  const id = String(formData.get("id") || "");
  const decision = String(formData.get("decision") || "");
  if (!id || !["publish", "reject"].includes(decision)) return;
  const post = await decide({ id }, decision);
  refresh(post.slug);
}

export async function resendAction(formData) {
  const id = String(formData.get("id") || "");
  if (!id) return;
  await emailForApproval(id);
  refresh();
}

export async function deleteAction(formData) {
  const prisma = getPrisma();
  const id = String(formData.get("id") || "");
  if (!prisma || !id) return;
  const post = await prisma.blogPost.delete({ where: { id } });
  refresh(post.slug);
}
