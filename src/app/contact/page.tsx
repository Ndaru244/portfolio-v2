import type { Metadata } from "next";
import ContactHubClient from "@/components/portfolio/views/ContactHubClient";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Ndaru L Santosa — open to full-time, contract, and freelance. Hybrid in Kabupaten Tangerang and Jakarta.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactHubClient />;
}
