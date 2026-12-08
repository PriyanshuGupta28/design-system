import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { DEFAULT_THEME, THEME_SCRIPT } from "@/lib/theme";

import { SiteFooter } from "./_components/layout/site-footer";
import { SiteHeader } from "./_components/layout/site-header";
import { SkipLink } from "./_components/layout/skip-link";
import { SITE } from "./_config/site";

import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full">
        {/* Base UI: own stacking context so portaled popups sit above the page. */}
        <div className="isolate flex min-h-dvh flex-col">
          <SkipLink />
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
