import React from "react";
import { Phone, MessageCircle, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "src/lib/contacts";

export const metadata = {
  title: "Contact Us | Reshmi Engineering",
  description:
    "Contact Reshmi Engineering at +91 63516 85210, +91 81548 14720, or +91 95104 47276 for precision Lathe Machine Processes and CNC Machine Processes.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact Us | Reshmi Engineering",
    description:
      "Reach Reshmi Engineering for quotes on Lathe and CNC machining processes.",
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
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-20 transition-colors duration-300">
      {/* Hero Header */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get in touch with Reshmi Engineering for precision Lathe and CNC machining quotes, custom drawings, and batch inquiries.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Call any of our direct lines or message us on WhatsApp with your part drawings, material requirements, and quantities.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">
                    Phone Numbers
                  </h3>
                  <div className="space-y-1.5">
                    {COMPANY.phones.map((phone) => (
                      <p key={phone.href} className="text-gray-700 dark:text-gray-300 text-lg font-medium">
                        <a href={phone.href} className="hover:text-orange-600 transition">
                          {phone.display}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    WhatsApp Support
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Share CAD drawings, photos, or dimensions directly on WhatsApp for fast turnaround.
                  </p>
                  <a
                    href={getWhatsAppUrl("Hi Reshmi Engineering, I would like to request a machining quote.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold hover:underline"
                  >
                    Chat on WhatsApp ({COMPANY.phones[0].display}) <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    Working Hours
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {COMPANY.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Quote Card */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-200/70 dark:border-white/10 shadow-sm space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
              Fast Quote Request
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Need Lathe or CNC Job Work?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Send your component drawing (PDF, DXF, STEP) or sample requirements directly to our machining team. We handle single prototypes, maintenance spares, and batch manufacturing.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
                  Lathe Division
                </p>
                <p className="font-bold text-gray-900 dark:text-white">
                  12 Processes
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Turning, Facing, Threading, Knurling, Boring & more
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                  CNC Division
                </p>
                <p className="font-bold text-gray-900 dark:text-white">
                  15 Processes
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  CNC Turning, Milling, Contouring, Pocketing & Multi-Axis
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={getWhatsAppUrl("Hi Reshmi Engineering, I'd like to discuss a Lathe / CNC machining requirement.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Message on WhatsApp
              </a>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-orange-600 hover:text-white font-bold py-4 px-6 rounded-xl transition-colors"
              >
                Browse Processes
              </Link>
            </div>
          </div>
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
