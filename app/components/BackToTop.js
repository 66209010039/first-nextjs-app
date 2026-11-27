"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="เลื่อนกลับไปด้านบนสุด"
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/50 bg-slate-900/90 text-lg font-bold text-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md transition hover:-translate-y-1 hover:bg-brand hover:text-slate-950"
    >
      ↑
    </button>
  );
}