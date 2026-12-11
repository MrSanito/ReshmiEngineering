"use client"

import ProductCategories from "src/components/ProductCategories";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import LeadForm from "src/components/LeadForm";
import { categories } from "src/app/data/data";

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

export default function HomeClient() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="HeroSection"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Hero.jpg"
            alt="Reshmi Engineering Machining Floor"
            fill
            priority
            quality={50}
            sizes="100vw"
            className="object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-transparent to-gray-950"></div>
          <div className="absolute inset-0 grid-pattern opacity-10"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto py-20">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tighter mb-8">
              Precision Machining <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 drop-shadow-sm">
                Redefined.
              </span>
            </h1>

            <p className="mt-8 text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light tracking-tight">
              Reshmi Engineering delivers reliable{" "}
              <span className="text-white font-medium">Lathe Machine Processes</span> and{" "}
              <span className="text-white font-medium">CNC Machine Processes</span> engineered to tight dimensional tolerances.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
              <Link
                href="/categories"
                className="group relative inline-flex items-center justify-center rounded-full bg-orange-700 px-10 py-5 text-lg font-bold text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:bg-orange-800 hover:-translate-y-1 transition-all overflow-hidden"
              >
                <span className="relative z-10">Explore Processes</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md px-10 py-5 text-lg font-bold text-white hover:bg-white/10 hover:-translate-y-1 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-950 to-transparent"></div>
      </section>

      <section
        id="Services_Section"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
              Our Core Capabilities
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Dedicated conventional lathe operations and programmable multi-axis CNC machining tailored to your industrial drawings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1: Lathe */}
            <div className="transition-transform duration-300 hover:-translate-y-2.5">
              <Link
                href="/categories/lathe-machine-processes"
                className="group glass-card rounded-3xl p-10 shadow-xl hover:shadow-orange-500/10 transition-all border border-gray-200/50 dark:border-white/5 block h-full"
              >
                <div className="w-20 h-20 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-8 group-hover:bg-orange-500 group-hover:glow-orange transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-600 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                  Lathe Machine Processes
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-lg">
                  Complete conventional cylindrical turning, boring, threading, and shaft finishing across 12 specialized lathe operations.
                </p>
                <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-orange-500 group-hover/item:scale-150 transition-transform"></div> Turning, Facing & Step Turning
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-orange-500 group-hover/item:scale-150 transition-transform"></div> Taper Turning & Thread Cutting
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-orange-500 group-hover/item:scale-150 transition-transform"></div> Boring, Knurling, Grooving & Reaming
                  </li>
                </ul>
              </Link>
            </div>

            {/* Card 2: CNC */}
            <div className="transition-transform duration-300 hover:-translate-y-2.5">
              <Link
                href="/categories/cnc-machine-processes"
                className="group glass-card rounded-3xl p-10 shadow-xl hover:shadow-blue-500/10 transition-all border border-gray-200/50 dark:border-white/5 block h-full"
              >
                <div className="w-20 h-20 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                  CNC Machine Processes
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-lg">
                  High-repeatability CNC turning, milling, contouring, pocketing, and multi-axis machining across 15 automated processes.
                </p>
                <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-blue-600 group-hover/item:scale-150 transition-transform"></div> CNC Turning, Facing & Milling
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-blue-600 group-hover/item:scale-150 transition-transform"></div> Contouring, Pocketing & Profiling
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-blue-600 group-hover/item:scale-150 transition-transform"></div> Tapping, Reaming & Multi-Axis
                  </li>
                </ul>
              </Link>
            </div>

            {/* Card 3: Custom Job Work */}
            <div className="transition-transform duration-300 hover:-translate-y-2.5">
              <Link
                href="/contact"
                className="group glass-card rounded-3xl p-10 shadow-xl hover:shadow-green-500/10 transition-all border border-gray-200/50 dark:border-white/5 block h-full"
              >
                <div className="w-20 h-20 rounded-2xl bg-green-500/10 flex items-center justify-center mb-8 group-hover:bg-green-600 transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                  Custom Job Work & QA
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-lg">
                  Drawing-to-component manufacturing from single custom prototypes to high-volume production batches with strict inspection.
                </p>
                <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-green-600 group-hover/item:scale-150 transition-transform"></div> Sample & CAD Drawing Support
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-green-600 group-hover/item:scale-150 transition-transform"></div> Multi-Material Alloy Machining
                  </li>
                  <li className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-green-600 group-hover/item:scale-150 transition-transform"></div> Direct Technical Support
                  </li>
                </ul>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-gray-900 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600 opacity-10 blur-[120px] rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-600 opacity-5 blur-[120px] rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div>
            <span className="inline-block text-orange-500 font-bold uppercase tracking-[0.2em] text-sm mb-6">
              Custom Job Work
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white leading-tight tracking-tight">
              Tailored Machining for <br className="hidden md:block" /> Exact Component Tolerances
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Share your CAD drawing, sample part, or batch specifications and our team will deliver precision lathe and CNC machined components built to spec.
            </p>

            <button
              className="group inline-flex items-center gap-3 bg-white text-gray-950 hover:bg-orange-600 hover:text-white font-bold py-5 px-12 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-1 text-lg"
              onClick={() => setOpen(true)}
            >
              Request Custom Quote
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          <LeadForm open={open} onOpenChange={setOpen} />
        </div>
      </section>

      <ProductCategories />

      {/* Featured Machining Processes */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-100/70 dark:bg-gray-900/40 transition-colors duration-300 border-y border-gray-200/50 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-orange-600 dark:text-orange-500 font-bold uppercase tracking-widest text-xs mb-2 block">
                Flagship Lathe & CNC Capabilities
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Featured Machining Processes
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400 text-lg max-w-2xl font-light">
                Precision turning, threading, milling, contouring, and multi-axis machining backed by strict dimensional inspection.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 dark:text-orange-500 dark:hover:text-orange-400 font-bold text-base hover:underline"
            >
              Browse All 27 Processes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProcesses.map((process) => (
              <Link
                key={process.id}
                href={`/products/${process.id}`}
                className="group bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-200/70 dark:border-white/5 hover:border-orange-500/50 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-2"
              >
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-800 mb-6">
                  <Image
                    src={process.image || "/Hero.jpg"}
                    alt={process.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-[10px] uppercase font-bold text-orange-400 px-2.5 py-1 rounded-full">
                    {process.categoryName}
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors line-clamp-2">
                  {process.name}
                </h3>

                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-2 font-light">
                  {process.description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Custom Quote
                  </span>
                  <span className="text-orange-600 dark:text-orange-500 text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Specs &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-950 py-32 px-6 md:px-12 lg:px-20 transition-colors duration-300 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-orange-500 opacity-5 blur-[100px] -translate-x-1/2"></div>

        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight">
              Built for Accuracy & Repeatability
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg leading-relaxed font-light">
              <strong>Reshmi Engineering</strong> brings conventional lathe craftsmanship and programmable{" "}
              <strong>CNC machining</strong> together under one roof. From precision cylindrical turning, step & taper work, knurling, and single-point threading to multi-axis contouring and rigid tapping, every operation is held to strict tolerances.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg leading-relaxed font-light">
              Whether you need a rapid single prototype, replacement shaft, or repeatable batch components in Mild Steel, Stainless Steel, Brass, Aluminium, or Alloy Steel, we combine tight inspection discipline with responsive turnaround.
            </p>

            <div className="grid grid-cols-2 gap-10 mb-12">
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-white/5 shadow-sm">
                <h3 className="text-4xl md:text-5xl font-extrabold text-orange-600 dark:text-orange-500 mb-1">27</h3>
                <p className="text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs font-bold">Lathe & CNC Processes</p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-white/5 shadow-sm">
                <h3 className="text-3xl md:text-4xl font-extrabold text-orange-600 dark:text-orange-500 mb-1">±0.005mm</h3>
                <p className="text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs font-bold">CNC Repeatability</p>
              </div>
            </div>

            <Link
              href="/about"
              className="inline-block relative overflow-hidden group bg-gray-900 dark:bg-white text-white dark:text-gray-950 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300"
            >
              <span className="relative z-10 transition-colors group-hover:text-orange-500">About Reshmi Engineering</span>
              <div className="absolute inset-0 bg-white/10 dark:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white dark:border-gray-900 group">
              <Image
                src="/Hero.jpg"
                alt="Reshmi Engineering"
                width={800}
                height={600}
                quality={70}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-orange-700 text-white p-8 rounded-3xl shadow-2xl font-bold tracking-tight">
              <div className="text-xs font-extrabold mb-1.5 uppercase tracking-widest text-orange-100">Dual Division</div>
              <div className="text-2xl font-black">Lathe + CNC</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
