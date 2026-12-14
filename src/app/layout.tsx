import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/components/layout/providers";
import { SEO_DATA } from "@/lib/seed-data";
import "./globals.css";

const display = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600"],
});

const text = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-text",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_DATA.canonicalBase),
  title: {
    default: SEO_DATA.title,
    template: `%s | ${SEO_DATA.siteName}`,
  },
  description: SEO_DATA.description,
  keywords: SEO_DATA.keywords,
  authors: [{ name: "Ndaru Langgeng Santosa", url: SEO_DATA.canonicalBase }],
  creator: "Ndaru Langgeng Santosa",
  publisher: "Ndaru Langgeng Santosa",
  alternates: { canonical: "/" },
  openGraph: {
    title: SEO_DATA.title,
    description: SEO_DATA.description,
    url: SEO_DATA.canonicalBase,
    siteName: SEO_DATA.siteName,
    locale: SEO_DATA.locale || "id_ID",
    type: "website",
    images: [
      {
        url: SEO_DATA.ogImage,
        width: 1200,
        height: 630,
        alt: SEO_DATA.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_DATA.title,
    description: SEO_DATA.description,
    images: [SEO_DATA.ogImage],
    creator: SEO_DATA.twitterHandle,
  },
  robots: {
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#05070a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
