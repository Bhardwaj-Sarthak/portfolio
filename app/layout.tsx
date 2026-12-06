import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sarthak Bhardwaj | Data Scientist",
    template: "%s | Sarthak Bhardwaj",
  },
  description:
    "Sarthak Bhardwaj's portfolio featuring data science projects, AI applications, Hugging Face Spaces, and research publications.",
  authors: [{ name: "Sarthak Bhardwaj" }],
  creator: "Sarthak Bhardwaj",
  keywords: [
    "Sarthak Bhardwaj",
    "data scientist",
    "machine learning",
    "AI",
    "portfolio",
    "Hugging Face",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Sarthak Bhardwaj",
    title: "Sarthak Bhardwaj | Data Scientist",
    description:
      "Data science projects, AI applications, Hugging Face Spaces, and research publications.",
  },
  twitter: {
    card: "summary",
    title: "Sarthak Bhardwaj | Data Scientist",
    description:
      "Data science projects, AI applications, Hugging Face Spaces, and research publications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
