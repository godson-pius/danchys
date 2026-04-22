import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Danchys Global | #1 Medical & Pharmaceutical Supply Company in Nigeria",
  description: "Danchys Global is a leading medical sourcing and pharmaceutical supply company in Lagos, Nigeria. We specialize in hard-to-find medications, medical consumables, and global sourcing from India, Turkey, and China.",
  keywords: [
    "medical supply Nigeria", 
    "pharmaceutical company Lagos", 
    "global medical sourcing", 
    "hard-to-find medications Nigeria", 
    "hospital consumables supply", 
    "Danchys Global",
    "medical procurement Africa",
    "specialty drugs Nigeria"
  ],
  authors: [{ name: "Danchys Global" }],
  metadataBase: new URL("https://danchysglobal.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Danchys Global | Delivering Health, Connecting Supply Chains",
    description: "Reliable medical sourcing and pharmaceutical supply for hospitals and pharmacies across Africa.",
    url: "https://danchysglobal.com",
    siteName: "Danchys Global",
    images: [
      {
        url: "/medical_supply_hero_1776813833638.png",
        width: 1200,
        height: 630,
        alt: "Danchys Global Medical Supply",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danchys Global | Medical Supply & Sourcing",
    description: "Your trusted partner in medical supply and global sourcing.",
    images: ["/medical_supply_hero_1776813833638.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Danchys Global",
    "image": "https://danchysglobal.com/medical_supply_hero_1776813833638.png",
    "@id": "https://danchysglobal.com",
    "url": "https://danchysglobal.com",
    "telephone": "+2347030291664",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Lagos",
      "addressLocality": "Lagos",
      "addressRegion": "Lagos",
      "addressCountry": "NG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 6.5244,
      "longitude": 3.3792
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://facebook.com/danchysglobal",
      "https://instagram.com/danchysglobal"
    ],
    "description": "Fast-growing medical sourcing and supply company committed to providing healthcare institutions with reliable access to high-quality pharmaceutical products."
  };

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
