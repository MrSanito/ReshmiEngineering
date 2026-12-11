import React from "react";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-24 px-6 md:px-16 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-600 opacity-[0.02] blur-[100px]"></div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-12 border-b border-white/5 pb-10">
        {/* Brand Column */}
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-3 mb-6 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white font-black text-xl shadow-lg ring-1 ring-white/20 group-hover:scale-105 transition-transform">
              R
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              {COMPANY.name}
            </span>
          </Link>
          <p className="text-base leading-relaxed mb-6 font-light max-w-md">
            Precision Lathe and CNC machining partner delivering accurate turning,
            milling, threading, boring, and multi-axis job work for industrial
            components.
          </p>
        </div>

        {/* Machining Processes */}
        <div>
          <h3 className="text-white font-semibold mb-4">Machining</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/categories/lathe-machine-processes" className="hover:text-orange-400 transition-colors">
                Lathe Machine Processes
              </Link>
            </li>
            <li>
              <Link href="/categories/cnc-machine-processes" className="hover:text-orange-400 transition-colors">
                CNC Machine Processes
              </Link>
            </li>
            <li>
              <Link href="/products/cnc-turning" className="hover:text-orange-400 transition-colors">
                CNC Turning
              </Link>
            </li>
            <li>
              <Link href="/products/cnc-milling" className="hover:text-orange-400 transition-colors">
                CNC Milling
              </Link>
            </li>
            <li>
              <Link href="/products/cnc-multi-axis-machining" className="hover:text-orange-400 transition-colors">
                CNC Multi-Axis Machining
              </Link>
            </li>
            <li className="pt-2">
              <Link href="/categories" className="text-orange-500 font-medium hover:underline inline-flex items-center gap-1">
                All 27 Processes &rarr;
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/#Services_Section" className="hover:text-orange-400 transition-colors">Services</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-orange-400 transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div>
          <h3 className="text-white font-semibold mb-4">Connect</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">Call Us</span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-white text-base font-medium hover:text-orange-500 transition-colors tracking-wide"
                >
                  {phone.display}
                </a>
              ))}
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">WhatsApp</span>
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I have a machining inquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 text-base font-medium hover:text-green-400 transition-colors flex items-center gap-2"
              >
                Chat on WhatsApp &rarr;
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-6 text-sm text-gray-400">
        <p>© 2026 {COMPANY.name}. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/about" className="hover:text-white transition-colors">Quality Standards</Link>
          <Link href="/categories" className="hover:text-white transition-colors">Capabilities</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Get Quote</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
