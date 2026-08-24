import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  // Required so relative paths in openGraph work correctly
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://zeecleaningservices.com"
  ),
  title: "Zee Cleaning Services | Professional Sofa, Water Tank, Carpet & Deep Cleaning",
  description: "Premier eco-friendly cleaning services for home & business. Sofa cleaning, chair washing, carpet steam wash, curtain cleaning, bed mattress sanitization, plastic & cement water tank cleaning, car detailing, commercial cleaning & solar panel wash.",
  keywords: [
    "Sofa Cleaning Service",
    "Sofa Cleaning",
    "Chair Cleaning",
    "Carpet Cleaning",
    "Curtain Cleaning",
    "Bed Mattress Cleaning",
    "Plastic Water Tank Cleaning",
    "Cement Water Tank Cleaning",
    "Deep Cleaning",
    "Car Detailing",
    "Commercial Deep Cleaning",
    "Solar Panel Cleaning",
    "Zee Cleaning Services"
  ],
  openGraph: {
    title: "Zee Cleaning Services | Premium Doorstep Eco Cleaning",
    description: "Sofa, Carpet, Water Tank & Solar Panel Cleaning with Instant WhatsApp Booking.",
    type: "website",
    images: [{ url: "/image.png" }], // Fixed: Root relative path
  },
  icons: {
    icon: "/image.png",
    shortcut: "/image.png",
    apple: "/image.png",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
