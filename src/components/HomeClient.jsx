"use client";

import ProductCategories from "src/components/ProductCategories";
import Reveal from "src/components/Reveal";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LeadForm from "src/components/LeadForm";
import { categories } from "src/app/data/data";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";
import { ArrowRight, CheckCircle2, Layers, Gauge, Phone, Ruler, MessageCircle } from "lucide-react";

const featuredProcessIds = [
  "turning",
  "step-turning",
  "thread-cutting",
  "knurling",
  "cnc-turning",
  "cnc-milling",
  "cnc-contour-machining",
  "cnc-multi-axis-machining",
];

const allProcesses = categories.flatMap((cat) =>
  cat.products.map((p) => ({ ...p, categoryName: cat.name, categoryId: cat.id }))
);

const featuredProcesses = featuredProcessIds
  .map((id) => allProcesses.find((p) => p.id === id))
  .filter(Boolean);

const highlights = [
  {
    icon: Ruler,
    title: "Drawing-to-Part Execution",
    desc: "Machine directly from CAD models (STEP/DXF), PDF prints, or worn sample parts.",
  },
  {
    icon: Layers,
    title: "Multi-Alloy Stock Readiness",
    desc: "MS, SS 304/316, EN8/EN19/EN24, Brass, Bronze, Cast Iron, and Aluminium.",
  },
  {
    icon: Gauge,
    title: "Gauge & Micrometer Checked",
    desc: "Verified bore fits, pitch gauges, runout limits, and surface smoothness.",
  },
  {
    icon: CheckCircle2,
    title: "Prototype to Batch Runs",
    desc: "Flexible setup for single urgent spares and repeatable production orders.",
  },
];

const shopLedger = [
  { label: "Conventional Lathe", value: "12 Operations" },
  { label: "CNC Machining", value: "15 Operations" },
  { label: "CNC Repeatability", value: "±0.005 mm" },
  { label: "Order Volume", value: "1 – 10,000+ pcs" },
];

