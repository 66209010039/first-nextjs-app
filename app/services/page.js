export const metadata = {
  title: "บริการ | เชษฐา เสริมแก้ว",
  description: "รายการบริการพัฒนาเว็บไซต์ ออกแบบ UI/UX และแอปพลิเคชัน",
};

const services = [
  {
    id: "web",
    icon: "🌐",
    title: "พัฒนาเว็บไซต์",
    detail: "สร้างเว็บไซต์ด้วย Next.js และ Tailwind CSS ที่รองรับทุกขนาดหน้าจอ โหลดไว และเป็นระเบียบ",
  },
  {
    id: "mobile",
    icon: "📱",
    title: "พัฒนาแอปมือถือ",
    detail: "ออกแบบหน้าจอและประสบการณ์ใช้งานที่เน้นมือถือเป็นหลัก กดง่าย ลื่นไหลทุกขนาดจอ",
  },
  {
    id: "design",
    icon: "🎨",
    title: "ออกแบบ UI/UX",
    detail: "จัดวางเลย์เอาต์ สีสัน และโครงสร้างเนื้อหาให้ทันสมัย อ่านง่าย และสื่อสารชัดเจน",
  },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
          SERVICES
        </p>
        <h1 className="text-3xl font-bold text-white md:text-4xl">บริการของฉัน</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-24 rounded-2xl border border-slate-800 bg-panel/90 p-6 shadow-lg transition hover:-translate-y-1 hover:border-cyan-400/50"
          >
            <div className="mb-4 text-3xl">{item.icon}</div>
            <h2 className="mb-2 text-xl font-semibold text-white">{item.title}</h2>
            <p className="text-sm leading-relaxed text-slate-400">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}