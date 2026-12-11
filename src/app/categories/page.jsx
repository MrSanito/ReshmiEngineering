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
      <section className="bg-slate-950 text-white py-16 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto text-center animate-fade-in-up">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-4">
            Machining Directory
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            Lathe &amp; CNC Processes
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Select either machining division below to view technical specs across 12 conventional Lathe processes and 15 CNC processes.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 100}>
              <Link
                href={`/categories/${cat.id}`}
                className="group bg-white dark:bg-slate-900 rounded-3xl shadow-sm hover:shadow-xl smooth-card hover:-translate-y-1.5 border border-slate-200/80 dark:border-white/10 overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    quality={70}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover smooth-img group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="bg-blue-600/95 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                      {cat.products.length} Processes
                    </span>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link">
                    {cat.name}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-base mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.products.map((p) => (
                      <span
                        key={p.id}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {p.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center text-blue-600 dark:text-sky-400 font-semibold text-sm smooth-link group-hover:translate-x-1">
                    Explore {cat.name} <ArrowRight className="ml-1 w-4 h-4" />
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
