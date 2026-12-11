export const COMPANY = {
  name: "Reshmi Engineering",
  shortName: "Reshmi Eng",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://reshmiengineering.com",
  whatsappNumber: "916351685210",
  phones: [
    { display: "+91 63516 85210", href: "tel:+916351685210" },
    { display: "+91 81548 14720", href: "tel:+918154814720" },
    { display: "+91 95104 47276", href: "tel:+919510447276" },
  ],
  hours: "Mon - Sat, 9:00 AM - 7:00 PM",
};

export function getWhatsAppUrl(message) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
