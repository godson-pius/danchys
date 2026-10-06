import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Danchys Global | Healthcare Market Entry & Partnerships in Africa",
  description:
    "Danchys Global helps international healthcare and pharmaceutical companies enter, navigate, and grow across African markets through market intelligence, partnerships, distribution, and strategic support.",
  keywords: [
    "healthcare market entry Nigeria",
    "pharmaceutical market access Africa",
    "medical distribution Lagos",
    "pharmaceutical supply Nigeria",
    "Danchys Global",
    "Nigeria healthcare partnerships",
    "medical sourcing Africa",
    "Idumota pharmaceutical market access"
  ],
  authors: [{ name: "Danchys Global" }],
  metadataBase: new URL("https://danchysglobal.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Danchys Global | Healthcare Market Entry & Partnerships in Africa",
    description:
      "Danchys Global helps international healthcare and pharmaceutical companies enter, navigate, and grow across African markets through market intelligence, partnerships, distribution, and strategic support.",
    url: "https://danchysglobal.com",
    siteName: "Danchys Global",
    images: [
      {
        url: "/medical_supply_hero_1776813833638.png",
        width: 1200,
        height: 630,
        alt: "Danchys Global Healthcare Market Entry & Pharmaceutical Distribution",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danchys Global | Healthcare Market Entry & Partnerships in Africa",
    description:
      "Helping international healthcare and pharmaceutical companies navigate market entry, partnerships, distribution, and growth in Africa.",
    images: ["/medical_supply_hero_1776813833638.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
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
    "email": "danchysglobal@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lagos",
      "addressRegion": "Lagos State",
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
    "description":
      "Lagos-based pharmaceutical and medical supply company facilitating market entry, strategic partnerships, distribution, and supply-chain operations across Nigeria and Africa."
  };

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased text-slate-800 bg-white">
        {children}
      </body>
    </html>
  );
}
