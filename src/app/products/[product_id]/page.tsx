import React from "react";
import { categories } from "src/app/data/data";
import { ChevronRight, CheckCircle2, Factory, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ProductInquiryActions from "src/components/ProductInquiryActions";
import { COMPANY } from "src/lib/contacts";

export async function generateStaticParams() {
  return categories.flatMap((category) =>
    category.products.map((product) => ({
      product_id: product.id,
    }))
  );
}

export async function generateMetadata({ params }) {
  const { product_id } = await params;

  let product = null;
  for (const cat of categories) {
    const found = cat.products.find((p) => p.id === product_id);
    if (found) {
      product = found;
      break;
    }
  }

  if (!product) {
    return { title: "Process Not Found" };
  }

  const desc = `Precision ${product.name} machining services by Reshmi Engineering. Accurate tolerances, smooth finishes, and reliable turnaround for prototypes and batch runs.`;
  const pageTitle = `${product.name} | Reshmi Engineering`;

  return {
    title: product.name,
    description: desc,
    alternates: {
      canonical: `${COMPANY.siteUrl}/products/${product.id}`,
    },
    openGraph: {
      title: pageTitle,
      description: desc,
      url: `${COMPANY.siteUrl}/products/${product.id}`,
      images: [{ url: product.image && product.image.startsWith("/") ? product.image : "/Hero.jpg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: desc,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { product_id } = await params;

  let product = null;
  let category = null;

  for (const cat of categories) {
    const found = cat.products.find((p) => p.id === product_id);
    if (found) {
      product = found;
      category = cat;
      break;
    }
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-10 font-medium">
          <Link href="/" className="hover:text-orange-600 transition">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/categories" className="hover:text-orange-600 transition">Processes</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/categories/${category.id}`} className="hover:text-orange-600 transition truncate">{category.name}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-gray-100 truncate font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Column: Image & Highlights */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="relative aspect-square bg-gray-50 dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-inner group">
                <Image
                  src={product.image || "/Hero.jpg"}
                  alt={product.name}
                  fill
                  className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                  <ShieldCheck className="w-6 h-6 text-orange-600 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-gray-600 dark:text-gray-400">Quality Checked</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                  <Factory className="w-6 h-6 text-orange-600 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-gray-600 dark:text-gray-400">In-House Shop</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                  <Zap className="w-6 h-6 text-orange-600 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-gray-600 dark:text-gray-400">Fast Turnaround</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-7">
            <div className="mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
              <span className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full uppercase tracking-widest mb-4">
                {category.name}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  Available for Job Work
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700" />
                <span>ID: {product.id}</span>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed italic border-l-4 border-orange-500 pl-6 py-2">
                &ldquo;{product.description}&rdquo;
              </p>
            </div>

            {product.detailedDescription && (
              <section className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-orange-600 rounded-full" />
                  Process Overview
                </h2>
                <div className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {product.detailedDescription}
                </div>
                <div className="p-4 bg-orange-50 dark:bg-orange-900/10 border-l-4 border-orange-500 rounded-r-2xl">
                  <p className="text-sm font-bold text-orange-800 dark:text-orange-300">
                    Custom Specifications Supported: Share your engineering drawing or sample part for custom dimensions, threads, and tolerances.
                  </p>
                </div>
              </section>
            )}

            {product.specifications && (
              <section className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                  <div className="w-2 h-8 bg-orange-600 rounded-full" />
                  Technical Capabilities
                </h2>
                <div className="bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden">
                  <table className="w-full text-left">
                    <tbody>
                      {Object.entries(product.specifications).map(([key, value], idx) => (
                        <tr key={key} className={idx % 2 === 0 ? "bg-gray-50/50 dark:bg-gray-900/30" : "bg-white dark:bg-gray-950"}>
                          <th className="px-6 py-5 text-sm font-bold text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 w-1/3">
                            {key}
                          </th>
                          <td className="px-6 py-5 text-sm font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800">
                            {String(value)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              {product.features && (
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                    <div className="w-2 h-8 bg-orange-600 rounded-full" />
                    Key Highlights
                  </h2>
                  <ul className="space-y-4">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        </div>
                        <span className="text-gray-600 dark:text-gray-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {product.applications && (
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                    <div className="w-2 h-8 bg-orange-600 rounded-full" />
                    Typical Components
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {product.applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-bold rounded-xl border border-gray-200 dark:border-gray-700"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Process Commitment Section */}
            <section className="mt-20 pt-16 border-t border-gray-100 dark:border-gray-800">
              <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="md:w-1/3">
                  <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                    Precision <span className="text-orange-600">{category.name}</span>
                  </h2>
                  <div className="w-20 h-1.5 bg-orange-600 rounded-full mb-8" />
                  <p className="text-gray-500 dark:text-gray-400 font-medium">
                    Reshmi Engineering delivers dependable {product.name.toLowerCase()} machining from prototype samples to full production batches.
                  </p>
                </div>

                <div className="md:w-2/3 space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800">
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      At <strong>Reshmi Engineering</strong>, every <strong>{product.name}</strong> job is planned for dimensional repeatability, smooth tool-finish quality, and accurate GD&amp;T alignment within our <strong>{category.name}</strong> division.
                    </p>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                      Need custom job work or rapid quoting? Reach us directly on{" "}
                      {COMPANY.phones.map((p, i) => (
                        <React.Fragment key={p.href}>
                          {i > 0 && " / "}
                          <a href={p.href} className="text-orange-600 font-semibold hover:underline">
                            {p.display}
                          </a>
                        </React.Fragment>
                      ))}{" "}
                      for drawing review and dispatch timelines.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {product.faqs && product.faqs.length > 0 && (
              <section className="mt-20 pt-16 border-t border-gray-100 dark:border-gray-800">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {product.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 open:bg-white dark:open:bg-gray-950 open:shadow-lg transition-all duration-300"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 font-bold text-gray-900 dark:text-white">
                        {faq.question}
                        <ChevronRight className="w-5 h-5 transition-transform group-open:rotate-90 text-orange-600" />
                      </summary>
                      <div className="px-6 pb-6 text-gray-600 dark:text-gray-300">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <ProductInquiryActions product={product} />
          </div>
        </div>

        {/* Related Processes */}
        <section className="mt-20 pt-20 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
              More in {category.name}
            </h2>
            <Link href={`/categories/${category.id}`} className="text-orange-600 font-bold hover:underline">
              View All Processes &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {category.products
              .filter((p) => p.id !== product_id)
              .slice(0, 4)
              .map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group bg-white dark:bg-gray-900 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 hover:border-orange-500 transition-all shadow-sm hover:shadow-xl flex flex-col gap-6"
                >
                  <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2 group-hover:text-orange-600 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-xs font-black text-orange-600 uppercase tracking-widest">
                      Explore Process
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </section>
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
                  {
                    "@type": "ListItem",
                    position: 4,
                    name: product.name,
                    item: `${COMPANY.siteUrl}/products/${product.id}`,
                  },
                ],
              },
              {
                "@type": "Service",
                name: product.name,
                description: product.description,
                provider: {
                  "@type": "Organization",
                  name: COMPANY.name,
                },
              },
              ...(product.faqs && product.faqs.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: product.faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: faq.answer,
                        },
                      })),
                    },
                  ]
                : []),
            ],
          }),
        }}
      />
    </div>
  );
}
