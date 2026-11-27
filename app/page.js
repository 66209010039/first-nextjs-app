"use client";

import { useState } from "react";
import Link from "next/link";
import CommandDeck from "./components/CommandDeck";

const features = [
  {
    icon: "⚡",
    title: "Next.js App Router",
    detail: "จัดโครงสร้างหน้าเว็บแยก Route ชัดเจน โหลดไว พร้อม SEO และ Metadata เต็มระบบ",
  },
  {
    icon: "🐳",
    title: "Dockerized Workflow",
    detail: "รันสภาพแวดล้อมใน Container เดียวกันทุกเครื่อง ลดปัญหาเครื่องพังหรือตั้งค่าไม่ตรงกัน",
  },
  {
    icon: "🎨",
    title: "Tailwind CSS v4 + @theme",
    detail: "ออกแบบ Responsive แบบ Mobile-First พร้อมกำหนดสีประจำแบรนด์และเอฟเฟกต์แบบทันสมัย",
  },
  {
    icon: "🔀",
    title: "Git & Branch Discipline",
    detail: "แตก Feature Branch, Commit ชัดเจน และ Merge กลับ main อย่างเป็นระบบ",
  },
];

const labs = [
  {
    id: "lab-1",
    name: "SN Responsive Grid Engine",
    tag: "UI",
    status: "DEPLOYED",
    desc: "จัดเลย์เอาต์ 1 -> 2 -> 3/4 คอลัมน์ด้วย Tailwind breakpoints แบบไม่มีแถบเลื่อนแนวนอนบน 375px",
  },
  {
    id: "lab-2",
    name: "Docker Dev + LAN Bridge",
    tag: "Docker",
    status: "ACTIVE",
    desc: "รัน Next.js บน Docker Compose พร้อมตั้งค่า allowedDevOrigins สำหรับเปิดเทสบนมือถือผ่าน Wi-Fi",
  },
  {
    id: "lab-3",
    name: "App Router & Multi-Page Flow",
    tag: "Next.js",
    status: "READY",
    desc: "เชื่อมหน้าหลัก, /about, /services และ /contact เข้าด้วยกันพร้อม Navbar Dropdown และ Mobile Sidebar",
  },
  {
    id: "lab-4",
    name: "Cyber Dark Neon Theme",
    tag: "UI",
    status: "ACTIVE",
    desc: "กำหนดตัวแปรสีใน @theme พร้อมพื้นหลังตาราง Grid และปุ่มแอ็กชันโทน Cyan / Slate",
  },
];

const labTags = ["All", "Next.js", "Docker", "UI"];

export default function Home() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [query, setQuery] = useState("");

  const filteredLabs = labs.filter((item) => {
    const matchTag = selectedTag === "All" || item.tag === selectedTag;
    const q = query.trim().toLowerCase();
    const matchText =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchTag && matchText;
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-cyan-500/15 bg-linear-to-b from-cyan-950/35 via-slate-950/60 to-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              SN SYSTEM • ONLINE & READY
            </div>

            <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              SN
              <br />
              <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Hi-Tech Web Builder
              </span>
            </h1>

            <p className="mb-8 text-base leading-relaxed text-slate-300 md:text-lg">
              พอร์ตโฟลิโอของเชษฐา เสริมแก้ว นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ สายลุยพัฒนาเว็บยุคใหม่
              เน้น UI เท่ ๆ ใช้งานลื่น และทำงานร่วมกับ Docker + Git ได้อย่างมั่นใจ
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="/services"
                className="rounded-xl bg-brand px-6 py-3 font-semibold text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.4)] transition hover:bg-brand-dark hover:text-white"
              >
                สำรวจบริการของฉัน
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                เกี่ยวกับฉัน
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto w-full max-w-md rounded-2xl border border-cyan-500/25 bg-slate-900/90 p-5 shadow-[0_0_40px_rgba(6,182,212,0.12)]"
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-xs text-cyan-400">sn-core.sh</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs text-slate-300">
              <p>
                <span className="text-emerald-400">$</span> docker compose up -d
              </p>
              <p className="text-slate-400">✔ SN container is running on :3000</p>
              <p>
                <span className="text-emerald-400">$</span> git switch main && git status
              </p>
              <p className="text-cyan-300">✔ Clean workspace • Tailwind v4 active</p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-center">
                <p className="text-lg font-bold text-cyan-300">100%</p>
                <p className="text-[11px] text-slate-400">Responsive</p>
              </div>
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 text-center">
                <p className="text-lg font-bold text-indigo-300">v4</p>
                <p className="text-[11px] text-slate-400">Tailwind</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-center">
                <p className="text-lg font-bold text-emerald-300">Git</p>
                <p className="text-[11px] text-slate-400">Workflow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
            CORE CAPABILITIES
          </p>
          <h2 id="features-title" className="text-3xl font-bold text-white">
            สิ่งที่ผมกำลังเรียนรู้และใช้งานจริง
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-slate-800 bg-panel/90 p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.12)]"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/20 bg-slate-900 text-2xl transition group-hover:scale-105">
                {item.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <CommandDeck />

      <section aria-labelledby="labs-title" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl border border-slate-800 bg-panel/90 p-6 md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                LIVE MODULE SEARCH
              </p>
              <h2 id="labs-title" className="text-2xl font-bold text-white">
                SN Lab & Build Modules
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาโมดูล เช่น docker, grid..."
                aria-label="ค้นหาโมดูล"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-brand focus:outline-none sm:w-60"
              />
              <div className="flex flex-wrap gap-1.5">
                {labTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      selectedTag === tag
                        ? "bg-brand text-slate-950"
                        : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredLabs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              ไม่พบโมดูลที่ตรงกับคำค้นหา ลองพิมพ์คำอื่นหรือกดปุ่ม <span className="text-cyan-300">All</span> ดูครับ
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredLabs.map((lab) => (
                <article
                  key={lab.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/75 p-5 transition hover:border-cyan-400/40"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-white">{lab.name}</h3>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                      {lab.status}
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-slate-400">{lab.desc}</p>
                  <span className="inline-block rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                    #{lab.tag}
                  </span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}