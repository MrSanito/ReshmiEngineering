import React from "react";
import { categories } from "src/app/data/data";
import { CheckCircle2, Factory, Ruler, ShieldCheck, Zap, ArrowRight } from "lucide-react";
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
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400">Home</Link></li>
            <li aria-hidden="true" className="text-slate-400">/</li>
            <li><Link href="/categories" className="hover:text-blue-600 dark:hover:text-sky-400">Processes</Link></li>
            <li aria-hidden="true" className="text-slate-400">/</li>
            <li><Link href={`/categories/${category.id}`} className="hover:text-blue-600 dark:hover:text-sky-400">{category.name}</Link></li>
            <li aria-hidden="true" className="text-slate-400">/</li>
            <li className="text-slate-900 dark:text-slate-100 font-semibold">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          {/* Left Column: Image & Shop Floor Assurances */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="relative aspect-square bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 group">
                <Image
                  src={product.image || "/Hero.jpg"}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover smooth-img group-hover:scale-105"
                  priority
                />
              </div>

              <ul className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900 divide-y divide-slate-200 dark:divide-white/10">
                <li className="px-4 py-3.5 flex items-center gap-3 text-sm">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white">Gauge &amp; Micrometer Verified</span>
                </li>
                <li className="px-4 py-3.5 flex items-center gap-3 text-sm">
                  <Factory className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white">In-House Lathe &amp; CNC Floor</span>
                </li>
                <li className="px-4 py-3.5 flex items-center gap-3 text-sm">
                  <Zap className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white">Prototypes to Batch Runs</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-7">
            <div className="mb-8 pb-8 border-b border-slate-200 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Link
                  href={`/categories/${category.id}`}
                  className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-sky-400/25 text-blue-700 dark:text-sky-300 text-xs font-semibold rounded-full"
                >
                  {category.name}
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Available for Job Work
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-5 leading-tight tracking-tight text-balance">
                {product.name}
              </h1>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                {product.description}
              </p>
            </div>

            {product.detailedDescription && (
              <section className="mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                  Process Overview
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5 max-w-[68ch]">
                  {product.detailedDescription}
                </p>
                <div className="p-4 sm:p-5 bg-blue-50/80 dark:bg-blue-950/35 border border-blue-200 dark:border-sky-500/25 rounded-2xl flex items-start gap-3">
                  <Ruler className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                    <strong className="font-bold text-slate-900 dark:text-white">Custom Print Support:</strong>{" "}
                    Send CAD files (STEP/DXF), PDF drawings, or sample components for custom diameters, threads, and batch sizing.
                  </p>
                </div>
              </section>
            )}

            {product.specifications && (
              <section className="mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-5 tracking-tight">
                  Technical Capabilities
                </h2>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <tr key={key} className="odd:bg-slate-50/70 dark:odd:bg-slate-950/40">
                          <th className="px-5 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 w-2/5 align-top">
                            {key}
                          </th>
                          <td className="px-5 py-4 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                            {String(value)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
              {product.features && (
                <section>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                    Key Highlights
                  </h2>
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                        <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {product.applications && (
                <section>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                    Typical Components
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-2 bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-medium rounded-xl border border-slate-200 dark:border-white/10"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Process Commitment Section */}
            <section className="mt-12 pt-10 border-t border-slate-200 dark:border-white/10">
              <div className="bg-slate-50 dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Precision {category.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  At <strong className="text-slate-900 dark:text-white">Reshmi Engineering</strong>, every{" "}
                  <strong className="text-slate-900 dark:text-white">{product.name}</strong> setup is calibrated for clean chip evacuation, consistent surface finish, and reliable fitment from single samples to batch orders.
                </p>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Call directly on{" "}
                  {COMPANY.phones.map((p, i) => (
                    <React.Fragment key={p.href}>
                      {i > 0 && " / "}
                      <a href={p.href} className="text-blue-600 dark:text-sky-400 font-semibold hover:underline tabular-nums">
                        {p.display}
                      </a>
                    </React.Fragment>
                  ))}{" "}
                  for drawing review and dispatch schedules.
                </p>
              </div>
            </section>

            {product.faqs && product.faqs.length > 0 && (
              <section className="mt-12 pt-10 border-t border-slate-200 dark:border-white/10">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {product.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="collapse collapse-arrow bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10"
                    >
                      <input type="checkbox" defaultChecked={idx === 0} aria-label={faq.question} />
                      <div className="collapse-title font-bold text-slate-900 dark:text-white py-4 px-5 text-sm sm:text-base">
                        {faq.question}
                      </div>
                      <div className="collapse-content text-slate-600 dark:text-slate-300 px-5 text-sm">
                        <p className="pb-2 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10">
              <ProductInquiryActions product={product} />
            </div>
          </div>
        </div>

        {/* Related Processes */}
        <section className="mt-16 pt-14 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              More in {category.name}
            </h2>
            <Link
              href={`/categories/${category.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
            >
              View All Processes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.products
              .filter((p) => p.id !== product_id)
              .slice(0, 4)
              .map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <Link
                    href={`/products/${item.id}`}
                    className="group h-full bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-blue-500/50 smooth-card shadow-sm hover:shadow-lg flex flex-col gap-4"
                  >
                    <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                        className="object-cover smooth-img group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1 group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link">
                        {item.name}
                      </h3>
                      <span className="text-xs font-semibold text-blue-600 dark:text-sky-400 inline-flex items-center gap-1">
                        Explore Process
                        <ArrowRight className="w-3.5 h-3.5" />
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
