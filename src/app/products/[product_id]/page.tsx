import React from "react";
import { categories } from "src/app/data/data";
import { ChevronRight, CheckCircle2, Factory, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ProductInquiryActions from "src/components/ProductInquiryActions";
import { COMPANY } from "src/lib/contacts";
import Reveal from "src/components/Reveal";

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
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-10 font-medium">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400 transition">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/categories" className="hover:text-blue-600 dark:hover:text-sky-400 transition">Processes</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/categories/${category.id}`} className="hover:text-blue-600 dark:hover:text-sky-400 transition truncate">{category.name}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 dark:text-slate-100 truncate font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Column: Image & Highlights */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="relative aspect-square bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/70 dark:border-slate-800 shadow-inner group">
                <Image
                  src={product.image || "/Hero.jpg"}
                  alt={product.name}
                  fill
                  className="object-contain p-8 smooth-img group-hover:scale-105"
                  priority
                />
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                  <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-sky-400 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400">Gauge Checked</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                  <Factory className="w-6 h-6 text-blue-600 dark:text-sky-400 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400">In-House Shop</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                  <Zap className="w-6 h-6 text-blue-600 dark:text-sky-400 mb-2" />
                  <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400">Fast Lead Time</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-7">
            <div className="mb-8 pb-8 border-b border-slate-200/70 dark:border-slate-800">
              <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-sky-400 text-xs font-bold rounded-full uppercase tracking-widest mb-4">
                {category.name}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Available for Job Work
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span>ID: {product.id}</span>
              </div>
              <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-blue-600 pl-6 py-2">
                &ldquo;{product.description}&rdquo;
              </p>
            </div>

            {product.detailedDescription && (
              <section className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-blue-600 rounded-full" />
                  Process Overview
                </h2>
                <div className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {product.detailedDescription}
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-600 rounded-r-2xl">
                  <p className="text-sm font-bold text-blue-900 dark:text-sky-300">
                    Custom Print Support: Send CAD files, sketches, or sample components for custom diameters, threads, and batch sizing.
                  </p>
                </div>
              </section>
            )}

            {product.specifications && (
              <section className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                  <div className="w-2 h-8 bg-blue-600 rounded-full" />
                  Technical Capabilities
                </h2>
                <div className="bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden">
                  <table className="w-full text-left">
                    <tbody>
                      {Object.entries(product.specifications).map(([key, value], idx) => (
                        <tr key={key} className={idx % 2 === 0 ? "bg-slate-50/70 dark:bg-slate-900/40" : "bg-white dark:bg-slate-950"}>
                          <th className="px-6 py-5 text-sm font-bold text-slate-500 dark:text-slate-400 border-b border-slate-200/70 dark:border-slate-800 w-1/3">
                            {key}
                          </th>
                          <td className="px-6 py-5 text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200/70 dark:border-slate-800">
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
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                    <div className="w-2 h-8 bg-blue-600 rounded-full" />
                    Key Highlights
                  </h2>
                  <ul className="space-y-4">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-slate-600 dark:text-slate-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {product.applications && (
                <section>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                    <div className="w-2 h-8 bg-blue-600 rounded-full" />
                    Typical Components
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {product.applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-700"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Process Commitment Section */}
            <section className="mt-20 pt-16 border-t border-slate-200/70 dark:border-slate-800">
              <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="md:w-1/3">
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
                    Precision <span className="text-blue-600 dark:text-sky-400">{category.name}</span>
                  </h2>
                  <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8" />
                  <p className="text-slate-500 dark:text-slate-400 font-medium">
                    Reshmi Engineering delivers dependable {product.name.toLowerCase()} machining from single samples to full batch orders.
                  </p>
                </div>

                <div className="md:w-2/3 space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200/70 dark:border-slate-800">
                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      At <strong>Reshmi Engineering</strong>, every <strong>{product.name}</strong> setup is calibrated for clean chip evacuation, consistent surface finish, and reliable fitment across our <strong>{category.name}</strong> division.
                    </p>
                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                      Need custom job work or rapid quoting? Call us directly on{" "}
                      {COMPANY.phones.map((p, i) => (
                        <React.Fragment key={p.href}>
                          {i > 0 && " / "}
                          <a href={p.href} className="text-blue-600 dark:text-sky-400 font-semibold hover:underline">
                            {p.display}
                          </a>
                        </React.Fragment>
                      ))}{" "}
                      for drawing review and dispatch schedules.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {product.faqs && product.faqs.length > 0 && (
              <section className="mt-20 pt-16 border-t border-slate-200/70 dark:border-slate-800">
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {product.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200/70 dark:border-slate-800 open:bg-white dark:open:bg-slate-950 open:shadow-lg transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 font-bold text-slate-900 dark:text-white">
                        {faq.question}
                        <ChevronRight className="w-5 h-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-90 text-blue-600 dark:text-sky-400" />
                      </summary>
                      <div className="px-6 pb-6 text-slate-600 dark:text-slate-300">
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
        <section className="mt-20 pt-20 border-t border-slate-200/70 dark:border-slate-800">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
              More in {category.name}
            </h2>
            <Link href={`/categories/${category.id}`} className="text-blue-600 dark:text-sky-400 font-bold hover:underline">
              View All Processes &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {category.products
              .filter((p) => p.id !== product_id)
              .slice(0, 4)
              .map((item, idx) => (
                <Reveal key={item.id} delay={idx * 60}>
                  <Link
                    href={`/products/${item.id}`}
                    className="group h-full bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200/70 dark:border-slate-800 hover:border-blue-500 smooth-card shadow-sm hover:shadow-xl hover:-translate-y-1.5 flex flex-col gap-6"
                  >
                    <div className="relative aspect-square bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover smooth-img group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link">
                        {item.name}
                      </h3>
                      <span className="text-xs font-black text-blue-600 dark:text-sky-400 uppercase tracking-widest">
                        Explore Process
                      </span>
                    </div>
                  </Link>
                </Reveal>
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