const workflowSteps = [
  {
    title: "Send Drawing or Sample",
    desc: "Share dimensions, material grade, and batch size via WhatsApp or phone.",
  },
  {
    title: "Lathe & CNC Process Planning",
    desc: "Select conventional lathe or CNC toolpaths for tight fit and predictable cycle time.",
  },
  {
    title: "Machining & Gauge Inspection",
    desc: "Checked with micrometers, bore gauges, and Go/No-Go threads prior to dispatch.",
  },
];

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomeClient() {
  const [open, setOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <>
      {/* Industrial Workshop Hero */}
      <section
        ref={heroRef}
        id="HeroSection"
        className="relative min-h-[86vh] flex items-center pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950 border-b border-white/10"
      >
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <Image
            src="/Hero.jpg"
            alt="Reshmi Engineering CNC Turning and Milling Center"
            fill
            priority
            quality={80}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/88 to-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end"
          >
            <div className="lg:col-span-7 space-y-6">
              <motion.h1
                variants={heroItem}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.06] tracking-[-0.025em] text-balance"
              >
                Turning Raw Metal{" "}
                <span className="text-sky-400 block sm:inline">Into Exact Parts.</span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
              >
                From conventional lathe turning, taper cuts, knurling, and thread cutting to multi-axis CNC contouring, pocketing, and rigid tapping—built to fit right the first time.
              </motion.p>

              <motion.div
                variants={heroItem}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Link
                  href="/categories"
                  className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2 shadow-lg shadow-slate-950/30 smooth-btn group"
                >
                  Explore 27 Processes
                  <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="h-12 px-6 rounded-xl border border-white/25 bg-slate-900/75 hover:bg-slate-800 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center backdrop-blur-md smooth-btn"
                >
                  Get Quick Quote
                </button>

                <a
                  href={COMPANY.phones[0].href}
                  className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-sky-300 hover:text-white smooth-link tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  {COMPANY.phones[0].display}
                </a>
              </motion.div>
            </div>

            {/* Shop Specification Ledger */}
            <motion.div variants={heroItem} className="lg:col-span-5">
              <div className="bg-slate-900/85 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300 whitespace-nowrap">
                    Shop Floor Capacity
                  </span>
                  <span className="text-xs text-slate-300 font-medium whitespace-nowrap">
                    {COMPANY.hours}
                  </span>
                </div>
                <dl className="divide-y divide-white/10">
                  {shopLedger.map((row) => (
                    <div key={row.label} className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-sm text-slate-300">{row.label}</dt>
                      <dd className="text-sm sm:text-base font-bold text-white tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Workshop Capabilities Band */}
      <section
        id="Services_Section"
        className="py-18 sm:py-22 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-white/10 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
              Built for Drawing-to-Part Execution
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              Every job is reviewed against print tolerances, concentricity targets, and alloy machinability before setup starts on the lathe or CNC floor.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
              >
                Review Shop Standards
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 50}>
                  <div className="py-5 flex items-start gap-4 sm:gap-5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-sky-400/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed max-w-xl">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Division Filter + Complete 27-Process Directory */}
      <ProductCategories />

      {/* Direct Quote Strip */}
      <section className="py-20 bg-slate-950 text-white border-y border-white/10">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-balance">
            Have a Technical Print or Sample Part?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Send your dimensions, alloy specification, or CAD model for quick lathe or CNC job work pricing and lead-time estimation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              className="w-full sm:w-auto h-12 px-7 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 shadow-sm smooth-btn group"
              onClick={() => setOpen(true)}
            >
              Submit Inquiry Form
              <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
            </button>
            <a
              href={getWhatsAppUrl("Hi Reshmi Engineering, I'd like a quote for Lathe / CNC machining.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-7 rounded-xl border border-white/25 bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 smooth-btn tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              WhatsApp {COMPANY.phones[0].display}
            </a>
          </div>

          <LeadForm open={open} onOpenChange={setOpen} />
        </Reveal>
      </section>

      {/* Featured Operations Grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
                Featured Machining Processes
              </h2>
              <p className="mt-2.5 text-slate-600 dark:text-slate-400 text-base max-w-2xl">
                Key lathe and CNC capabilities trusted for shafts, bushings, flanges, threads, and complex machined parts.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline shrink-0"
            >
              View All 27 Processes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProcesses.map((process, idx) => (
              <Reveal key={process.id} delay={(idx % 4) * 50}>
                <Link
                  href={`/products/${process.id}`}
                  className="group h-full bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-white/10 hover:border-blue-500/50 shadow-sm hover:shadow-lg smooth-card flex flex-col"
                >
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-4">
                    <Image
                      src={process.image || "/Hero.jpg"}
                      alt={process.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                      className="object-cover smooth-img group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-sm text-sky-300 border border-white/15 font-semibold text-[11px]">
                      {process.categoryName}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1.5 group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link line-clamp-1">
                    {process.name}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {process.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Custom Quote
                    </span>
                    <span className="text-blue-600 dark:text-sky-400 text-sm font-semibold inline-flex items-center gap-1 smooth-link group-hover:translate-x-0.5">
                      Specs
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Workflow */}
      <section className="bg-white dark:bg-slate-950 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900">
              <div className="aspect-[4/3] overflow-hidden group">
                <Image
                  src="/categories/dies.png"
                  alt="Precision Machined Components, Blueprints, and Vernier Inspection at Reshmi Engineering"
                  width={800}
                  height={600}
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="w-full h-full object-cover smooth-img group-hover:scale-105"
                />
              </div>
              <div className="px-5 py-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Dual Shop Floor: Lathe + CNC
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  Single spares to batch runs
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight text-balance">
              Consistent Tolerances from First Off to Batch Completion
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-base leading-relaxed">
              Reshmi Engineering pairs skilled conventional lathe setups with repeatable CNC machining programs so every component matches your assembly fit without rework.
            </p>

            <ol className="space-y-4 mb-8">
              {workflowSteps.map((w, idx) => (
                <li
                  key={w.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10"
                >
                  <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {w.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {w.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href="/about"
              className="h-11 px-6 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white font-semibold text-sm inline-flex items-center gap-2 smooth-btn group"
            >
              More About Reshmi Engineering
              <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
