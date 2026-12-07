import type { Metadata } from "next";
import { SEO_DATA } from "@/lib/seed-data";

const DEFAULT_OG = "/assets/img/preview/preview.webp";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const base = SEO_DATA.canonicalBase.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized === "/" ? "" : normalized}` || base;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image || SEO_DATA.ogImage || DEFAULT_OG;

  return {
    title: title.includes("|") ? { absolute: title } : title,
    description,
    alternates: { canonical: path === "/" ? "/" : path },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SEO_DATA.siteName,
      locale: SEO_DATA.locale || "id_ID",
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: SEO_DATA.twitterHandle,
    },
  };
}
