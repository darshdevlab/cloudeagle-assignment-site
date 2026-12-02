import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteFrame from "@/components/SiteFrame";
import { TourProvider } from "@/components/Tour";
import OpenAtTop, { OPEN_AT_TOP_SCRIPT } from "@/components/OpenAtTop";
import { THEME_SCRIPT } from "@/lib/theme-script";

/** Local copies of the same Google families, so the Vercel build does not have to fetch fonts at compile time. */
const sans = localFont({ src: "../fonts/hanken-grotesk-latin.woff2", weight: "400 600", variable: "--font-hanken", display: "swap" });
const mono = localFont({ src: "../fonts/jetbrains-mono-latin.woff2", weight: "400 600", variable: "--font-jetbrains", display: "swap" });
const serif = localFont({ src: "../fonts/fraunces-latin.woff2", weight: "400 600", variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: { default: "AI-Generated Integration Builder — CloudEagle assignment", template: "%s — CloudEagle assignment" },
  description: "Senior PM assignment: an AI-generated integration builder for users, usage and licences.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" style={{ colorScheme: "light" }} suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#19150F" media="(prefers-color-scheme: dark)" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: OPEN_AT_TOP_SCRIPT }} />
      </head>
      <body>
        <OpenAtTop />
        <TourProvider>
          <SiteFrame>{children}</SiteFrame>
        </TourProvider>
      </body>
    </html>
  );
}
