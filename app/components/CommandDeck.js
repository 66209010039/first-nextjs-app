"use client";

import { useState } from "react";

const skills = [
  { name: "Next.js & React", level: "85%", note: "App Router, Server/Client Components" },
  { name: "Tailwind CSS v4", level: "90%", note: "Mobile-First, @theme, Responsive Grid" },
  { name: "Docker & Compose", level: "80%", note: "Containerized Dev & Production Build" },
  { name: "Git & GitHub Flow", level: "85%", note: "Branching, Merging, Commit History" },
];

const quickCommands = [
  { label: "Dev Up", cmd: "docker compose up -d" },
  { label: "Lint Check", cmd: "docker compose exec app npm run lint" },
  { label: "Git Log", cmd: "git log --oneline -n 5" },
];

export default function CommandDeck() {
  const [activeTab, setActiveTab] = useState("skills");
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = async (text, tag) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(tag);
      setTimeout(() => setCopiedText(""), 1800);
    } catch {
      setCopiedText("copy-failed");
    }
  };

  return (
    <section
      aria-labelledby="deck-title"
      className="mx-auto max-w-6xl px-4 pb-16"
    >
      <div className="rounded-3xl border border-cyan-500/25 bg-panel/95 p-6 shadow-[0_0_50px_rgba(6,182,212,0.08)] md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              INTERACTIVE MODULE
            </p>
            <h2 id="deck-title" className="text-2xl font-bold text-white">
              Chetsada Command Deck
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("skills")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === "skills"
                  ? "bg-brand text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50"
              }`}
            >
              ⚡ Skill Matrix
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("commands")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === "commands"
                  ? "bg-brand text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50"
              }`}
            >
              ⌘ Quick CLI
            </button>
            <button
              type="button"
              onClick={() => handleCopy("69319010007@bncc.ac.th", "email")}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              {copiedText === "email" ? "✓ ก๊อปอีเมลแล้ว!" : "✉ Copy Email"}
            </button>
          </div>
        </div>

        {activeTab === "skills" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold text-white">{skill.name}</span>
                  <span className="font-mono text-xs font-bold text-cyan-300">
                    {skill.level}
                  </span>
                </div>
                <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-cyan-400 to-indigo-400"
                    style={{ width: skill.level }}
                  />
                </div>
                <p className="text-xs text-slate-400">{skill.note}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {quickCommands.map((item) => (
              <div
                key={item.cmd}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 sm:flex-row sm:items-center"
              >
                <div className="font-mono text-xs sm:text-sm">
                  <span className="mr-2 rounded bg-cyan-500/15 px-2 py-0.5 text-cyan-300">
                    {item.label}
                  </span>
                  <span className="text-slate-200">{item.cmd}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.cmd, item.cmd)}
                  className="shrink-0 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:border-brand"
                >
                  {copiedText === item.cmd ? "Copied ✓" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}