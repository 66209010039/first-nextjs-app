"use client";

import { useState } from "react";

const services = [
  {
    id: "web",
    category: "web",
    badge: "Next.js • Tailwind",
    icon: "🌐",
    title: "พัฒนาเว็บไซต์",
    detail: "สร้างเว็บไซต์ด้วย Next.js และ Tailwind CSS ที่รองรับทุกขนาดหน้าจอ โหลดไว และเป็นระเบียบ",
  },
  {
    id: "mobile",
    category: "mobile",
    badge: "Mobile-First • Sidebar",
    icon: "📱",
    title: "พัฒนาแอปมือถือ",
    detail: "ออกแบบหน้าจอและประสบการณ์ใช้งานที่เน้นมือถือเป็นหลัก กดง่าย ลื่นไหลทุกขนาดจอ",
  },
  {
    id: "design",
    category: "design",
    badge: "Dark UI • Semantic",
    icon: "🎨",
    title: "ออกแบบ UI/UX",
    detail: "จัดวางเลย์เอาต์ สีสัน และโครงสร้างเนื้อหาให้ทันสมัย อ่านง่าย และสื่อสารชัดเจน",
  },
];

const filters = [
  { key: "all", label: "ทั้งหมด (3)" },
  { key: "web", label: "เว็บไซต์" },
  { key: "mobile", label: "มือถือ" },
  { key: "design", label: "UI/UX" },
];

export default function Services() {
  const [selected, setSelected] = useState("all");

  const visibleServices =
    selected === "all"
      ? services
      : services.filter((item) => item.category === selected);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
            SERVICES & FILTER
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">บริการของฉัน</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelected(tab.key)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selected === tab.key
                  ? "bg-brand text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.35)]"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {visibleServices.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-24 rounded-2xl border border-slate-800 bg-panel/90 p-6 shadow-lg transition hover:-translate-y-1 hover:border-cyan-400/50"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-3xl">{item.icon}</span>
              <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                {item.badge}
              </span>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-white">{item.title}</h2>
            <p className="text-sm leading-relaxed text-slate-400">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}