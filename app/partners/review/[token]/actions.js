"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { decide } from "@/lib/partner";
import { parseDecision, validToken } from "@/lib/partner-rules";
import { sendPartnerDecision } from "@/lib/email";

export async function decideAction(formData) {
  const token = String(formData.get("token") || "");
  const status = parseDecision(String(formData.get("decision") || ""));
  const note = String(formData.get("note") || "").replace(/\r/g, "").trim().slice(0, 1000);
  if (!validToken(token) || !status) redirect("/partners");

  const showPublic = formData.get("showPublic") === "on";
  const { request, changed } = await decide(token, status, note, showPublic);
  if (request && changed) {
    const sent = await sendPartnerDecision(request);
    if (!sent.sent) console.warn("partner decision email not sent:", sent.error);
  }
  revalidatePath(`/partners/review/${token}`);
  revalidatePath("/admin/partners");
  revalidatePath("/partners");
  redirect(`/partners/review/${token}?done=${request ? status.toLowerCase() : "missing"}`);
}
