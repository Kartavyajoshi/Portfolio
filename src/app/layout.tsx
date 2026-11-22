import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.summary,
  keywords: [
    "Kartavya Joshi",
    "Cybersecurity Engineer",
    "VAPT",
    "Penetration Testing",
    "Malware Analysis",
    "Odoo Security Hall of Fame",
    "ABB Cybersecurity",
    "NFSU Cyber Security",
    "WinSecure",
    "IntelCore OSINT",
    "Agneyastra",
    "MalwareScope",
    "ISC2 CC"
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kartavyajoshi.github.io",
    title: siteConfig.title,
    description: siteConfig.summary,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.summary,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080a0f] text-[#f1f5f9] selection:bg-emerald-500/20 selection:text-emerald-200">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
