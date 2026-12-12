import React from "react";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-10 border-b border-white/10 pb-12">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-lg shadow-sm group-hover:bg-blue-500 transition-colors">
              R
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              {COMPANY.name}
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-md text-slate-400">
            Contract lathe job work and precision CNC machining for custom shafts, sleeves, housings, threads, and multi-axis industrial parts.
          </p>
          <p className="text-xs font-medium text-slate-400">
            Shop Hours: <span className="text-slate-200">{COMPANY.hours}</span>
          </p>
        </div>

        {/* Machining Processes */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Divisions
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/categories/lathe-machine-processes" className="hover:text-sky-400 transition-colors">
                Lathe Machine Processes
              </Link>
            </li>
            <li>
              <Link href="/categories/cnc-machine-processes" className="hover:text-sky-400 transition-colors">
                CNC Machine Processes
              </Link>
            </li>
            <li>
              <Link href="/products/turning" className="hover:text-sky-400 transition-colors">
                Conventional Turning
              </Link>
            </li>
            <li>
              <Link href="/products/cnc-milling" className="hover:text-sky-400 transition-colors">
                CNC Milling
              </Link>
            </li>
            <li>
              <Link href="/products/cnc-multi-axis-machining" className="hover:text-sky-400 transition-colors">
                CNC Multi-Axis Machining
              </Link>
            </li>
            <li className="pt-1">
              <Link href="/categories" className="text-sky-400 font-semibold hover:underline inline-flex items-center gap-1">
                All 27 Processes &rarr;
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/" className="hover:text-sky-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/#Services_Section" className="hover:text-sky-400 transition-colors">Capabilities</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sky-400 transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-400 transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Direct Lines
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Call Us
              </span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-white text-sm font-medium hover:text-sky-400 transition-colors tabular-nums"
                >
                  {phone.display}
                </a>
              ))}
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                WhatsApp
              </span>
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I have a machining inquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 text-sm font-semibold hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5"
              >
                Chat on WhatsApp &rarr;
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs sm:text-sm text-slate-400">
        <p>&copy; 2026 {COMPANY.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/about" className="hover:text-white transition-colors">Quality Standards</Link>
          <Link href="/categories" className="hover:text-white transition-colors">Process Catalog</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Request Quote</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
