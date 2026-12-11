import React from "react";
import Link from "next/link";
import { CheckCircle, Wrench, Cpu, ArrowRight } from "lucide-react";
import { COMPANY } from "src/lib/contacts";
import Reveal from "src/components/Reveal";

export const metadata = {
  title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
  description:
    "Discover how Reshmi Engineering delivers reliable conventional Lathe Machine Processes and programmable CNC Machine Processes for custom industrial components.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/about`,
  },
  openGraph: {
    title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
    description:
      "Contract lathe machining and multi-axis CNC machining across 27 metal-cutting operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
    description:
      "Dedicated Lathe Machine Processes and CNC Machine Processes.",
  },
};

const AboutPage = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/Hero.jpg')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center animate-fade-in-up">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-4">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Built Around Precision &amp; Fit
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            Reshmi Engineering pairs hands-on conventional lathe mastery with modern CNC repeatability across 27 dedicated metal-cutting processes.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Conventional Versatility Meets CNC Speed
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Every job at Reshmi Engineering begins with drawing verification—whether a single maintenance shaft needs step turning and single-point threading on a lathe, or a multi-batch manifold block requires CNC pocketing, rigid tapping, and multi-axis milling.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              We machine Mild Steel, Stainless Steel (304 / 316), EN-series Alloy Steels, Cast Iron, Brass, Bronze, and Aluminium with direct micrometer, bore gauge, and Go/No-Go thread checks before dispatch.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-6 py-3.5 rounded-xl font-semibold smooth-btn shadow-lg shadow-blue-600/20 hover:-translate-y-0.5"
            >
              Discuss Your Drawing <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={100} className="relative">
            <img
              src="/Hero.jpg"
              alt="Reshmi Engineering Machining Center"
              className="rounded-3xl shadow-2xl w-full object-cover h-[400px] border border-slate-200 dark:border-white/10"
            />
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-white/10 hidden md:block">
              <p className="text-4xl font-black text-blue-600 dark:text-sky-400">27</p>
              <p className="text-slate-600 dark:text-slate-300 font-semibold text-sm">
                Lathe &amp; CNC Processes
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-50 dark:bg-slate-900/60 py-20 px-6 transition-colors duration-300 border-t border-slate-200/70 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              Core Shop Standards
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
              Clean surface finishes, concentric bores, and responsive communication across phone and WhatsApp.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            <Reveal delay={0}>
              <div className="h-full bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/70 dark:border-white/10 smooth-card hover:-translate-y-1">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-950/60 rounded-xl flex items-center justify-center mb-6">
                  <Wrench className="w-7 h-7 text-blue-600 dark:text-sky-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  12 Lathe Operations
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  Turning, facing, step turning, taper turning, thread cutting, grooving, parting, knurling, boring, drilling, chamfering, and reaming.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/70 dark:border-white/10 smooth-card hover:-translate-y-1">
                <div className="w-14 h-14 bg-cyan-100 dark:bg-cyan-950/60 rounded-xl flex items-center justify-center mb-6">
                  <Cpu className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  15 CNC Operations
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  CNC turning, facing, milling, drilling, boring, threading, grooving, parting, contour machining, taper turning, reaming, tapping, pocketing, profiling, and multi-axis machining.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="h-full bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/70 dark:border-white/10 smooth-card hover:-translate-y-1">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl flex items-center justify-center mb-6">
                  <CheckCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  Verified Fitment
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  Inspected with micrometers, internal bore gauges, and thread pitch gauges so components assemble smoothly without field rework.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
