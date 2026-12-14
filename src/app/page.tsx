import type { Metadata } from "next";
import HomeClientView from "@/components/portfolio/views/HomeClientView";
import { SEO_DATA } from "@/lib/seed-data";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: SEO_DATA.title,
  description: SEO_DATA.description,
  path: "/",
});

export default function HomePage() {
  return <HomeClientView />;
}
