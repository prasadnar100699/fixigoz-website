import type { MetadataRoute } from "next";
const siteUrl = "https://www.fixigoz.com";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you"] }], sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl };
}
