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
import { ArrowRight, CheckCircle2, Layers, Gauge, Phone, Ruler } from "lucide-react";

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

const workflowSteps = [
  {
    step: "01",
    title: "Send Drawing or Sample",
    desc: "Share dimensions, material grade, and batch size via WhatsApp or phone.",
  },
  {
    step: "02",
    title: "Lathe & CNC Process Planning",
    desc: "Selecting conventional lathe or CNC toolpaths for fastest cycle & tight fit.",
  },
  {
    step: "03",
    title: "Machining & Gauge Inspection",
    desc: "Checked across micrometers, bore gauges, and Go/No-Go threads prior to dispatch.",
  },
];

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomeClient() {
  const [open, setOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <>
      {/* Parallax Industrial Hero */}
      <section
        ref={heroRef}
        id="HeroSection"
        className="relative min-h-[92vh] flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950"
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
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/35"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"></div>
          <div className="absolute inset-0 grid-pattern opacity-20"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={heroItem} className="mb-6">
              <span className="badge badge-info badge-outline gap-2 px-4 py-3.5 text-xs font-bold uppercase tracking-[0.2em] bg-sky-500/10 text-sky-300 border-sky-400/35">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Lathe &amp; CNC Job Work Specialists
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6"
            >
              Turning Raw Metal <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
                Into Exact Parts.
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-light mb-10"
            >
              From conventional lathe turning, taper cuts, knurling, and thread cutting to multi-axis CNC contouring, pocketing, and rigid tapping—built to fit right the first time.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Link
                href="/categories"
                className="btn btn-primary btn-lg rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 border-0 px-8 text-base font-bold text-white shadow-xl shadow-blue-600/25 group"
              >
                Explore 27 Processes
                <ArrowRight className="w-5 h-5 smooth-link group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => setOpen(true)}
                className="btn btn-outline btn-lg rounded-xl border-white/25 bg-white/10 backdrop-blur-md px-8 text-base font-bold text-white hover:bg-white/20 hover:border-white/40"
              >
                Get Quick Quote
              </button>

              <a
                href={COMPANY.phones[0].href}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-sky-300 hover:text-white smooth-link"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phones[0].display}
              </a>
            </motion.div>

            {/* DaisyUI Stats Spec Ribbon */}
            <motion.div variants={heroItem}>
              <div className="stats stats-vertical sm:stats-horizontal bg-slate-900/75 backdrop-blur-md border border-white/10 shadow-2xl w-full rounded-2xl text-white">
                <div className="stat px-5 py-4 border-white/10">
                  <div className="stat-value text-2xl text-white">12</div>
                  <div className="stat-desc text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    Lathe Processes
                  </div>
                </div>
                <div className="stat px-5 py-4 border-white/10">
                  <div className="stat-value text-2xl text-sky-400">15</div>
                  <div className="stat-desc text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    CNC Processes
                  </div>
                </div>
                <div className="stat px-5 py-4 border-white/10">
                  <div className="stat-value text-2xl text-white">±0.005mm</div>
                  <div className="stat-desc text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    CNC Repeatability
                  </div>
                </div>
                <div className="stat px-5 py-4 border-white/10">
                  <div className="stat-value text-2xl text-cyan-400">1 – 10k+</div>
                  <div className="stat-desc text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    Batch Flexibility
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Workshop Pillars Strip */}
      <section
        id="Services_Section"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-white/5 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 70}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="card h-full bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/70 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-blue-500/35"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/40 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Interactive Division Filter + Complete 27-Process Directory */}
      <ProductCategories />

      {/* Direct Quote Blueprint Strip */}
      <section className="relative py-24 bg-slate-950 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/15 blur-[130px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-cyan-500/10 blur-[120px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute inset-0 grid-pattern opacity-15"></div>

        <Reveal className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="badge badge-info badge-outline text-xs font-bold uppercase tracking-[0.2em] mb-5 px-3 py-2.5 text-sky-300 border-sky-400/30">
            Fast Drawing Review
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">
            Have a Technical Print or Sample Part?
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Send your dimensions, alloy specification, or CAD model for quick lathe or CNC job work pricing and lead-time estimation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-primary btn-lg rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 border-0 text-white font-bold px-8 shadow-xl shadow-blue-600/25 group"
              onClick={() => setOpen(true)}
            >
              Submit Inquiry Form
              <ArrowRight className="w-5 h-5 smooth-link group-hover:translate-x-1" />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={getWhatsAppUrl("Hi Reshmi Engineering, I'd like a quote for Lathe / CNC machining.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg rounded-xl bg-white/10 hover:bg-white/20 border-white/25 text-white font-bold px-8"
            >
              WhatsApp +91 63516 85210
            </motion.a>
          </div>

          <LeadForm open={open} onOpenChange={setOpen} />
        </Reveal>
      </section>

      {/* Featured Operations Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80 dark:bg-slate-900/40 transition-colors duration-300 border-y border-slate-200/70 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-blue-600 dark:text-sky-400 font-bold uppercase tracking-widest text-xs mb-2 block">
                Popular Operations
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured Machining Processes
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-base max-w-2xl">
                Key lathe and CNC capabilities trusted for shafts, bushings, flanges, threads, and complex machined parts.
              </p>
            </div>
            <Link
              href="/categories"
              className="btn btn-ghost text-blue-600 dark:text-sky-400 font-bold"
            >
              View All 27 Processes &rarr;
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProcesses.map((process, idx) => (
              <Reveal key={process.id} delay={(idx % 4) * 65}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="h-full"
                >
                  <Link
                    href={`/products/${process.id}`}
                    className="card group h-full bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-white/10 hover:border-blue-500/50 shadow-sm hover:shadow-xl smooth-card flex flex-col"
                  >
                    <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-5">
                      <Image
                        src={process.image || "/Hero.jpg"}
                        alt={process.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                        className="object-cover smooth-img group-hover:scale-105"
                      />
                      <div className="badge badge-sm bg-slate-950/85 backdrop-blur-md text-sky-300 border-white/15 absolute top-3 left-3 font-bold uppercase text-[10px]">
                        {process.categoryName}
                      </div>
                    </div>

                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link line-clamp-1">
                      {process.name}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 line-clamp-2 leading-relaxed">
                      {process.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Custom Quote
                      </span>
                      <span className="text-blue-600 dark:text-sky-400 text-sm font-bold flex items-center gap-1 smooth-link group-hover:translate-x-1">
                        Specs &rarr;
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DaisyUI Steps + Framer Motion Shop Workflow */}
      <section className="bg-white dark:bg-slate-950 py-24 px-6 md:px-12 lg:px-20 transition-colors duration-300">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <Reveal className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 group">
              <Image
                src="/categories/shafts.png"
                alt="Turned Shafts and Lathe Machining at Reshmi Engineering"
                width={800}
                height={600}
                quality={75}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-full object-cover smooth-img group-hover:scale-105"
              />
            </div>
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="absolute -bottom-5 -right-4 sm:-right-6 bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-6 rounded-2xl shadow-2xl"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-sky-100 mb-1">Dual Shop Floor</div>
              <div className="text-2xl font-black">Lathe + CNC</div>
            </motion.div>
          </Reveal>

          <Reveal delay={100} className="order-1 lg:order-2">
            <span className="text-blue-600 dark:text-sky-400 font-bold uppercase tracking-widest text-xs mb-3 block">
              Shop Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
              Consistent Tolerances from First Off to Batch Completion
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-base leading-relaxed">
              Reshmi Engineering pairs skilled conventional lathe setups with repeatable CNC machining programs so every component matches your assembly fit without rework.
            </p>

            <ul className="steps steps-vertical w-full mb-10">
              {workflowSteps.map((w) => (
                <li key={w.step} data-content={w.step} className="step step-primary text-left">
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="w-full text-left p-4 my-1.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-white/5 hover:border-blue-500/35"
                  >
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {w.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      {w.desc}
                    </p>
                  </motion.div>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="btn btn-lg rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 hover:text-white border-0 font-bold px-8 group"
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
