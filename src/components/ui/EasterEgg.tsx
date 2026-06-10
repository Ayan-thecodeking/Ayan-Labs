"use client";

import { useEffect, useState, useCallback } from "react";

const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

export function EasterEgg() {
  const [pos, setPos] = useState(0);
  const [active, setActive] = useState(false);

  const handleKey = useCallback((e: KeyboardEvent) => {
    setPos((prev) => {
      if (e.key === KONAMI[prev]) {
        const next = prev + 1;
        if (next === KONAMI.length) { setActive(true); setTimeout(() => setActive(false), 4000); return 0; }
        return next;
      }
      return 0;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 bg-bg/90 backdrop-blur-sm z-[999] flex items-center justify-center" onClick={() => setActive(false)}>
      <div className="bg-surface border border-accent/20 rounded-xl p-8 max-w-md w-full mx-4 font-mono text-[13px]">
        <div className="text-accent mb-4 font-bold">// KONAMI CODE — FOUNDER MODE ACTIVATED 🎮</div>
        <div className="space-y-2 text-muted">
          <p><span className="text-white">$</span> sudo unlock --mode=founder</p>
          <p className="text-success">✓ Access granted. You found the easter egg.</p>
          <p><span className="text-white">$</span> cat /etc/founder-wisdom</p>
          <p className="text-secondary leading-relaxed">"Ship ugly. Learn fast. Document everything. The only way to fail is to stop."</p>
          <p><span className="text-white">$</span> echo $STATUS</p>
          <p className="text-accent">building in public · day {new Date().getDate()} · no days off</p>
        </div>
        <div className="mt-5 text-[11px] text-muted">// Click anywhere to exit founder mode</div>
      </div>
    </div>
  );
}
