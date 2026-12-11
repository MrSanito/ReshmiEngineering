import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "src/components/Footer";
import { ThemeProvider } from "../context/ThemeContext";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import WhatsAppButton from "../components/WhatsAppButton";
import Analytics from "src/components/Analytics";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://reshmiengineering.com";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "optional",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "optional",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Reshmi Engineering – Precision Lathe & CNC Machining Services",
    template: "%s | Reshmi Engineering",
  },
  description:
    "Reshmi Engineering delivers precision Lathe Machine Processes and CNC Machine Processes including turning, facing, milling, threading, boring, contouring, and multi-axis machining.",
  authors: [{ name: "Reshmi Engineering", url: siteUrl }],
  creator: "Reshmi Engineering",
  publisher: "Reshmi Engineering",
  applicationName: "Reshmi Engineering",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  category: "Precision Machining & Manufacturing",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Reshmi Engineering – Precision Lathe & CNC Machining Services",
    description:
      "Full-spectrum Lathe and CNC machining processes: turning, facing, step & taper turning, milling, boring, threading, reaming, tapping, pocketing, profiling, and multi-axis machining.",
    url: siteUrl,
    siteName: "Reshmi Engineering",
    images: [
      {
        url: "/Hero.jpg",
        width: 1200,
        height: 630,
        alt: "Reshmi Engineering Precision Machining Floor",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reshmi Engineering – Precision Lathe & CNC Machining Services",
    description:
      "Precision Lathe Machine Processes and CNC Machine Processes for custom industrial components.",
    images: ["/Hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ManufacturingBusiness",
    name: "Reshmi Engineering",
    image: `${siteUrl}/Hero.jpg`,
    telephone: ["+916351685210", "+918154814720", "+919510447276"],
    url: siteUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  };

  return (
    <html
      lang="en"
      className={`light ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body className="antialiased overflow-x-hidden">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            {children}
            <Footer />
            <WhatsAppButton />
            <Analytics />
          </SmoothScrollProvider>
        </ThemeProvider>

        <script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
