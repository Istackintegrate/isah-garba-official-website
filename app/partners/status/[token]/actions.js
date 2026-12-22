"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { findByStatusToken, saveLogo } from "@/lib/partner";
import { validToken, isPartnership, sniffLogo, cleanPublicName, LOGO_MAX_BYTES } from "@/lib/partner-rules";

export async function logoAction(formData) {
  const token = String(formData.get("token") || "");
  if (!validToken(token)) redirect("/partners");
  const back = (q) => redirect(`/partners/status/${token}?${q}`);

  const r = await findByStatusToken(token);
  if (!r || r.status !== "APPROVED" || !isPartnership(r.interests)) back("logo=denied");

  const publicName = cleanPublicName(formData.get("publicName"));
  const file = formData.get("logo");
  const hasFile = file && typeof file === "object" && file.size > 0;
  if (!hasFile && !publicName) back("logo=empty");

  const data = { publicName };
  if (hasFile) {
    if (file.size > LOGO_MAX_BYTES) back("logo=big");
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = sniffLogo(bytes);
    if (!type) back("logo=type");
    data.logo = Buffer.from(bytes);
    data.logoType = type;
  }
  await saveLogo(token, { logo: data.logo ?? r.logo, logoType: data.logoType ?? r.logoType, publicName });
  revalidatePath("/partners");
  back("logo=saved");
}
