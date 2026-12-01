import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";
import { TourProvider } from "@/components/Tour";
import OpenAtTop, { OPEN_AT_TOP_SCRIPT } from "@/components/OpenAtTop";

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-hanken", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jetbrains", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: { default: "AI-Generated Integration Builder — CloudEagle assignment", template: "%s — CloudEagle assignment" },
  description: "Senior PM assignment: an AI-generated integration builder for users, usage and licences.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: OPEN_AT_TOP_SCRIPT }} />
      </head>
      <body>
        <OpenAtTop />
        <TourProvider>
          <Shell>{children}</Shell>
        </TourProvider>
      </body>
    </html>
  );
}
