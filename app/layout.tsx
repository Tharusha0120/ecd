import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ecodesignconsultancy.com"),
  title: {
    default: "Eco Design Consultancy | Sustainable Architecture Studio, Colombo",
    template: "%s | Eco Design Consultancy",
  },
  description:
    "Eco Design Consultancy is a Colombo-based architecture, landscape and interior design practice creating sustainable, climate-responsive buildings across Sri Lanka since 2007.",
  keywords: [
    "sustainable architecture Sri Lanka",
    "eco architecture Colombo",
    "landscape design",
    "green building consultancy",
    "LEED architecture firm",
  ],
  openGraph: {
    title: "Eco Design Consultancy | Sustainable Architecture Studio",
    description:
      "Architecture, landscape and interiors practice designing from climate and site ecology outward.",
    url: "https://www.ecodesignconsultancy.com",
    siteName: "Eco Design Consultancy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eco Design Consultancy",
    description:
      "Sustainable architecture, landscape and interiors practice based in Colombo, Sri Lanka.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-paper font-body text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
