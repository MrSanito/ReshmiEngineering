import React from "react";
import { categories } from "src/app/data/data";
import ProductCard from "../components/ProductCard";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { COMPANY } from "src/lib/contacts";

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

  const desc = `Explore ${category.name} at Reshmi Engineering. Precision job work and custom industrial machining tailored to your drawings.`;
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
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 text-center px-4 transition-colors duration-300">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Category Not Found
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          We couldn&apos;t find the process division you&apos;re looking for.
        </p>
        <Link
          href="/categories"
          className="bg-orange-700 text-white px-6 py-3.5 rounded-lg font-medium hover:bg-orange-800 transition min-h-[48px] inline-flex items-center"
        >
          Back to Processes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 pt-20">
      {/* Category Hero / Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
            <Link href="/categories" className="hover:text-orange-600 dark:hover:text-orange-500 transition">
              Processes
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-gray-200">{category.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {category.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-3xl">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-5 sticky top-24">
            <h2 className="font-bold text-gray-900 dark:text-white text-lg mb-4 flex items-center gap-2">
              Machining Divisions
            </h2>
            <nav className="space-y-1">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.id}`}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    cat.id === category_id
                      ? "bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-l-4 border-orange-500"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
              <Link
                href="/contact"
                className="block p-4 bg-gray-900 dark:bg-gray-800 rounded-lg text-white text-center hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
              >
                <p className="text-sm font-medium opacity-80 mb-1">Need custom job work?</p>
                <span className="font-bold">Contact Us &rarr;</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Process Grid */}
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">
              {category.products.length} Processes Available
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product) => (
              <ProductCard key={product.id} product={product} />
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
