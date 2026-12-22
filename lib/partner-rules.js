// Pure rules for partnership requests: no database, no network. Unit-tested.

export const ORG_TYPES = ["Business", "School", "NGO or programme", "Government agency", "Startup", "Personal project", "Other"];
export const INTERESTS = [
  "Partnership",
  "Website",
  "Custom software",
  "School or organisation system",
  "Data collection and reporting",
  "ICT training",
  "IT consulting and support",
  "Something else",
];
export const BUDGETS = ["Under ₦300k", "₦300k – ₦1m", "₦1m – ₦3m", "₦3m+", "Not sure yet"];
export const TIMELINES = ["ASAP", "Within a month", "1 – 3 months", "Flexible"];
export const HEARD = ["Google", "LinkedIn", "Facebook or Instagram", "WhatsApp", "A friend or colleague", "Other"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REF_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O/1/I/L

const clean = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const cleanLong = (v, max) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const oneOf = (v, list) => (list.includes(v) ? v : "");

// Nigerian numbers: 08031234567, 8031234567, +2348031234567 and 2348031234567 all become +2348031234567.
// Other international numbers keep their digits with a leading plus.
export function normalizePhone(raw) {
  const s = String(raw || "").trim();
  const digits = s.replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (s.startsWith("+")) return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : "";
  if (digits.startsWith("234") && digits.length === 13) return `+${digits}`;
  if (digits.startsWith("0") && digits.length === 11) return `+234${digits.slice(1)}`;
  if (digits.length === 10 && /^[789]/.test(digits)) return `+234${digits}`;
  return "";
}

export function normalizeWebsite(raw) {
  const s = clean(raw, 200);
  if (!s) return "";
  const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(withProto);
    if (!u.hostname.includes(".")) return "";
    return u.toString().replace(/\/$/, "").slice(0, 200);
  } catch {
    return "";
  }
}

// Returns { ok:true, data } or { ok:false, errors:{field:message}, step }.
export function validatePartner(input) {
  const b = input && typeof input === "object" ? input : {};
  const errors = {};
  const data = {
    fullName: clean(b.fullName, 120),
    email: clean(b.email, 200).toLowerCase(),
    phone: normalizePhone(b.phone),
    role: clean(b.role, 100),
    organisation: clean(b.organisation, 160),
    orgType: oneOf(b.orgType, ORG_TYPES),
    website: normalizeWebsite(b.website),
    location: clean(b.location, 120),
    interests: Array.isArray(b.interests) ? [...new Set(b.interests.filter((i) => INTERESTS.includes(i)))] : [],
    budget: oneOf(b.budget, BUDGETS),
    timeline: oneOf(b.timeline, TIMELINES),
    heardFrom: oneOf(b.heardFrom, HEARD),
    message: cleanLong(b.message, 4000),
  };
  if (data.fullName.length < 3 || !data.fullName.includes(" ")) errors.fullName = "Please enter your full name (first and last).";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.phone) errors.phone = "Please enter a valid phone number, for example 0803 123 4567.";
  if (data.organisation.length < 2) errors.organisation = "Please enter your organisation, or your own name if it is personal.";
  if (!data.orgType) errors.orgType = "Please choose the type that fits best.";
  if (b.website && !data.website) errors.website = "That website address doesn't look right.";
  if (data.interests.length === 0) errors.interests = "Choose at least one thing you need.";
  if (data.message.length < 20) errors.message = "Please tell us a little more (at least a couple of sentences).";
  if (b.consent !== true) errors.consent = "Please tick the box so we can contact you about this request.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export const STEP_FIELDS = [
  ["fullName", "email", "phone"],
  ["organisation", "orgType", "website"],
  ["interests"],
  ["message", "consent"],
];

const randomBytes = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));

export function makeRef() {
  const bytes = randomBytes(6);
  let out = "";
  for (let i = 0; i < 6; i++) out += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  return `IST-${out}`;
}

export const makeToken = () => Buffer.from(randomBytes(24)).toString("base64url");
export const validToken = (t) => typeof t === "string" && /^[A-Za-z0-9_-]{20,64}$/.test(t);
export const validRef = (r) => typeof r === "string" && /^IST-[A-Z2-9]{6}$/.test(r);

export function parseDecision(v) {
  return v === "approve" ? "APPROVED" : v === "decline" ? "DECLINED" : null;
}

// Simple per-instance limiter: `max` hits per `windowMs` per key.
export function makeLimiter(max, windowMs) {
  const hits = new Map();
  return (key, now = Date.now()) => {
    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > max;
  };
}

export function whatsappLink(phone, text) {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const LOGO_MAX_BYTES = 400 * 1024;

// Detects the real image type from the first bytes, so a renamed file can't slip through.
export function sniffLogo(bytes) {
  const b = bytes || [];
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  return "";
}

export const cleanPublicName = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 120) : "");

// Only requests that ask for a partnership can ever be shown publicly. Hiring us for a
// website or other service is a client request, not a partnership.
export const isPartnership = (interests) => Array.isArray(interests) && interests.includes("Partnership");
