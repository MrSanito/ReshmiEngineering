"use client";
import React from "react";
import Image from "next/image";
import { categories } from "src/app/data/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "src/components/Reveal";

const ProductCategories = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-blue-600 dark:text-sky-400 font-bold uppercase tracking-widest text-xs mb-2 block">
            Complete Capability Directory
          </span>
          <h2 className="font-extrabold text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight">
            Two Core Machining Divisions
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
            Click any process below to inspect tolerances, materials, and request a direct quote.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 100}>
              <div className="h-full bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-xl smooth-card hover:-translate-y-1 flex flex-col">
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
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3.5 py-1 rounded-full text-xs font-bold shadow">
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
                        className="text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-semibold hover:border-blue-500 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-0.5 smooth-btn"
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
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
