import type { Metadata } from "next";
import HomeClientView from "@/components/portfolio/views/HomeClientView";
import { SEO_DATA } from "@/lib/seed-data";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: SEO_DATA.title,
    description: SEO_DATA.description,
    path: "/",
  }),
  metadataBase: new URL(SEO_DATA.canonicalBase),
  keywords: SEO_DATA.keywords,
  authors: [{ name: "Ndaru Langgeng Santosa", url: SEO_DATA.canonicalBase }],
  creator: "Ndaru Langgeng Santosa",
  publisher: "Ndaru Langgeng Santosa",
};

export default function HomePage() {
  return <HomeClientView />;
}
