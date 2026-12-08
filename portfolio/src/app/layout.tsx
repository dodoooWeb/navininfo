/* ──────────────────────────────────────────────
 * Root Layout
 * Architectural portfolio metadata, SEO,
 * ThemeProvider, and layout foundation.
 * ────────────────────────────────────────────── */

import type { Metadata } from "next";
import Providers from "@/components/layout/Providers";
import { siteConfig } from "@/data/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chheangnavin.com"),
  title: siteConfig.title,
  description:
    "Architectural portfolio of Chheang Navin, 4th-year Architecture Student at Norton University, Phnom Penh. Featuring Studio House, Co-Living, and Architecture Research Center projects.",
  keywords: [
    "Chheang Navin",
    "Architectural Portfolio",
    "Architecture Student",
    "Norton University",
    "Phnom Penh Architecture",
    "AutoCAD 2D",
    "SketchUp",
    "D5 Render",
    "V-Ray",
    "Sustainable Architecture",
    "Studio House",
    "Co-Living",
    "Architecture Research Center",
  ],
  authors: [{ name: siteConfig.fullName }],
  openGraph: {
    type: "website",
    title: siteConfig.title,
    description:
      "Explore selected architectural works, technical floor plans, form development, and 3D renderings by Chheang Navin.",
    siteName: siteConfig.fullName,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-900"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
