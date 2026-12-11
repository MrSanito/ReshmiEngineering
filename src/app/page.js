import HomeClient from "src/components/HomeClient";
import { COMPANY } from "src/lib/contacts";

export const metadata = {
  title: "Precision Lathe & CNC Machining Processes | Reshmi Engineering",
  description:
    "Reshmi Engineering specializes in 12 conventional Lathe Machine Processes and 15 CNC Machine Processes including turning, facing, milling, boring, threading, contouring, and multi-axis machining.",
  alternates: {
    canonical: COMPANY.siteUrl,
  },
  openGraph: {
    title: "Precision Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Full-spectrum Lathe Machine Processes and CNC Machine Processes for custom industrial parts and batch production.",
    url: COMPANY.siteUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Precision Lathe & CNC Machining Processes | Reshmi Engineering",
    description:
      "Reshmi Engineering specializes in Lathe Machine Processes and CNC Machine Processes.",
  },
};

export default function Home() {
  return <HomeClient />;
}
