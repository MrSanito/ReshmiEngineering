"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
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
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pt-3 px-3 sm:px-5" : "pt-0 px-0"
        }`}
      >
        <nav
          className={`mx-auto transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-7xl h-16 rounded-2xl bg-white/85 dark:bg-slate-950/85 border border-slate-200/70 dark:border-white/10 shadow-2xl shadow-slate-950/15 backdrop-blur-xl"
              : "max-w-full h-20 rounded-none bg-white/95 dark:bg-slate-950/95 border-b border-slate-200/70 dark:border-white/5 shadow-sm backdrop-blur-md"
          }`}
        >
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-5 lg:px-8">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ scale: 1.07, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 text-white font-black text-xl shadow-lg shadow-blue-600/25 ring-1 ring-white/25"
              >
                R
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {COMPANY.name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
                  Lathe &amp; CNC Machining
                </span>
              </div>
            </Link>

            {/* Desktop Menu with Framer Motion Active Pill */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold smooth-link ${
                      active
                        ? "text-blue-600 dark:text-sky-300"
                        : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-sky-400/20 -z-10"
                      />
                    )}
                    {item.name}
                  </Link>
                );
              })}

              <a
                href={COMPANY.phones[0].href}
                className="hidden lg:inline-flex items-center gap-1.5 ml-3 mr-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 smooth-link"
              >
                <Phone className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                {COMPANY.phones[0].display}
              </a>

              <Link
                href="/contact"
                className="btn btn-primary btn-sm h-10 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 border-0 text-white font-bold shadow-md shadow-blue-600/20"
              >
                Request Quote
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
      </header>

      {/* Framer Motion Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-[9998]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              key="drawer-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 w-[280px] h-full z-[9999] flex flex-col p-6 shadow-[10px_0_50px_rgba(0,0,0,0.6)] border-r border-white/10 bg-slate-950"
            >
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                <span className="text-xl font-bold text-white uppercase tracking-widest">
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-ghost btn-sm btn-circle text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-white/10 group smooth-link"
                    >
                      <span className="text-lg font-medium text-slate-100 group-hover:text-white">
                        {item.name}
                      </span>
                      <span className="text-sky-400 group-hover:translate-x-1 smooth-link opacity-0 group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pb-8">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <button className="btn btn-primary w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 border-0 text-white font-bold shadow-[0_10px_30px_rgba(37,99,235,0.3)] uppercase tracking-wide">
                    Request Quote
                  </button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
