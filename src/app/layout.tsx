import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { BUSINESS } from "@/lib/business";
import "./globals.css";

const SITE_URL = "https://abdosh001.github.io/mavi-at-binicilik/";

const instrument = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1729",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  title: "Mavi At Binicilik | Binicilik Kulübü, Otel & Restoran — Gümüşdere, Sarıyer",
  description:
    "Gümüşdere, Sarıyer’de binicilik dersleri, kahvaltı ve restoran, Mavi At Hotel konaklaması ve özel etkinlikler. Salı–Pazar 09:00–19:00. WhatsApp veya telefonla rezervasyon.",
  keywords: [
    "Mavi At Binicilik",
    "Mavi At Binicilik Merkezi",
    "Mavi At Hotel",
    "Gümüşdere binicilik",
    "Sarıyer binicilik kulübü",
    "İstanbul at binme",
    "Sarıyer kahvaltı",
    "Gümüşdere otel",
    "Sarıyer at çiftliği",
  ],
  manifest: `${SITE_URL}manifest.webmanifest`,
  openGraph: {
    url: SITE_URL,
    title: "Mavi At Binicilik | Gümüşdere, Sarıyer, İstanbul",
    description:
      "Binicilik dersleri, kır kahvaltısı, restoran, Mavi At Hotel ve özel etkinlikler. Salı–Pazar 09:00–19:00.",
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    siteName: "Mavi At Binicilik",
    images: [
      {
        url: `${SITE_URL}images/hero.webp`,
        width: 1920,
        height: 1280,
        alt: "Mavi At Binicilik — Gümüşdere, Sarıyer, İstanbul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mavi At Binicilik | Binicilik Kulübü, Otel & Restoran",
    description:
      "Gümüşdere, Sarıyer’de binicilik dersleri, kahvaltı ve restoran, Mavi At Hotel ve özel etkinlikler.",
    images: [`${SITE_URL}images/hero.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "SportsActivityLocation"],
  "@id": `${SITE_URL}#organization`,
  url: SITE_URL,
  name: BUSINESS.name,
  alternateName: ["Mavi At Binicilik Merkezi", BUSINESS.hotelName],
  logo: `${SITE_URL}images/logo-mark-navy.webp`,
  image: [
    `${SITE_URL}images/hero.webp`,
    `${SITE_URL}images/about-farm.webp`,
    `${SITE_URL}images/riding-lessons.webp`,
    `${SITE_URL}images/hotel-room.webp`,
    `${SITE_URL}images/restaurant-breakfast.webp`,
    `${SITE_URL}images/events-space.webp`,
  ],
  description:
    "Gümüşdere, Sarıyer, İstanbul’da binicilik kulübü, binicilik dersleri, kahvaltı ve restoran, Mavi At Hotel konaklaması, toplantı ve etkinlik alanı.",
  telephone: BUSINESS.phoneDisplay,
  areaServed: {
    "@type": "City",
    name: "İstanbul",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.district,
    addressRegion: BUSINESS.address.city,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [BUSINESS.instagramUrl, BUSINESS.googleMapsUrl],
  hasMap: BUSINESS.googleMapsUrl,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mavi At Deneyimler",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Binicilik Dersleri" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Mavi At Hotel Konaklama" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Restoran & Kahvaltı" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Toplantı & Etkinlikler" },
      },
    ],
  },
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible entrance",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible parking",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible restroom",
      value: true,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${instrument.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bone text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
