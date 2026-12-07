import type { Metadata } from "next";
import AboutHubClient from "@/components/portfolio/views/AboutHubClient";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Ndaru L Santosa — UI/UX Designer & Software Engineer bridging design decisions to shippable code.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutHubClient />;
}
