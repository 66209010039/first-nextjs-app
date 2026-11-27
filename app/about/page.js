import Link from "next/link";

export const metadata = {
  title: "เกี่ยวกับฉัน | เชษฐา เสริมแก้ว",
  description: "แนะนำตัว สายการเรียน และแนวทางการพัฒนาเว็บของเชษฐา เสริมแก้ว",
};

const highlights = [
  { label: "ระดับการศึกษา", value: "ปวส. สาขาเทคโนโลยีสารสนเทศ" },
  { label: "สายงานที่สนใจ", value: "Front-End & Full-Stack Web" },
  { label: "เครื่องมือหลัก", value: "Next.js, Tailwind CSS, Docker, Git" },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <div className="rounded-3xl border border-cyan-500/20 bg-panel/90 p-8 shadow-2xl md:p-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
          ABOUT PROFILE
        </p>
        <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">
          ยินดีต้อนรับสู่เว็บไซต์ของเชษฐา (Nakeky)
        </h1>
        <p className="mb-8 max-w-3xl leading-relaxed text-slate-300">
          สวัสดีครับ ผมเชษฐา เสริมแก้ว นักศึกษาระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ
          กำลังฝึกฝนการสร้างเว็บแอปพลิเคชันด้วย Next.js จัดสไตล์ด้วย Tailwind CSS
          และรันบน Docker Container ให้ทำงานได้ลื่นไหลทุกหน้าจอ
        </p>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
            >
              <h2 className="mb-1 text-xs font-medium text-cyan-400">{item.label}</h2>
              <p className="text-base font-semibold text-white">{item.value}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-brand-dark hover:text-white"
          >
            ← กลับหน้าแรก
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            ติดต่อฉัน
          </Link>
        </div>
      </div>
    </section>
  );
}