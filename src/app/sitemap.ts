import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
const siteUrl = "https://www.fixigoz.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map(s => `/services/${s.slug}`), "/how-it-works", "/gallery", "/contact", "/privacy-policy", "/terms"];
  return paths.map(path => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : path.startsWith("/services/") ? 0.85 : 0.65 }));
}
