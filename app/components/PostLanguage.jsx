"use client";

import { useEffect, useState } from "react";

// English / Hausa switch for a blog post. Both versions are in the page (the inactive one is hidden),
// so search engines can read both. The visitor's choice is remembered, and ?lang=ha opens the Hausa version.
const KEY = "istack-lang";

export default function PostLanguage({ en, ha, shared }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    if (!ha) return;
    let pick = null;
    try {
      pick = new URLSearchParams(window.location.search).get("lang") || window.localStorage.getItem(KEY);
    } catch {}
    if (pick === "ha") setLang("ha");
  }, [ha]);

  function choose(next) {
    setLang(next);
    try {
      window.localStorage.setItem(KEY, next);
      const url = new URL(window.location.href);
      if (next === "ha") url.searchParams.set("lang", "ha");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    } catch {}
  }

  return (
    <>
      {ha && (
        <div className="lang-switch" role="group" aria-label="Language / Harshe">
          <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => choose("en")}>English</button>
          <button type="button" className={lang === "ha" ? "on" : ""} aria-pressed={lang === "ha"} onClick={() => choose("ha")}>Hausa</button>
        </div>
      )}
      {[["en", en], ["ha", ha]].map(([code, v]) =>
        v ? (
          <div key={`h-${code}`} lang={code} hidden={lang !== code}>
            <h1 className="article-title">{v.title}</h1>
            <p className="article-dek">{v.excerpt}</p>
            <p className="article-meta">{v.meta}</p>
          </div>
        ) : null
      )}
      {shared}
      {[["en", en], ["ha", ha]].map(([code, v]) =>
        v ? <div key={`b-${code}`} lang={code} hidden={lang !== code} className="prose" dangerouslySetInnerHTML={{ __html: v.html }} /> : null
      )}
    </>
  );
}
