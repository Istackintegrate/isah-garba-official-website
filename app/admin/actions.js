"use server";

import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/prisma";

const STATUSES = ["NEW", "READ", "ARCHIVED"];

export async function setStatus(formData) {
  const prisma = getPrisma();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!prisma || !id || !STATUSES.includes(status)) return;
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
}

export async function deleteMessage(formData) {
  const prisma = getPrisma();
  const id = String(formData.get("id") || "");
  if (!prisma || !id) return;
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin");
}
