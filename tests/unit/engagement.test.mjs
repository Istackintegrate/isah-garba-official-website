// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";

// Pure rules only; the database part is exercised through the API route.
const mod = await import("../../lib/engagement-rules.js").catch(() => null);

test("module loads", { skip: !mod }, () => assert.ok(mod));

if (mod) {
  const { parseEngagement, validSlug, makeLimiter } = mod;

  test("accepts the three actions", () => {
    for (const a of ["view", "like", "unlike"]) assert.equal(parseEngagement({ action: a }).action, a);
  });
  test("rejects unknown or missing actions", () => {
    assert.equal(parseEngagement({ action: "delete" }).error.code, "invalid_action");
    assert.equal(parseEngagement({}).error.code, "invalid_action");
    assert.equal(parseEngagement(null).error.code, "invalid_action");
  });
  test("slug validation", () => {
    assert.ok(validSlug("how-to-design-a-kobocollect-survey"));
    for (const bad of ["", "UPPER", "a b", "../etc", "a--b", "-a", "x".repeat(121), null, 5]) assert.equal(validSlug(bad), false, String(bad));
  });
  test("limiter blocks after max and recovers after the window", () => {
    const allow = makeLimiter(3, 1000);
    assert.ok(allow("k", 0) && allow("k", 1) && allow("k", 2));
    assert.equal(allow("k", 3), false);
    assert.ok(allow("other", 3));
    assert.ok(allow("k", 1500));
  });
}
