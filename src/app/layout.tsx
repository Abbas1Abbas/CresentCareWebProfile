import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { RootLayoutType } from "@/type"
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
});

export const metadata: Metadata = {
  title: "HB Luggage | Premium Travel Gear",
  description: "HB Luggage | Best Bags, Trolly, Luggage In Karachi, Pakistan",
  keywords: ["trolly", "affordable luggage", "affordable trolly bags", "luggage", "travel bags", "suitcases", "premium luggage", "HB Luggage"],
  authors: [{ name: "HB Luggage Team", url: "https://hbluggage.com" }],
  openGraph: {
    title: "HB Luggage",
    description: "Explore premium quality luggage for your travel needs.",
    url: "https://hbluggage.com",
    siteName: "HB Luggage",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 819.6,
        alt: "HB Luggage - Travel in Style",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HB Luggage",
    description: "Explore premium travel bags and suitcases at HB Luggage.",
    images: ["/logo.jpg"],
  },
  metadataBase: new URL("https://hbluggage.com"), // current url
};

export default function RootLayout(
  { children } : RootLayoutType
) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
