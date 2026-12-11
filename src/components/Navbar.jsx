"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY } from "src/lib/contacts";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 2);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed z-50 transition-all duration-500 ${
          scrolled
            ? "top-4 left-4 right-4 h-16 rounded-2xl bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-white/10 shadow-2xl backdrop-blur-xl"
            : "top-0 left-0 right-0 h-20 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/70 dark:border-white/5 shadow-sm"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto h-full flex items-center justify-between transition-all duration-500 ${
            scrolled ? "px-5 lg:px-6" : "px-6 lg:px-8"
          }`}
        >
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 text-white font-black text-xl shadow-lg shadow-blue-600/25 ring-1 ring-white/25 group-hover:scale-105 transition-transform">
              R
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                {COMPANY.name}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
                Lathe &amp; CNC Machining
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-7">
            {[
              { name: "Home", href: "/" },
              { name: "Processes", href: "/categories" },
              { name: "Capabilities", href: "/#Services_Section" },
              { name: "About", href: "/about" },
              { name: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
              >
                {item.name}
              </Link>
            ))}

            <a
              href={COMPANY.phones[0].href}
              className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              {COMPANY.phones[0].display}
            </a>

            <Link href="/contact">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl px-5 py-2.5 text-sm font-bold shadow-md shadow-blue-600/20 transition-all hover:scale-[1.03]">
                Request Quote
              </button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-ghost btn-circle text-slate-900 dark:text-white"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-slate-950/80 z-[9998] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 left-0 w-[280px] h-full z-[9999] flex flex-col p-6 shadow-[10px_0_50px_rgba(0,0,0,0.6)] border-r border-white/10 bg-slate-950 transition-transform duration-300 ease-out transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-10 pb-4 border-b border-white/10">
          <span className="text-xl font-bold text-white uppercase tracking-widest">
            Menu
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl bg-white/5 text-white hover:bg-white/10 active:scale-95 transition-all"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { name: "Home", href: "/" },
            { name: "Processes", href: "/categories" },
            { name: "Capabilities", href: "/#Services_Section" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-white/10 group transition-all"
            >
              <span className="text-lg font-medium text-slate-100 group-hover:text-white">
                {item.name}
              </span>
              <span className="text-sky-400 group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-auto pb-8">
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            <button className="w-full rounded-xl py-4 text-base bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:from-blue-500 hover:to-cyan-500 active:scale-[0.98] transition-all uppercase tracking-wide min-h-[48px]">
              Request Quote
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
