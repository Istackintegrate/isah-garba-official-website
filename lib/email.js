// Sends the approval email through Resend's HTTP API (no SDK needed).
// Set RESEND_API_KEY in Vercel. On Resend's free plan without a verified
// domain, mail can only go to the address the Resend account was created
// with, so sign up to Resend with the approver's address.
import { siteUrl, APPROVER_EMAIL } from "./site";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendApprovalEmail(post) {
  if (!process.env.RESEND_API_KEY) {
    return { sent: false, error: "RESEND_API_KEY is not set, so the approval email was not sent." };
  }
  const review = `${siteUrl()}/blog/review/${post.reviewToken}`;
  const preview = post.content.replace(/[#*`>_\[\]]/g, "").slice(0, 900);
  const html = `<!doctype html><html><body style="margin:0;background:#f5f5f4;font-family:Arial,Helvetica,sans-serif;color:#1c1917">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-top:4px solid #ff3d2e">
<tr><td style="padding:28px 28px 8px">
<p style="margin:0 0 6px;font-size:12px;letter-spacing:.08em;color:#c2410c">New draft waiting for your approval</p>
<h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#0b0b0c">${esc(post.title)}</h1>
<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#44403c">${esc(post.excerpt)}</p>
<p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#57534e;white-space:pre-wrap;border-left:3px solid #ffb800;padding-left:14px">${esc(preview)}…</p>
</td></tr>
<tr><td style="padding:0 28px 28px">
<a href="${review}" style="display:inline-block;background:#0b0b0c;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:13px 22px">Review and publish</a>
&nbsp;
<a href="${review}?decision=reject" style="display:inline-block;border:1px solid #d6d3d1;color:#0b0b0c;text-decoration:none;font-size:14px;padding:12px 20px">Reject</a>
<p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:#78716c">Nothing is published until you confirm on the review page. Anyone with this link can approve the post, so don't forward this email.</p>
</td></tr></table></td></tr></table></body></html>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "Istack Blog <onboarding@resend.dev>",
      to: [APPROVER_EMAIL],
      subject: `Approve blog post: ${post.title}`,
      html,
    }),
  });
  if (!res.ok) {
    return { sent: false, error: `Resend returned ${res.status}: ${(await res.text()).slice(0, 250)}` };
  }
  return { sent: true, error: null };
}
