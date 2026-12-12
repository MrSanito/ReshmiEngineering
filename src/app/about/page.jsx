import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Wrench, Cpu, ArrowRight } from "lucide-react";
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
      <section className="relative bg-slate-950 text-white py-20 sm:py-24 px-4 sm:px-6 overflow-hidden border-b border-white/10">
        <Image
          src="/Hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
        <div className="relative z-10 max-w-7xl mx-auto animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight text-balance max-w-3xl">
            Built Around Precision &amp; Fit
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Reshmi Engineering pairs hands-on conventional lathe mastery with modern CNC repeatability across 27 dedicated metal-cutting processes.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="md:col-span-6 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
              Conventional Versatility Meets CNC Repeatability
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
              Every job at Reshmi Engineering begins with drawing verification—whether a single maintenance shaft needs step turning and single-point threading on a lathe, or a multi-batch manifold block requires CNC pocketing, rigid tapping, and multi-axis milling.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
              We machine Mild Steel, Stainless Steel (304 / 316), EN-series Alloy Steels, Cast Iron, Brass, Bronze, and Aluminium with direct micrometer, bore gauge, and Go/No-Go thread checks before dispatch.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold text-sm smooth-btn shadow-sm"
              >
                Discuss Your Drawing
                <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-white/10 px-5 py-3 rounded-xl font-semibold text-sm smooth-btn"
              >
                Explore 27 Processes
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} className="md:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/categories/misc.png"
                  alt="Precision Leadscrews, Machined Housings, and Caliper Inspection at Reshmi Engineering"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="px-5 py-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                  27 Lathe &amp; CNC Operations
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  Direct Print-to-Part Execution
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Shop Standards & Divisions */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-18 sm:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Core Shop Standards
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              Clean surface finishes, concentric bores, and responsive communication across phone and WhatsApp.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            <Reveal delay={0}>
              <div className="h-full bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-sky-400/20 rounded-xl flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                      12 Lathe Operations
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Turning, facing, step turning, taper turning, thread cutting, grooving, parting, knurling, boring, drilling, chamfering, and reaming.
                  </p>
                </div>
                <Link
                  href="/categories/lathe-machine-processes"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                >
                  View Lathe Division
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="h-full bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200/70 dark:border-cyan-400/20 rounded-xl flex items-center justify-center">
                      <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                      15 CNC Operations
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    CNC turning, facing, milling, drilling, boring, threading, grooving, parting, contour machining, taper turning, reaming, tapping, pocketing, profiling, and multi-axis machining.
                  </p>
                </div>
                <Link
                  href="/categories/cnc-machine-processes"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                >
                  View CNC Division
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-400/20 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    Verified Fitment Before Dispatch
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Every batch is inspected with calibrated micrometers, internal bore gauges, and Go/No-Go thread pitch gauges so components assemble cleanly without field rework.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="shrink-0 h-11 px-5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
              >
                Request Shop Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
