import React from "react";
import { Phone, MessageCircle, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";
import Reveal from "src/components/Reveal";

export const metadata = {
  title: "Contact Us | Reshmi Engineering",
  description:
    "Reach Reshmi Engineering at +91 63516 85210, +91 81548 14720, or +91 95104 47276 for Lathe Machine Processes and CNC Machine Processes.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact Us | Reshmi Engineering",
    description:
      "Call or message Reshmi Engineering for quotes on Lathe and CNC machining processes.",
    url: `${COMPANY.siteUrl}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Reshmi Engineering",
    description:
      "Inquire for Lathe Machine Processes and CNC Machine Processes.",
  },
};

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 transition-colors duration-300">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-16 sm:py-20 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto animate-fade-in-up">
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Contact Reshmi Engineering
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Speak directly with our machining team for Lathe and CNC job work quotes, drawing reviews, and production scheduling.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                Talk to Our Machining Team
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Call any of our three direct phone lines or message us on WhatsApp with your part drawings, material grades, and required quantities.
              </p>
            </div>

            <div className="space-y-6 divide-y divide-slate-200 dark:divide-white/10">
              <div className="flex items-start gap-4 pt-2">
                <div className="w-11 h-11 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-sky-400/20 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                    Phone Lines
                  </h3>
                  <div className="space-y-1.5">
                    {COMPANY.phones.map((phone) => (
                      <p key={phone.href} className="text-slate-800 dark:text-slate-200 text-base font-semibold tabular-nums">
                        <a href={phone.href} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                          {phone.display}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6">
                <div className="w-11 h-11 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-400/20 rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                    WhatsApp Drawing Desk
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 leading-relaxed">
                    Send CAD files, PDF drawings, or sample photos directly on WhatsApp for fast turnaround.
                  </p>
                  <a
                    href={getWhatsAppUrl("Hi Reshmi Engineering, I would like to request a machining quote.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 font-semibold hover:underline tabular-nums"
                  >
                    Chat on WhatsApp ({COMPANY.phones[0].display})
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6">
                <div className="w-11 h-11 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                    Working Hours
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {COMPANY.hours}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Direct Quote Card */}
          <Reveal delay={80} className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 dark:border-white/10 shadow-sm space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                Need Lathe or CNC Job Work?
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Share your component print (PDF, DXF, STEP) or physical sample requirements with our shop floor team. We handle single prototypes, spares, and batch orders.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/categories/lathe-machine-processes"
                className="p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-colors"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 mb-1">
                  Lathe Division
                </p>
                <p className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                  12 Processes
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Turning, Facing, Threading, Knurling, Boring &amp; more
                </p>
              </Link>
              <Link
                href="/categories/cnc-machine-processes"
                className="p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-colors"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1">
                  CNC Division
                </p>
                <p className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                  15 Processes
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  CNC Turning, Milling, Contouring, Pocketing &amp; Multi-Axis
                </p>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I'd like to discuss a Lathe / CNC machining requirement.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 rounded-xl smooth-btn shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Message on WhatsApp
              </a>
              <Link
                href="/categories"
                className="h-12 inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white font-semibold text-sm px-6 rounded-xl smooth-btn"
              >
                Browse Processes
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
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
                name: "Contact Us",
                item: `${COMPANY.siteUrl}/contact`,
              },
            ],
          }),
        }}
      />
    </div>
  );
};

export default ContactPage;
