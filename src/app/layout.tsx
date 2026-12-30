import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY_CONFIG, SITE_URL } from "@/data/companyConfig";
import "./globals.css";

const heading = Red_Hat_Display({ variable: "--font-heading", subsets: ["latin"], weight: ["700", "800"] });
const body = Red_Hat_Text({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: COMPANY_CONFIG.name,
  // Google Search Console ownership. Removing it ends the verification.
  verification: { google: "PhHJsVN2EAX-qpPtS-ojGLxT_XQ8z0jRwtkgF1x2Mdo" },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "HomeAndConstructionBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: COMPANY_CONFIG.name,
      slogan: COMPANY_CONFIG.tagline,
      url: SITE_URL,
      logo: `${SITE_URL}/image.png`,
      image: `${SITE_URL}/image.png`,
      telephone: COMPANY_CONFIG.phoneHref.replace("tel:", ""),
      email: COMPANY_CONFIG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Pak Arab Housing Society, Main Ferozepur Road",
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
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: COMPANY_CONFIG.name,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-navy">
        <JsonLd data={siteJsonLd} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
