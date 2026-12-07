import type { Metadata } from "next";
import DesignHubClient from "@/components/portfolio/views/DesignHubClient";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "UI/UX Design",
  description:
    "UI/UX design track — research, systems, prototypes, and handoff ready for implementation.",
  path: "/design",
});

export default function DesignPage() {
  return <DesignHubClient />;
}
