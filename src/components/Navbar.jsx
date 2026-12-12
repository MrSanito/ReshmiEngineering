"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { COMPANY } from "src/lib/contacts";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Processes", href: "/categories" },
  { name: "Capabilities", href: "/#Services_Section" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pt-3 px-3 sm:px-5" : "pt-0 px-0"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-7xl h-16 rounded-2xl bg-white/90 dark:bg-slate-950/90 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-950/10 backdrop-blur-xl"
              : "max-w-full h-18 rounded-none bg-white/95 dark:bg-slate-950/95 border-b border-slate-200/80 dark:border-white/10 shadow-xs backdrop-blur-md"
          }`}
        >
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-lg shadow-sm group-hover:bg-blue-700 transition-colors">
                R
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {COMPANY.name}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-600 dark:text-sky-400">
                  Lathe &amp; CNC Machining
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold smooth-link ${
                      active
                        ? "text-blue-700 dark:text-sky-300"
                        : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-sky-400/25 -z-10"
                      />
                    )}
                    {item.name}
                  </Link>
                );
              })}

              <a
                href={COMPANY.phones[0].href}
                className="hidden lg:inline-flex items-center gap-1.5 ml-3 mr-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 smooth-link tabular-nums"
              >
                <Phone className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                {COMPANY.phones[0].display}
              </a>

              <Link
                href="/contact"
                className="h-9.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center shadow-sm smooth-btn"
              >
                Request Quote
              </Link>
            </div>

            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="p-2 rounded-xl text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[9998]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              key="drawer-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 w-[280px] h-full z-[9999] flex flex-col p-6 shadow-2xl border-r border-white/10 bg-slate-950"
            >
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                <span className="text-sm font-bold text-white uppercase tracking-[0.16em]">
                  {COMPANY.name}
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-medium transition-colors ${
                        active
                          ? "bg-blue-600/20 text-sky-300 border border-sky-400/25"
                          : "text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-4 h-4 text-sky-400" />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-auto pt-6 border-t border-white/10 space-y-3">
                <a
                  href={COMPANY.phones[0].href}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white tabular-nums"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  {COMPANY.phones[0].display}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
