import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { SEO_DATA } from "@/lib/seed-data";

const DEFAULT_OG = "/og-image.png";

function readLocalImageDimensions(
  imagePath: string,
): { width: number; height: number } | undefined {
  if (!imagePath.startsWith("/")) return undefined;
  try {
    const file = readFileSync(join(process.cwd(), "public", imagePath));
    // PNG IHDR chunk
    if (file.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") {
      return {
        width: file.readUInt32BE(16),
        height: file.readUInt32BE(20),
      };
    }
    // WebP RIFF header
    if (
      file.subarray(0, 4).toString("ascii") === "RIFF" &&
      file.subarray(8, 12).toString("ascii") === "WEBP"
    ) {
      const chunk = file.subarray(12, 16).toString("ascii");
      if (chunk === "VP8 " && file.length >= 30) {
        return {
          width: file.readUInt16LE(26) & 0x3fff,
          height: file.readUInt16LE(28) & 0x3fff,
        };
      }
      if (chunk === "VP8L" && file.length >= 25) {
        const bits = file.readUInt32LE(21);
        return {
          width: (bits & 0x3fff) + 1,
          height: ((bits >> 14) & 0x3fff) + 1,
        };
      }
      if (chunk === "VP8X" && file.length >= 30) {
        return {
          width: 1 + (file[24] | (file[25] << 8) | (file[26] << 16)),
          height: 1 + (file[27] | (file[28] << 8) | (file[29] << 16)),
        };
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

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
  const dimensions = readLocalImageDimensions(ogImage);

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
          ...(dimensions ? dimensions : {}),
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
