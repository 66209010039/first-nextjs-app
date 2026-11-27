import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({ subsets: ["thai", "latin"] });

export const metadata = {
  title: "SN.dev | เชษฐา เสริมแก้ว Hi-Tech Portfolio",
  description: "พอร์ตโฟลิโอ SN พัฒนาเว็บยุคใหม่ด้วย Next.js, Docker, Git และ Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className="dark">
      <body
        className={`${notoSansThai.className} cyber-grid flex min-h-screen flex-col bg-surface text-slate-100 antialiased selection:bg-brand/30 selection:text-cyan-200`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}