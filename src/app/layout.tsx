import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StructuredData from "@/components/sections/StructuredData";

const siteUrl = "https://www.fixigoz.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Fixigoz India Pvt. Ltd. | Get It Done.", template: "%s | Fixigoz" },
  description: "Printing, stationery, corporate gifting, flower jewellery, event decoration, digital marketing and landscaping services in Pune. One partner. Many ways to get it done.",
  applicationName: "Fixigoz",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Fixigoz India Pvt. Ltd.", title: "Fixigoz — Get It Done.", description: "Creative, customized and professional services for business, celebrations and everyday spaces in Pune.", url: siteUrl, images: [{ url: "/assets/fixigoz-logo.webp", alt: "Fixigoz logo" }] },
  twitter: { card: "summary", title: "Fixigoz — Get It Done.", description: "Creative, customized and professional services in Pune.", images: ["/assets/fixigoz-logo.webp"] },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body className="min-h-screen bg-white text-slate-900 antialiased"><StructuredData/><Header/><main>{children}</main><Footer/><a href="https://wa.me/919921216238?text=Hello%20Fixigoz%2C%20I%20would%20like%20to%20discuss%20a%20requirement." target="_blank" rel="noopener noreferrer" aria-label="Chat with Fixigoz on WhatsApp" className="fixed bottom-5 right-5 z-40 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-green-700">WhatsApp ↗</a></body></html>;
}
