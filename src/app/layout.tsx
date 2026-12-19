import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const siteUrl = "https://fixigoz.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Fixigoz | Professional Services",
    template: "%s | Fixigoz",
  },

  description:
    "Discover professional services with Fixigoz. Explore our services, learn how it works and get in touch.",

  openGraph: {
    type: "website",
    siteName: "Fixigoz",
    title: "Fixigoz | Professional Services",
    description: "Discover professional services with Fixigoz.",
    url: siteUrl,
    images: ["/assets/og-image.jpg"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fixigoz",
    description: "Discover professional services with Fixigoz.",
    images: ["/assets/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}