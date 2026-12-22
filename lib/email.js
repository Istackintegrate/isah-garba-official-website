// Sends the approval email through Resend's HTTP API (no SDK needed).
// Set RESEND_API_KEY in Vercel. On Resend's free plan without a verified
// domain, mail can only go to the address the Resend account was created
// with, so sign up to Resend with the approver's address.
import { siteUrl, APPROVER_EMAIL } from "./site";
import { person } from "./content";
import { isPartnership } from "./partner-rules";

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

// ───── Partnership requests ─────
const btn = (href, label, dark = true) =>
  `<a href="${href}" style="display:inline-block;${dark ? "background:#062a4a;color:#ffffff;" : "background:#ffffff;color:#062a4a;border:1px solid #c9d8e3;"}text-decoration:none;font-weight:bold;font-size:14px;padding:13px 22px;border-radius:10px;margin:0 8px 8px 0">${label}</a>`;

const kv = (k, v) =>
  v ? `<tr><td style="padding:5px 14px 5px 0;color:#6b7f90;font-size:13px;vertical-align:top;white-space:nowrap">${k}</td><td style="font-size:14px;line-height:1.5">${esc(v)}</td></tr>` : "";

// To Isah: a new partnership request with approve and decline buttons.
export async function sendPartnerOwnerEmail(r) {
  const review = `${siteUrl()}/partners/review/${r.reviewToken}`;
  return sendMail({
    to: APPROVER_EMAIL,
    replyTo: r.email,
    subject: `Partnership request: ${r.organisation} (${r.ref})`,
    html: shell(`<p style="margin:0 0 6px;font-size:12px;letter-spacing:.08em;color:#0e5e8c;font-weight:bold">NEW PARTNERSHIP REQUEST · ${esc(r.ref)}</p>
<h1 style="margin:0 0 4px;font-size:22px;color:#062a4a">${esc(r.organisation)}</h1>
<p style="margin:0 0 18px;font-size:15px;color:#44586b">${esc(r.fullName)}${r.role ? `, ${esc(r.role)}` : ""}</p>
<table cellpadding="0" cellspacing="0" style="margin:0 0 16px">${kv("Email", r.email)}${kv("Phone", r.phone)}${kv("Type", r.orgType)}${kv("Location", r.location)}${kv("Website", r.website)}${kv("Needs", r.interests.join(", "))}${kv("Budget", r.budget)}${kv("Timeline", r.timeline)}${kv("Found us via", r.heardFrom)}</table>
<p style="font-size:15px;line-height:1.7;white-space:pre-wrap;border-left:3px solid #18b5c9;padding-left:14px;margin:0 0 22px">${esc(r.message)}</p>
${btn(review, "Review and approve")}${btn(`${review}?decision=decline`, "Decline", false)}
<p style="margin:14px 0 0;font-size:12px;line-height:1.6;color:#6b7f90">Nothing is sent to ${esc(r.fullName)} until you press a button on the review page. When you approve, they get an email with your WhatsApp and email so the conversation can continue. Don't forward this email: anyone with the link can decide.</p>`),
  });
}

// To the applicant: receipt with reference code and private status link.
export async function sendPartnerReceipt(r) {
  const status = `${siteUrl()}/partners/status/${r.statusToken}`;
  return sendMail({
    to: r.email,
    replyTo: APPROVER_EMAIL,
    subject: `We received your request (${r.ref})`,
    html: shell(`<h1 style="margin:0 0 10px;font-size:22px;color:#062a4a">Thank you, ${esc(r.fullName.split(" ")[0])}</h1>
<p style="font-size:15px;line-height:1.7;margin:0 0 14px">Your partnership request for <strong>${esc(r.organisation)}</strong> reached Istack Integrated Solutions. Isah Garba Isah reads each request personally and usually replies within one working day.</p>
<p style="margin:0 0 16px"><span style="display:inline-block;background:#e3f6f9;color:#062a4a;font-weight:bold;font-size:18px;letter-spacing:.12em;padding:10px 16px;border-radius:10px">${esc(r.ref)}</span></p>
<p style="font-size:15px;line-height:1.7;margin:0 0 18px">Keep this reference. You can follow the progress of your request at any time, and the page updates the moment a decision is made.</p>
${btn(status, "Track my request")}`),
  });
}

// To the applicant: the decision, with the owner's note if there is one.
export async function sendPartnerDecision(r) {
  const status = `${siteUrl()}/partners/status/${r.statusToken}`;
  const first = esc(r.fullName.split(" ")[0]);
  const note = r.ownerNote ? `<p style="font-size:15px;line-height:1.7;white-space:pre-wrap;border-left:3px solid #18b5c9;padding-left:14px;margin:0 0 18px">${esc(r.ownerNote)}</p>` : "";
  if (r.status === "APPROVED") {
    const wa = `https://wa.me/${(process.env.OWNER_WHATSAPP || person.whatsappNumber).replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello Isah, this is ${r.fullName}. My Istack request ${r.ref} was approved.`)}`;
    return sendMail({
      to: r.email,
      replyTo: APPROVER_EMAIL,
      subject: `Approved: let's talk, ${r.fullName.split(" ")[0]} (${r.ref})`,
      html: shell(`<h1 style="margin:0 0 10px;font-size:22px;color:#062a4a">Your request is approved</h1>
<p style="font-size:15px;line-height:1.7;margin:0 0 14px">Hello ${first}, we would like to work with <strong>${esc(r.organisation)}</strong>. The next step is a conversation, so we can agree scope, timing and how we begin.</p>
${note}
<p style="font-size:15px;line-height:1.7;margin:0 0 14px">Reply to this email, or message Isah directly on WhatsApp.${isPartnership(r.interests) ? " If you would like to be considered for our Partners page, open your request page and send your logo and the name you want shown. Isah decides what is listed." : ""}</p>
${btn(wa, "Message Isah on WhatsApp")}${btn(status, "View my request", false)}
<p style="font-size:12px;color:#6b7f90;margin:12px 0 0">Reference ${esc(r.ref)}</p>`),
    });
  }
  return sendMail({
    to: r.email,
    replyTo: APPROVER_EMAIL,
    subject: `About your request (${r.ref})`,
    html: shell(`<h1 style="margin:0 0 10px;font-size:22px;color:#062a4a">Thank you for reaching out</h1>
<p style="font-size:15px;line-height:1.7;margin:0 0 14px">Hello ${first}, thank you for thinking of Istack for <strong>${esc(r.organisation)}</strong>. After reading your request, we are not able to take it forward at this time.</p>
${note}
<p style="font-size:15px;line-height:1.7;margin:0 0 16px">We wish you every success, and you are welcome to send a new request whenever your plans change.</p>
${btn(status, "View my request", false)}
<p style="font-size:12px;color:#6b7f90;margin:12px 0 0">Reference ${esc(r.ref)}</p>`),
  });
}
