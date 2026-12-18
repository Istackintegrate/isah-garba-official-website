// Pure rules for blog views and likes: no database, so they can be tested on their own.

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const ACTIONS = ["view", "like", "unlike"];

export function parseEngagement(body) {
  const action = String(body?.action || "");
  if (!ACTIONS.includes(action)) return { error: { code: "invalid_action", message: "Unknown action." } };
  return { action };
}

export function validSlug(slug) {
  return typeof slug === "string" && slug.length > 0 && slug.length <= 120 && SLUG_RE.test(slug);
}

// Best-effort limiter: at most `max` calls per key per window. It lives in memory, so each server
// instance counts separately, which is enough to stop a script from hammering one post.
export function makeLimiter(max = 30, windowMs = 60_000) {
  const hits = new Map();
  return function allow(key, now = Date.now()) {
    const fresh = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (fresh.length >= max) {
      hits.set(key, fresh);
      return false;
    }
    fresh.push(now);
    hits.set(key, fresh);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    return true;
  };
}

