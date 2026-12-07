import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/components/layout/providers";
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
  metadataBase: new URL("https://ndaru-portfolio.web.app"),
  title: {
    default: "Ndaru Langgeng Santosa | UI/UX Designer & Software Engineer",
    template: "%s | Ndaru Langgeng Santosa Portfolio",
  },
  description:
    "Ndaru L Santosa — UI/UX Designer & Software Engineer in Tangerang. Bridging Figma decisions to production web and mobile.",
  keywords: [
    "Ndaru Langgeng Santosa",
    "UI/UX Designer Tangerang",
    "Software Engineer Indonesia",
    "Design System",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Ndaru Langgeng Santosa", url: "https://ndaru-portfolio.web.app" }],
  creator: "Ndaru Langgeng Santosa",
  publisher: "Ndaru Langgeng Santosa",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ndaru Langgeng Santosa | UI/UX Designer & Software Engineer",
    description:
      "Ndaru L Santosa — UI/UX Designer & Software Engineer in Tangerang. Bridging Figma decisions to production web and mobile.",
    url: "https://ndaru-portfolio.web.app",
    siteName: "Ndaru Langgeng Santosa Portfolio",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/assets/img/preview/preview.webp",
        width: 1200,
        height: 630,
        alt: "Ndaru Langgeng Santosa Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ndaru Langgeng Santosa | UI/UX Designer & Software Engineer",
    description:
      "Ndaru L Santosa — UI/UX Designer & Software Engineer in Tangerang.",
    images: ["/assets/img/preview/preview.webp"],
    creator: "@ndaruls",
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
