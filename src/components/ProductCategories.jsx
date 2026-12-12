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
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight text-balance">
              Two Core Machining Divisions
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
              Filter by division or select any operation to inspect tolerances, surface finishes, and material capabilities.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter machining divisions"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 self-start md:self-auto"
          >
            {filterOptions.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold smooth-link z-10 tabular-nums whitespace-nowrap ${
                    selected
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="division-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-blue-600 shadow-sm -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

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
              <motion.article
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-lg smooth-card flex flex-col h-full"
              >
                <Link
                  href={`/categories/${cat.id}`}
                  className="group relative h-60 overflow-hidden bg-slate-200 dark:bg-slate-800 block"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    quality={75}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover smooth-img group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/85 border border-white/15 text-sky-300 text-xs font-semibold tabular-nums">
                    {cat.products.length} Processes
                  </span>
                  <div className="absolute bottom-5 left-6 right-6">
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-sky-300 smooth-link tracking-tight">
                      {cat.name}
                    </h3>
                  </div>
                </Link>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.products.map((proc) => (
                      <Link
                        key={proc.id}
                        href={`/products/${proc.id}`}
                        className="py-1.5 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:border-blue-500 hover:text-blue-600 dark:hover:text-sky-400 smooth-btn"
                      >
                        {proc.name}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/categories/${cat.id}`}
                    className="group/link mt-auto inline-flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline smooth-link"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4 smooth-link group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCategories;
