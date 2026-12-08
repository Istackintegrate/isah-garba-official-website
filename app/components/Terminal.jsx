"use client";

import { useEffect, useState } from "react";

const SCRIPT = [
  { cmd: "whoami", out: ["Isah Garba Isah"] },
  { cmd: "cat company.txt", out: ["Istack Integrated Solutions Ltd."] },
  { cmd: "ls ./stack", out: ["react/  next.js/  ui-ux/  kobocollect/  sheets/  research/"] },
  { cmd: "uptime --mission", out: ["building digital systems people actually use"] },
];

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLines(SCRIPT.flatMap((s) => [{ t: "cmd", v: s.cmd }, ...s.out.map((o) => ({ t: "out", v: o }))]));
      setDone(true);
      return;
    }
    let cancelled = false;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(600);
      for (const step of SCRIPT) {
        for (let i = 1; i <= step.cmd.length; i++) {
          if (cancelled) return;
          setTyping(step.cmd.slice(0, i));
          await sleep(45 + Math.random() * 45);
        }
        await sleep(220);
        if (cancelled) return;
        setTyping("");
        setLines((l) => [...l, { t: "cmd", v: step.cmd }, ...step.out.map((o) => ({ t: "out", v: o }))]);
        await sleep(520);
      }
      if (!cancelled) setDone(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="terminal" aria-label="Terminal introduction">
      <div className="terminal-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="terminal-title">isah@istack: ~</span>
      </div>
      <div className="terminal-body" aria-live="polite">
        {lines.map((l, i) =>
          l.t === "cmd" ? (
            <div key={i} className="t-line">
              <span className="t-prompt">❯</span> {l.v}
            </div>
          ) : (
            <div key={i} className="t-out">
              {l.v}
            </div>
          )
        )}
        <div className="t-line">
          <span className="t-prompt">❯</span> {typing}
          <span className={`caret ${done ? "blink" : ""}`} />
        </div>
      </div>
    </div>
  );
}
