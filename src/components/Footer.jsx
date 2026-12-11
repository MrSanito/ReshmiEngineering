import React from "react";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 px-6 md:px-16 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600 opacity-[0.04] blur-[110px]"></div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-12 border-b border-white/10 pb-12">
        {/* Brand Column */}
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-3 mb-6 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 text-white font-black text-xl shadow-lg ring-1 ring-white/20 group-hover:scale-105 transition-transform">
              R
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              {COMPANY.name}
            </span>
          </Link>
          <p className="text-base leading-relaxed mb-6 font-light max-w-md text-slate-400">
            Contract lathe job work and precision CNC machining for custom shafts, sleeves, housings, threads, and multi-axis industrial parts.
          </p>
        </div>

        {/* Machining Processes */}
        <div>
          <h3 className="text-white font-semibold mb-4">Divisions</h3>
          <ul className="space-y-2.5 text-sm">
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
            <li className="pt-2">
              <Link href="/categories" className="text-sky-400 font-medium hover:underline inline-flex items-center gap-1">
                All 27 Processes &rarr;
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2.5 text-sm">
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
          <h3 className="text-white font-semibold mb-4">Direct Lines</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Call Us</span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-white text-base font-medium hover:text-sky-400 transition-colors tracking-wide"
                >
                  {phone.display}
                </a>
              ))}
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">WhatsApp</span>
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I have a machining inquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 text-base font-medium hover:text-emerald-300 transition-colors flex items-center gap-2"
              >
                Chat on WhatsApp &rarr;
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-6 text-sm text-slate-500">
        <p>© 2026 {COMPANY.name}. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/about" className="hover:text-white transition-colors">Quality Standards</Link>
          <Link href="/categories" className="hover:text-white transition-colors">Process Catalog</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Request Quote</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
