import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Isaiah's Figtree | Eco-Friendly NYC Garden & Plant Services",
    template: "%s | Isaiah's Figtree",
  },
  description:
    "Isaiah's Figtree provides eco-friendly gardening, landscaping, plantscaping, and horticultural workshop services across Manhattan, Brooklyn, Queens, and The Bronx.",
  keywords: [
    "NYC gardening",
    "landscaping",
    "plantscaping",
    "indoor plants",
    "garden services",
    "New York City",
    "eco-friendly gardening",
    "horticultural therapy",
    "workshops",
  ],
  openGraph: {
    title: "Isaiah's Figtree | Eco-Friendly NYC Garden & Plant Services",
    description:
      "Eco-friendly gardening, landscaping, and plantscaping services across New York City.",
    type: "website",
    locale: "en_US",
    siteName: "Isaiah's Figtree",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
