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
      <section className="bg-slate-950 text-white py-20 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto text-center animate-fade-in-up">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-4">
            Direct Contact
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Speak directly with Reshmi Engineering for Lathe and CNC job work quotes, drawing reviews, and production scheduling.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <Reveal className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Talk to Our Machining Team
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Call any of our three phone lines or message us on WhatsApp with your part drawings, material grades, and required quantities.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/60 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600 dark:text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
                    Phone Numbers
                  </h3>
                  <div className="space-y-1.5">
                    {COMPANY.phones.map((phone) => (
                      <p key={phone.href} className="text-slate-700 dark:text-slate-300 text-lg font-medium">
                        <a href={phone.href} className="hover:text-blue-600 dark:hover:text-sky-400 transition">
                          {phone.display}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">
                    WhatsApp Support
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    Send CAD files, PDF drawings, or sample photos directly on WhatsApp for fast turnaround.
                  </p>
                  <a
                    href={getWhatsAppUrl("Hi Reshmi Engineering, I would like to request a machining quote.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                  >
                    Chat on WhatsApp ({COMPANY.phones[0].display}) <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">
                    Working Hours
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {COMPANY.hours}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Direct Quote Card */}
          <Reveal delay={100} className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 md:p-10 border border-slate-200/80 dark:border-white/10 shadow-sm space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
              Fast Quote Request
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
              Need Lathe or CNC Job Work?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Share your component print (PDF, DXF, STEP) or physical sample requirements with our shop floor team. We handle single prototypes, spares, and batch orders.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/70 dark:border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 mb-1">
                  Lathe Division
                </p>
                <p className="font-bold text-slate-900 dark:text-white">
                  12 Processes
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Turning, Facing, Threading, Knurling, Boring &amp; more
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/70 dark:border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1">
                  CNC Division
                </p>
                <p className="font-bold text-slate-900 dark:text-white">
                  15 Processes
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  CNC Turning, Milling, Contouring, Pocketing &amp; Multi-Axis
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I'd like to discuss a Lathe / CNC machining requirement.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl smooth-btn hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Message on WhatsApp
              </a>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 hover:text-white font-bold py-4 px-6 rounded-xl smooth-btn hover:-translate-y-0.5"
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
