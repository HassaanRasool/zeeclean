import type { Metadata } from "next";
import { Besley, Figtree } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY_CONFIG, SITE_URL } from "@/data/companyConfig";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

// Clarendon-style serif, close to the lettering in the logo
const besley = Besley({ variable: "--font-besley", subsets: ["latin"], weight: ["700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cleaning Services in Lahore | Sofa, Carpet & Deep Cleaning | Zee Services",
    template: "%s | Zee Services",
  },
  description:
    "Doorstep sofa, carpet, mattress, curtain, water tank and deep home cleaning in Lahore. See prices online and book on WhatsApp or by phone: 0327 1770370.",
  openGraph: {
    title: "Zee Services | Cleaning Services in Lahore",
    description: "Sofa, carpet, mattress, water tank and deep home cleaning in Lahore. Book on WhatsApp.",
    type: "website",
    siteName: "Zee Services",
    images: [{ url: "/image.png" }],
  },
  icons: {
    icon: "/image.png",
    shortcut: "/image.png",
    apple: "/image.png",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: COMPANY_CONFIG.shortName,
  url: SITE_URL,
  image: `${SITE_URL}${COMPANY_CONFIG.logo}`,
  telephone: COMPANY_CONFIG.phoneHref.replace("tel:", ""),
  email: COMPANY_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "House No. 152, C Block, Pak Arab Housing Society, Main Ferozepur Road",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  areaServed: { "@type": "City", name: "Lahore" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "22:00",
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
      className={`${figtree.variable} ${besley.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <JsonLd data={businessJsonLd} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
