import type { MetadataRoute } from "next";
import { SEO_DATA } from "@/lib/seed-data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = SEO_DATA.canonicalBase.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
