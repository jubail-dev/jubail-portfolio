
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { Manrope, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Preloader } from "@/components/layout/preloader";
import { PublicOnly } from "@/components/layout/public-only";
import {
  PageTransition,
  ScrollProgress,
  SpotlightCursor,
} from "@/components/motion";
import { AppToaster } from "@/components/shared/toast";
import { safeSettings } from "@/lib/public-data";
import { getCanonicalBase, getSiteUrl } from "@/lib/site-url";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  const settings = await safeSettings();

  const siteTitle =
    settings?.seoDefaults?.metaTitle?.trim() ||
    settings?.websiteTitle ||
    "Jubail — Frontend Developer";

  const siteDescription =
    settings?.seoDefaults?.metaDescription?.trim() ||
    settings?.websiteDescription ||
    "Portfolio of Jubail, a frontend developer building modern, responsive, and accessible web experiences.";

  const canonical = getCanonicalBase(settings);
  const ogImage = settings?.seoDefaults?.ogImage;

  return {
    metadataBase: getSiteUrl(settings),
    title: {
      default: siteTitle,
      template: "%s | Jubail",
    },
    description: siteDescription,
    keywords: [
      "Jubail",
      "frontend developer",
      "web developer",
      "React developer",
      "Next.js developer",
      "TypeScript",
      "Tailwind CSS",
      "portfolio",
    ],
    authors: [{ name: "Jubail" }],
    creator: "Jubail",
    applicationName: "Jubail Portfolio",
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteTitle,
      title: siteTitle,
      description: siteDescription,
      url: canonical,
      images: ogImage ? [{ url: ogImage, alt: siteTitle }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {/* Sibling of PageTransition: one run per document load, never per route. */}
        <Preloader />

        <Suspense fallback={null}>
          <ScrollProgress />
          <SpotlightCursor />
        </Suspense>

        <Suspense
          fallback={<div className="h-20 border-b border-border bg-background" />}
        >
          <PublicOnly>
            <Navbar />
          </PublicOnly>
        </Suspense>

        <Suspense fallback={children}>
          <PageTransition>{children}</PageTransition>
        </Suspense>

        <Suspense
          fallback={<div className="h-64 border-t border-border bg-background" />}
        >
          <PublicOnly>
            <Footer />
          </PublicOnly>
        </Suspense>

        <AppToaster />
      </body>
    </html>
  );
}
