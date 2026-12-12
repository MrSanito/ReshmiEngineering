import React from "react";
import Link from "next/link";
import { categories } from "../data/data";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { COMPANY } from "src/lib/contacts";
import Reveal from "src/components/Reveal";

export const metadata = {
  title: "Lathe & CNC Machining Processes",
  description:
    "Explore all 12 Lathe Machine Processes and 15 CNC Machine Processes by Reshmi Engineering: turning, facing, milling, boring, threading, contouring, pocketing, and multi-axis machining.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/categories`,
  },
  openGraph: {
    title: "Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Browse Lathe Machine Processes and CNC Machine Processes by Reshmi Engineering.",
    url: `${COMPANY.siteUrl}/categories`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Browse Lathe Machine Processes and CNC Machine Processes by Reshmi Engineering.",
  },
};

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 pt-20">
      <section className="bg-slate-950 text-white py-16 sm:py-20 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto animate-fade-in-up">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-balance">
            Lathe &amp; CNC Processes
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Select either machining division below to inspect technical capabilities across 12 conventional Lathe processes and 15 CNC processes.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 80}>
              <Link
                href={`/categories/${cat.id}`}
                className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl smooth-card hover:-translate-y-1 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover smooth-img group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <h2 className="text-2xl font-extrabold text-white group-hover:text-sky-300 smooth-link tracking-tight">
                      {cat.name}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold shrink-0 tabular-nums">
                      {cat.products.length} Processes
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.products.map((p) => (
                      <span
                        key={p.id}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {p.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-blue-600 dark:text-sky-400 font-semibold text-sm">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4 smooth-link group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: COMPANY.siteUrl,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Processes",
                    item: `${COMPANY.siteUrl}/categories`,
                  },
                ],
              },
              {
                "@type": "ItemList",
                itemListElement: categories.map((cat, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: `${COMPANY.siteUrl}/categories/${cat.id}`,
                  name: cat.name,
                })),
              },
            ],
          }),
        }}
      />
    </div>
  );
};

export default CategoriesPage;
