import React from "react";
import Link from "next/link";
import { categories } from "../data/data";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { COMPANY } from "src/lib/contacts";

export const metadata = {
  title: "Lathe & CNC Machining Processes",
  description:
    "Browse all 12 Lathe Machine Processes and 15 CNC Machine Processes by Reshmi Engineering: turning, facing, milling, boring, threading, contouring, pocketing, and multi-axis machining.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/categories`,
  },
  openGraph: {
    title: "Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Browse precision Lathe Machine Processes and CNC Machine Processes by Reshmi Engineering.",
    url: `${COMPANY.siteUrl}/categories`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Browse precision Lathe Machine Processes and CNC Machine Processes by Reshmi Engineering.",
  },
};

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 pt-20">
      {/* Header Section */}
      <section className="bg-gray-900 dark:bg-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Our Machining Processes
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore Reshmi Engineering&apos;s complete range of 12 conventional Lathe Machine Processes and 15 programmable CNC Machine Processes.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <Link
              href={`/categories/${cat.id}`}
              key={cat.id}
              className="group bg-white dark:bg-gray-900 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  quality={70}
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                <div className="absolute bottom-4 left-4 text-white">
                  <span className="bg-orange-600/90 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {cat.products.length} Processes
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                  {cat.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-base mb-6 leading-relaxed">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {cat.products.map((p) => (
                    <span
                      key={p.id}
                      className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center text-orange-600 dark:text-orange-500 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  Explore {cat.name} <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </div>
            </Link>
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
