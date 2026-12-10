import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { asset } from "@/lib/base-path";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Swap to the real production domain when known.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://simplrun.ai";

const TITLE = "simplrun.ai — ERP, simply run | ERPNext set up and run by AI";
const DESCRIPTION =
  "simplrun.ai sets up ERPNext for your business and lets your team run daily work by simply asking. Standard onboarding at little or no cost, simple per-user pricing.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: "%s · simplrun.ai",
  },
  description: DESCRIPTION,
  keywords: [
    "ERPNext",
    "ERPNext implementation",
    "ERP for SMEs",
    "AI ERP",
    "ERP for small business",
    "simplrun.ai",
  ],
  applicationName: "simplrun.ai",
  authors: [{ name: "simplrun.ai" }],
  creator: "simplrun.ai",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: asset("/simplrun_logo_favicon.svg"), type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "simplrun.ai",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
