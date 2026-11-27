"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  { href: "/services#web", label: "พัฒนาเว็บไซต์" },
  { href: "/services#mobile", label: "พัฒนาแอปมือถือ" },
  { href: "/services#design", label: "ออกแบบ UI/UX" },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setSidebarOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-slate-950/80 text-white backdrop-blur-md">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
      >
        <Link
          href="/"
          onClick={closeMenus}
          className="flex items-center gap-2 text-lg font-bold tracking-wide"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_12px_#06b6d4]" />
          <span>
            Chetsada<span className="text-brand">.dev</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm md:flex">
          <li>
            <Link href="/" className="text-slate-300 transition hover:text-brand">
              หน้าแรก
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-slate-300 transition hover:text-brand">
              เกี่ยวกับฉัน
            </Link>
          </li>
          <li className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-controls="services-menu"
              className="flex items-center gap-1 text-slate-300 transition hover:text-brand"
            >
              บริการ
              <span
                className={`transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-brand" : ""
                }`}
              >
                ▾
              </span>
            </button>
            {dropdownOpen && (
              <ul
                id="services-menu"
                className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-cyan-500/25 bg-slate-900/95 py-2 text-slate-200 shadow-2xl backdrop-blur-md"
              >
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="block px-4 py-2.5 text-sm transition hover:bg-cyan-500/10 hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link
              href="/contact"
              className="rounded-lg border border-cyan-400/40 bg-brand px-4 py-2 font-semibold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.35)] transition hover:bg-brand-dark hover:text-white"
            >
              ติดต่อฉัน
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="เปิดเมนู"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-sidebar"
          className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xl text-cyan-300 transition hover:border-brand md:hidden"
        >
          ☰
        </button>
      </nav>

      {sidebarOpen && (
        <div
          onClick={closeMenus}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs md:hidden"
        />
      )}

      <nav
        id="mobile-sidebar"
        aria-label="เมนูสำหรับมือถือ"
        inert={!sidebarOpen}
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-cyan-500/20 bg-slate-950 p-6 transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
          <span className="text-lg font-bold text-brand">SYSTEM MENU</span>
          <button
            type="button"
            onClick={closeMenus}
            aria-label="ปิดเมนู"
            className="rounded-lg border border-slate-700 px-2.5 py-1 text-lg text-slate-300 hover:border-brand hover:text-white"
          >
            ✕
          </button>
        </div>
        <ul className="space-y-2 text-sm">
          <li>
            <Link
              href="/"
              onClick={closeMenus}
              className="block rounded-lg px-3 py-2.5 text-slate-200 transition hover:bg-cyan-500/10 hover:text-brand"
            >
              หน้าแรก
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={closeMenus}
              className="block rounded-lg px-3 py-2.5 text-slate-200 transition hover:bg-cyan-500/10 hover:text-brand"
            >
              เกี่ยวกับฉัน
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-slate-200 transition hover:bg-cyan-500/10 hover:text-brand"
            >
              <span>บริการ</span>
              <span
                className={`transition-transform ${
                  dropdownOpen ? "rotate-180 text-brand" : ""
                }`}
              >
                ▾
              </span>
            </button>
            {dropdownOpen && (
              <ul className="ml-3 mt-1 space-y-1 border-l border-cyan-500/30 pl-3">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-slate-300 transition hover:bg-cyan-500/10 hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li className="pt-2">
            <Link
              href="/contact"
              onClick={closeMenus}
              className="block rounded-lg bg-brand px-3 py-2.5 text-center font-semibold text-slate-950 transition hover:bg-brand-dark hover:text-white"
            >
              ติดต่อฉัน
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}