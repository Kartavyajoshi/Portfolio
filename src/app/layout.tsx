import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SpaceBackground } from "@/components/space/SpaceBackground";
import { siteConfig } from "@/data/siteConfig";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.summary,
  keywords: [
    "Kartavya Joshi",
    "Cybersecurity Engineer",
    "VAPT",
    "OT Assessment",
    "ICS Security",
    "Penetration Testing",
    "Malware Analysis",
    "Odoo Security Hall of Fame",
    "ABB Cybersecurity",
    "NFSU Cyber Security",
    "WinSecure",
    "Heuresis",
    "IntelCore OSINT",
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        <SpaceBackground />
        <Navbar />
        <main className="relative z-10 flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
