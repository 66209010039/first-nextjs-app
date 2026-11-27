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

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-cyan-500/15 bg-linear-to-b from-cyan-950/35 via-slate-950/60 to-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE • NEXT.JS + DOCKER READY
            </div>

            <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              เชษฐา เสริมแก้ว
              <br />
              <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Hi-Tech Web Builder
              </span>
            </h1>

            <p className="mb-8 text-base leading-relaxed text-slate-300 md:text-lg">
              นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ สายลุยพัฒนาเว็บยุคใหม่ เน้น UI เท่ ๆ ใช้งานลื่น
              และทำงานร่วมกับ Docker + Git ได้อย่างมั่นใจ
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
              <span className="text-xs font-mono text-cyan-400">portfolio.sh</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs text-slate-300">
              <p>
                <span className="text-emerald-400">$</span> docker compose up -d
              </p>
              <p className="text-slate-400">✔ Container app is running on :3000</p>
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
    </>
  );
}