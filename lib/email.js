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

const ISTACK_FROM = () => process.env.EMAIL_FROM || "Istack Integrated Solutions <onboarding@resend.dev>";

async function sendMail({ to, subject, html, replyTo }) {
  if (!process.env.RESEND_API_KEY) return { sent: false, error: "RESEND_API_KEY is not set." };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: ISTACK_FROM(), to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!res.ok) return { sent: false, error: `Resend returned ${res.status}: ${(await res.text()).slice(0, 200)}` };
    return { sent: true, error: null };
  } catch (err) {
    return { sent: false, error: String(err?.message || err) };
  }
}

const shell = (inner) => `<!doctype html><html><body style="margin:0;background:#f1f6fa;font-family:Arial,Helvetica,sans-serif;color:#17324a">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-top:4px solid #18b5c9;border-radius:6px">
<tr><td style="padding:28px">${inner}</td></tr></table>
<p style="font-size:12px;color:#6b7f90;margin:14px 0 0">Istack Integrated Solutions Ltd. · Katsina, Nigeria</p>
</td></tr></table></body></html>`;

// Thank-you email to someone who just subscribed. Needs a verified sending domain to reach any address.
export async function sendWelcomeEmail(email, source = "istack") {
  const gas = source === "gasrefil";
  return sendMail({
    to: email,
    subject: gas ? "You're on the GasRefil early-access list" : "Welcome to Istack Integrated Solutions",
    html: shell(`<h1 style="margin:0 0 12px;font-size:22px;color:#062a4a">${gas ? "You're on the list" : "Thanks for subscribing"}</h1>
<p style="font-size:15px;line-height:1.7;margin:0 0 14px">${
      gas
        ? "Thank you for joining the GasRefil early-access list. We'll email you when GasRefil opens in your area."
        : "Thank you for subscribing. We'll send you practical notes on websites, software and data for organisations in Northern Nigeria."
    }</p>
<p style="font-size:15px;line-height:1.7;margin:0">Questions? Just reply to this email.</p>`),
    replyTo: APPROVER_EMAIL,
  });
}

// Tells the founder a new enquiry arrived through the website form.
export async function sendEnquiryNotification(m) {
  const row = (k, v) => (v ? `<tr><td style="padding:4px 12px 4px 0;color:#6b7f90;font-size:13px">${k}</td><td style="font-size:14px">${esc(v)}</td></tr>` : "");
  return sendMail({
    to: APPROVER_EMAIL,
    subject: `New website enquiry from ${m.name}`,
    replyTo: m.email,
    html: shell(`<h1 style="margin:0 0 14px;font-size:20px;color:#062a4a">New enquiry</h1>
<table cellpadding="0" cellspacing="0">${row("Name", m.name)}${row("Email", m.email)}${row("Phone", m.phone)}${row("Company", m.company)}${row("Service", m.service)}${row("Budget", m.budget)}${row("Timeline", m.timeline)}</table>
<p style="font-size:15px;line-height:1.7;white-space:pre-wrap;border-left:3px solid #18b5c9;padding-left:14px;margin:18px 0 0">${esc(m.message)}</p>
<p style="font-size:12px;color:#6b7f90;margin:18px 0 0">Reply to this email to answer ${esc(m.name)} directly. It is also saved in your admin inbox.</p>`),
  });
}
