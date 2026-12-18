"use client";

import { useEffect, useState } from "react";

// Views and likes for one blog post. The "top" bar counts a view (once per browser per 12 hours) and the
// "card" at the end of the article is a bigger like button. Both stay in step through a small window event.
const KEY_LIKED = (s) => `istack-liked:${s}`;
const KEY_VIEWED = (s) => `istack-viewed:${s}`;
const HALF_DAY = 12 * 60 * 60 * 1000;

const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n));

const safeGet = (k) => { try { return window.localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { window.localStorage.setItem(k, v); } catch {} };
const safeDel = (k) => { try { window.localStorage.removeItem(k); } catch {} };

async function send(slug, action) {
  try {
    const res = await fetch(`/api/blog/${slug}/engage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

const Eye = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
const Heart = ({ filled }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2 0 3.6 1 5.3 3 1.7-2 3.3-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" /></svg>
);

export default function PostEngage({ slug, views = 0, likes = 0, variant = "top" }) {
  const [counts, setCounts] = useState({ views, likes });
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    setLiked(safeGet(KEY_LIKED(slug)) === "1");
    const onSync = (e) => {
      if (e.detail?.slug !== slug) return;
      setCounts({ views: e.detail.views, likes: e.detail.likes });
      setLiked(e.detail.liked);
    };
    window.addEventListener("post-engage", onSync);

    if (variant === "top") {
      const last = Number(safeGet(KEY_VIEWED(slug)) || 0);
      if (!last || Date.now() - last > HALF_DAY) {
        send(slug, "view").then((r) => {
          if (!r) return;
          safeSet(KEY_VIEWED(slug), String(Date.now()));
          window.dispatchEvent(new CustomEvent("post-engage", { detail: { slug, views: r.views, likes: r.likes, liked: safeGet(KEY_LIKED(slug)) === "1" } }));
        });
      }
    }
    return () => window.removeEventListener("post-engage", onSync);
  }, [slug, variant]);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    const next = !liked;
    setLiked(next);
    setCounts((c) => ({ ...c, likes: Math.max(0, c.likes + (next ? 1 : -1)) }));
    if (next) { safeSet(KEY_LIKED(slug), "1"); setPop(true); setTimeout(() => setPop(false), 600); } else safeDel(KEY_LIKED(slug));
    const r = await send(slug, next ? "like" : "unlike");
    if (r) {
      window.dispatchEvent(new CustomEvent("post-engage", { detail: { slug, views: r.views, likes: r.likes, liked: next } }));
    } else {
      // could not reach the server: put things back
      setLiked(!next);
      setCounts((c) => ({ ...c, likes: Math.max(0, c.likes + (next ? -1 : 1)) }));
      if (next) safeDel(KEY_LIKED(slug)); else safeSet(KEY_LIKED(slug), "1");
    }
    setBusy(false);
  }

  const likeBtn = (
    <button type="button" className={`pe-like ${liked ? "on" : ""} ${pop ? "pop" : ""}`} onClick={toggle} aria-pressed={liked} aria-label={liked ? "Unlike this post" : "Like this post"}>
      <Heart filled={liked} />
      <span>{liked ? "Liked" : "Like"}</span>
      <b>{fmt(counts.likes)}</b>
    </button>
  );

  if (variant === "card") {
    return (
      <div className="pe-card">
        <div>
          <p className="pe-card-title">Was this useful?</p>
          <p className="pe-card-sub">Tap the heart to let us know, and share it with someone who runs a business or school.</p>
        </div>
        <div className="pe-card-actions">
          {likeBtn}
          <span className="pe-views" title="Views"><Eye /> <b>{fmt(counts.views)}</b> views</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pe-bar">
      <span className="pe-views" title="Views"><Eye /> <b>{fmt(counts.views)}</b> {counts.views === 1 ? "view" : "views"}</span>
      {likeBtn}
    </div>
  );
}
