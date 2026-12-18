"use client";

import { useEffect, useState } from "react";

// "0 views · 0 likes" under a post. Starts from the page's counts, then asks the server for fresh ones,
// and follows likes and views made on this device while the page is open.
export default function PostStats({ slug, views = 0, likes = 0 }) {
  const [c, setC] = useState({ views, likes });

  useEffect(() => {
    let alive = true;
    fetch("/api/blog/stats", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d?.counts?.[slug]) setC(d.counts[slug]);
      })
      .catch(() => {});
    const onSync = (e) => {
      if (e.detail?.slug === slug) setC({ views: e.detail.views, likes: e.detail.likes });
    };
    window.addEventListener("post-engage", onSync);
    return () => {
      alive = false;
      window.removeEventListener("post-engage", onSync);
    };
  }, [slug]);

  return (
    <span className="post-stats">
      {c.views} views · {c.likes} likes
    </span>
  );
}
