"use server";

import { revalidatePath } from "next/cache";
import { getPrisma, withDb } from "@/lib/prisma";

// Admin only (the /admin routes sit behind Basic auth in middleware). Switches whether an
// approved partner is shown on the public Partners page.
export async function setListing(formData) {
  const id = String(formData.get("id") || "");
  const show = formData.get("show") === "1";
  if (!/^[a-z0-9]{20,32}$/.test(id) || !getPrisma()) return;
  await withDb((db) => db.partnerRequest.updateMany({ where: { id, status: "APPROVED", interests: { has: "Partnership" } }, data: { showPublic: show } }));
  revalidatePath("/partners");
  revalidatePath("/admin/partners");
}

// Permanently removes a request. If it was listed publicly it disappears from the Partners page.
export async function deletePartner(formData) {
  const id = String(formData.get("id") || "");
  if (!/^[a-z0-9]{20,32}$/.test(id) || !getPrisma()) return;
  await withDb((db) => db.partnerRequest.deleteMany({ where: { id } }));
  revalidatePath("/partners");
  revalidatePath("/admin/partners");
}
