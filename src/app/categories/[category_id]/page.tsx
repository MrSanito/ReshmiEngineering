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
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-center px-4 transition-colors duration-300">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Category Not Found
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          We couldn&apos;t find the process division you&apos;re looking for.
        </p>
        <Link
          href="/categories"
          className="bg-blue-600 text-white px-6 py-3.5 rounded-xl font-medium hover:bg-blue-700 transition min-h-[48px] inline-flex items-center"
        >
          Back to Processes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 pt-20">
      {/* Category Hero / Header */}
      <div className="bg-white dark:bg-slate-900 shadow-sm border-b border-slate-200/70 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="breadcrumbs text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
            <ul>
              <li><Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400">Home</Link></li>
              <li><Link href="/categories" className="hover:text-blue-600 dark:hover:text-sky-400">Processes</Link></li>
              <li className="text-slate-900 dark:text-slate-200 font-semibold">{category.name}</li>
            </ul>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {category.name}
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-3xl">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/70 dark:border-white/10 p-5 sticky top-24">
            <h2 className="font-bold text-slate-900 dark:text-white text-lg mb-4">
              Machining Divisions
            </h2>
            <nav className="space-y-1.5">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.id}`}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    cat.id === category_id
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-400 border-l-4 border-blue-600"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10">
              <Link
                href="/contact"
                className="block p-4 bg-slate-900 dark:bg-slate-800 rounded-xl text-white text-center hover:bg-blue-600 transition-colors"
              >
                <p className="text-xs font-medium opacity-80 mb-1">Have custom prints?</p>
                <span className="font-bold text-sm">Request Quote &rarr;</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Process Grid */}
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
              {category.products.length} Processes Available
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 3) * 60}>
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
