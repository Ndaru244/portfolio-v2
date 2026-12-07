import type { Metadata } from "next";
import EngineeringHubClient from "@/components/portfolio/views/EngineeringHubClient";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Engineering",
  description:
    "Engineering track — production web and mobile systems with stack, constraints, and delivery notes.",
  path: "/engineering",
});

export default function EngineeringPage() {
  return <EngineeringHubClient />;
}
