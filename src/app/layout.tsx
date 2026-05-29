import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brand } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | Premium Real Estate Consultant in Hyderabad`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Find verified premium apartments, villas, plots, rentals, and investment properties in Kokapet, Tellapur, Neopolis, and prime Hyderabad locations.",
  keywords: [
    "Hyderabad real estate consultant",
    "Flats for sale in Hyderabad",
    "Properties in Kokapet",
    "Apartments in Tellapur",
    "Luxury properties in Neopolis",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#fbfaf6] text-[#102a43]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
