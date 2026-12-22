import test from "node:test";
import assert from "node:assert/strict";
import {
  validatePartner, normalizePhone, normalizeWebsite, makeRef, makeToken, validToken, validRef, parseDecision, makeLimiter, whatsappLink,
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
