import test from "node:test";
import assert from "node:assert/strict";
import {
  validatePartner, normalizePhone, normalizeWebsite, makeRef, makeToken, validToken, validRef, parseDecision, makeLimiter, whatsappLink, sniffLogo, cleanPublicName, isPartnership,
} from "../../lib/partner-rules.js";

const good = {
  fullName: "Amina Bello", email: "Amina@Example.com", phone: "0803 123 4567", organisation: "Katsina Girls Academy",
  orgType: "School", interests: ["Website", "Partnership", "Bogus"], budget: "₦1m – ₦3m", timeline: "ASAP",
  message: "We want a school website and a results portal for parents.", consent: true,
};

test("happy path: cleans and normalises", () => {
  const r = validatePartner(good);
  assert.equal(r.ok, true);
  assert.equal(r.data.email, "amina@example.com");
  assert.equal(r.data.phone, "+2348031234567");
  assert.deepEqual(r.data.interests, ["Website", "Partnership"]);
});

test("validation: missing and bad fields are reported", () => {
  const r = validatePartner({ fullName: "Amina", email: "nope", phone: "12", organisation: "", orgType: "x", interests: [], message: "short" });
  assert.equal(r.ok, false);
  for (const k of ["fullName", "email", "phone", "organisation", "orgType", "interests", "message", "consent"]) assert.ok(r.errors[k], k);
});

test("validation: consent must be exactly true", () => {
  assert.equal(validatePartner({ ...good, consent: "true" }).ok, false);
  assert.equal(validatePartner({ ...good, consent: false }).ok, false);
});

test("validation: non-object input does not throw", () => {
  assert.equal(validatePartner(null).ok, false);
  assert.equal(validatePartner("x").ok, false);
});

test("regression: HTML in names is kept as text, interests outside the list are dropped", () => {
  const r = validatePartner({ ...good, fullName: "<b>Amina</b> Bello", interests: ["<script>"] });
  assert.equal(r.ok, false);
  assert.ok(r.errors.interests);
});

test("phones", () => {
  assert.equal(normalizePhone("08031234567"), "+2348031234567");
  assert.equal(normalizePhone("8031234567"), "+2348031234567");
  assert.equal(normalizePhone("+234 803 123 4567"), "+2348031234567");
  assert.equal(normalizePhone("2348031234567"), "+2348031234567");
  assert.equal(normalizePhone("+44 7700 900123"), "+447700900123");
  assert.equal(normalizePhone("123"), "");
  assert.equal(normalizePhone(""), "");
});

test("websites", () => {
  assert.equal(normalizeWebsite("example.com"), "https://example.com");
  assert.equal(normalizeWebsite("http://example.com/"), "http://example.com");
  assert.equal(normalizeWebsite("not a site"), "");
  assert.equal(normalizeWebsite("localhost"), "");
});

test("refs and tokens are well formed and unique", () => {
  const refs = new Set(Array.from({ length: 200 }, makeRef));
  assert.equal(refs.size, 200);
  for (const r of refs) assert.ok(validRef(r));
  const t = makeToken();
  assert.ok(validToken(t));
  assert.notEqual(t, makeToken());
  assert.equal(validToken("short"), false);
  assert.equal(validToken("../../etc/passwd-padding-padding"), false);
});

test("decisions", () => {
  assert.equal(parseDecision("approve"), "APPROVED");
  assert.equal(parseDecision("decline"), "DECLINED");
  assert.equal(parseDecision("delete"), null);
});

test("rate limiter blocks after max hits and recovers", () => {
  const lim = makeLimiter(2, 1000);
  assert.equal(lim("a", 0), false);
  assert.equal(lim("a", 1), false);
  assert.equal(lim("a", 2), true);
  assert.equal(lim("b", 2), false);
  assert.equal(lim("a", 5000), false);
});

test("whatsapp link", () => {
  assert.equal(whatsappLink("+2348031234567", "Hi there"), "https://wa.me/2348031234567?text=Hi%20there");
});

test("logo sniffing trusts the bytes, not the file name", () => {
  assert.equal(sniffLogo([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]), "image/png");
  assert.equal(sniffLogo([0xff, 0xd8, 0xff, 0xe0]), "image/jpeg");
  assert.equal(sniffLogo([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0]), "image/webp");
  assert.equal(sniffLogo(Buffer.from("<svg onload=alert(1)>")), "");
  assert.equal(sniffLogo(null), "");
});

test("public name is trimmed and capped", () => {
  assert.equal(cleanPublicName("  Katsina   Girls  "), "Katsina Girls");
  assert.equal(cleanPublicName("x".repeat(300)).length, 120);
  assert.equal(cleanPublicName(5), "");
});

test("only partnership requests can be listed publicly", () => {
  assert.equal(isPartnership(["Website", "Partnership"]), true);
  assert.equal(isPartnership(["Website", "Custom software"]), false);
  assert.equal(isPartnership([]), false);
  assert.equal(isPartnership(undefined), false);
});
