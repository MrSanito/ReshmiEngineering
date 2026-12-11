import React from "react";
import Link from "next/link";
import { CheckCircle, Wrench, Cpu, ArrowRight } from "lucide-react";
import { COMPANY } from "src/lib/contacts";

export const metadata = {
  title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
  description:
    "Learn about Reshmi Engineering's lathe machining and CNC machining capabilities across turning, facing, milling, boring, threading, and multi-axis processes.",
  alternates: {
    canonical: `${COMPANY.siteUrl}/about`,
  },
  openGraph: {
    title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
    description:
      "Learn about Reshmi Engineering's lathe machining and CNC machining capabilities across 27 specialized metal-cutting processes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Reshmi Engineering | Precision Lathe & CNC Machining",
    description:
      "Dedicated conventional Lathe Machine Processes and programmable CNC Machine Processes.",
  },
};

const AboutPage = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/Hero.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Precision Lathe & CNC Machining
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Reshmi Engineering delivers dependable custom job work and batch production across 12 Lathe Machine Processes and 15 CNC Machine Processes.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h4 className="text-orange-600 font-bold uppercase tracking-wide mb-2">
              About Us
            </h4>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Craftsmanship Meets CNC Repeatability
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              At Reshmi Engineering, every component—whether turned on a conventional geared-head lathe or programmed on a multi-axis CNC machining center—is machined with strict attention to surface finish, concentricity, and dimensional accuracy.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              We support Mild Steel, Stainless Steel, Alloy Steels (EN8, EN19, EN24), Cast Iron, Brass, Bronze, and Aluminium from single-piece samples and repairs to repeatable batch runs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-white bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <img
              src="/Hero.jpg"
              alt="Reshmi Engineering Workshop"
              className="rounded-2xl shadow-2xl w-full object-cover h-[400px]"
            />
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-xl border border-gray-100 dark:border-white/10 hidden md:block">
              <p className="text-4xl font-bold text-orange-600">27</p>
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                Lathe & CNC Processes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Why Choose Reshmi Engineering?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Consistent tolerances, versatile machining capacity, and direct phone & WhatsApp communication.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-950 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                12 Lathe Operations
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Full conventional lathe expertise covering turning, facing, step & taper turning, threading, grooving, parting, knurling, boring, drilling, chamfering, and reaming.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-950 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                15 CNC Operations
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                High-repeatability CNC turning, milling, contour machining, pocketing, profiling, rigid tapping, reaming, and multi-axis machining.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-950 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Dimensional Verification
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Every batch undergoes micrometer, bore gauge, and thread gauge inspection to ensure smooth fitment and reliable assembly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
