import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";

import { CUSTOMIZATION_SCRIPT, DEFAULT_THEME, THEME_SCRIPT } from "@/lib/theme";

import { SiteFooter } from "./_components/layout/site-footer";
import { SiteHeader } from "./_components/layout/site-header";
import { SkipLink } from "./_components/layout/skip-link";
import { TopBanner } from "./_components/layout/top-banner";
import { BASE_KEYWORDS, ogImagePath, TAGLINE } from "./_config/seo";
import { SITE, SITE_URL } from "./_config/site";
import { JsonLd } from "./_components/seo/json-ld";
import { siteGraph } from "./_lib/structured-data";

import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Handwriting for the margin notes on the landing page drawings. Used sparingly, so one weight. */
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name}: ${TAGLINE} for React, Tailwind CSS and Base UI`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...BASE_KEYWORDS],
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: `${SITE.name}: ${TAGLINE}`,
    description: SITE.description,
    images: [{ url: ogImagePath("home", "default"), width: 1200, height: 630, alt: `${SITE.name}: ${TAGLINE}`, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}: ${TAGLINE}`,
    description: SITE.description,
    images: [{ url: ogImagePath("home", "default"), alt: `${SITE.name}: ${TAGLINE}` }],
  },
  // Search Console / Bing verification, set in production (see .env.example).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      // Smooth in-page anchor scrolling (base.css), instant on route changes.
      data-scroll-behavior="smooth"
      // THEME_SCRIPT corrects data-theme before paint; the DOM must win.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CUSTOMIZATION_SCRIPT }} />
      </head>
      <body className="min-h-full">
        <JsonLd data={siteGraph()} />
        {/* Base UI: own stacking context so portaled popups sit above the page. */}
        <div className="isolate flex min-h-dvh flex-col">
          <SkipLink />
          <TopBanner />
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
