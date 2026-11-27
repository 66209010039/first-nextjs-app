export const metadata = {
  title: "ติดต่อฉัน | เชษฐา เสริมแก้ว",
  description: "ช่องทางการติดต่อและส่งข้อความถึงเชษฐา เสริมแก้ว",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
          CONTACT CHANNEL
        </p>
        <h1 className="mb-3 text-3xl font-bold text-white md:text-4xl">ติดต่อฉัน</h1>
        <p className="text-slate-400">
          หากมีคำถาม ข้อเสนอแนะ หรือต้องการพูดคุยเรื่องงาน สามารถติดต่อได้ตามช่องทางด้านล่างครับ
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-panel/90 p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-semibold text-white">ช่องทางติดต่อ</h2>
          <address className="not-italic space-y-3 text-sm text-slate-300">
            <p>
              <span className="text-slate-400">ชื่อ:</span>{" "}
              <strong className="text-white">เชษฐา เสริมแก้ว</strong>
            </p>
            <p>
              <span className="text-slate-400">อีเมล:</span>{" "}
              <a
                href="mailto:69319010007@bncc.ac.th"
                className="text-brand underline hover:text-cyan-300"
              >
                69319010007@bncc.ac.th
              </a>
            </p>
            <p>
              <span className="text-slate-400">ที่อยู่:</span>{" "}
              <span className="text-white">กรุงเทพมหานคร, ประเทศไทย</span>
            </p>
          </address>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-panel/90 p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-semibold text-white">ส่งข้อความ</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                ชื่อของคุณ
              </label>
              <input
                id="name"
                type="text"
                placeholder="กรอกชื่อ"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                ข้อความ
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="พิมพ์ข้อความที่ต้องการติดต่อ..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-brand focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:bg-brand-dark hover:text-white"
            >
              ส่งข้อความ
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}