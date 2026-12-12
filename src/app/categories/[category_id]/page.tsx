import React from "react";
import { categories } from "src/app/data/data";
import ProductCard from "../components/ProductCard";
import Link from "next/link";
import { COMPANY } from "src/lib/contacts";
import Reveal from "src/components/Reveal";

export async function generateStaticParams() {
  return categories.map((category) => ({
    category_id: category.id,
  }));
}

export async function generateMetadata({ params }) {
  const { category_id } = await params;
  const category = categories.find((c) => c.id === category_id);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const desc = `Explore ${category.name} at Reshmi Engineering. Contract lathe and CNC job work tailored to your drawings and tolerances.`;
  const pageTitle = `${category.name} | Reshmi Engineering`;

  return {
    title: category.name,
    description: desc,
    alternates: {
      canonical: `${COMPANY.siteUrl}/categories/${category.id}`,
    },
    openGraph: {
      title: pageTitle,
      description: desc,
      url: `${COMPANY.siteUrl}/categories/${category.id}`,
      images: [
        {
          url: category.image && category.image.startsWith("/") ? category.image : "/Hero.jpg",
          width: 800,
          height: 600,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: desc,
    },
  };
}

export default async function CategoryDetailPage({ params }) {
  const { category_id } = await params;
  const category = categories.find((c) => c.id === category_id);

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-center px-4 pt-20 transition-colors duration-300">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Category Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
          We couldn&apos;t find the process division you&apos;re looking for.
        </p>
        <Link
          href="/categories"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition min-h-[44px] inline-flex items-center"
        >
          Back to Processes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 pt-20">
      {/* Category Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400 mb-5 font-medium">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400">Home</Link></li>
              <li aria-hidden="true" className="text-slate-400">/</li>
              <li><Link href="/categories" className="hover:text-blue-600 dark:hover:text-sky-400">Processes</Link></li>
              <li aria-hidden="true" className="text-slate-400">/</li>
              <li className="text-slate-900 dark:text-slate-100 font-semibold">{category.name}</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight text-balance">
              {category.name}
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 shrink-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-white/10 p-5 sticky top-24">
            <h2 className="font-bold text-slate-900 dark:text-white text-base mb-4">
              Machining Divisions
            </h2>
            <nav aria-label="Machining divisions" className="space-y-1.5">
              {categories.map((cat) => {
                const active = cat.id === category_id;
                return (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.id}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors border ${
                      active
                        ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 border-blue-200 dark:border-sky-500/30"
                        : "border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs opacity-80 tabular-nums">{cat.products.length}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
              <Link
                href="/contact"
                className="block p-4 bg-slate-900 dark:bg-slate-800 rounded-xl text-white text-center hover:bg-blue-600 transition-colors"
              >
                <p className="text-xs text-slate-300 mb-1">Have custom prints?</p>
                <span className="font-semibold text-sm">Request Quote &rarr;</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Process Grid */}
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {category.products.length} Processes Available
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 3) * 50}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </main>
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
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: category.name,
                    item: `${COMPANY.siteUrl}/categories/${category.id}`,
                  },
                ],
              },
              {
                "@type": "ItemList",
                itemListElement: category.products.map((product, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  item: {
                    "@type": "Service",
                    name: product.name,
                    description: `${product.name} machining service by ${COMPANY.name}.`,
                    image:
                      product.image && product.image.startsWith("/")
                        ? `${COMPANY.siteUrl}${product.image}`
                        : product.image || `${COMPANY.siteUrl}/Hero.jpg`,
                  },
                })),
              },
            ],
          }),
        }}
      />
    </div>
  );
}
