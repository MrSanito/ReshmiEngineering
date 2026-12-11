"use client";
import React, { useState } from "react";
import Image from "next/image";
import { categories } from "src/app/data/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "src/components/Reveal";

const filterOptions = [
  { id: "all", label: "All Divisions (27)" },
  { id: "lathe-machine-processes", label: "Lathe (12)" },
  { id: "cnc-machine-processes", label: "CNC (15)" },
];

const ProductCategories = () => {
  const [activeTab, setActiveTab] = useState("all");

  const visibleCategories =
    activeTab === "all"
      ? categories
      : categories.filter((c) => c.id === activeTab);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-blue-600 dark:text-sky-400 font-bold uppercase tracking-widest text-xs mb-2 block">
            Complete Capability Directory
          </span>
          <h2 className="font-extrabold text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight">
            Two Core Machining Divisions
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
            Filter by division or click any operation to view technical specifications and tolerances.
          </p>
        </Reveal>

        {/* Framer Motion + DaisyUI Interactive Division Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-white/10">
            {filterOptions.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-bold smooth-link z-10 ${
                    selected
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="division-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 shadow-md shadow-blue-600/25 -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`grid gap-8 ${
            visibleCategories.length === 1
              ? "grid-cols-1 max-w-3xl mx-auto"
              : "grid-cols-1 lg:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="card h-full bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-xl smooth-card flex flex-col"
              >
                <Link href={`/categories/${cat.id}`} className="group relative h-60 overflow-hidden bg-slate-200 dark:bg-slate-800 block">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    quality={75}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover smooth-img group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <div className="badge badge-primary absolute top-4 right-4 font-bold shadow">
                    {cat.products.length} Processes
                  </div>
                  <div className="absolute bottom-5 left-6 right-6">
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-sky-300 smooth-link">
                      {cat.name}
                    </h3>
                  </div>
                </Link>

                <div className="p-7 flex-1 flex flex-col">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {cat.products.map((proc) => (
                      <Link
                        key={proc.id}
                        href={`/products/${proc.id}`}
                        className="badge badge-lg h-auto py-1.5 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:border-blue-500 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-0.5 smooth-btn"
                      >
                        {proc.name}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/categories/${cat.id}`}
                    className="group/link mt-auto inline-flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-white/10 text-sm font-bold text-blue-600 dark:text-sky-400 hover:underline smooth-link"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4 smooth-link group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCategories;
