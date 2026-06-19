import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { BRAND, CONTACT } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = `https://${BRAND.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PAWS Boutique Pet | Camisetas para Perros",
    template: "%s | PAWS Boutique Pet",
  },
  description:
    "Camisetas premium de la Selección Colombia para perros. Envíos en Rionegro y todo el Oriente Antioqueño.",
  keywords: [
    "camisetas para perros",
    "ropa para mascotas",
    "boutique pet",
    "camiseta selección Colombia perro",
    "ropa premium para perros",
    "Rionegro Antioquia mascotas",
  ],
  authors: [{ name: BRAND.full }],
  category: "Pet Fashion",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: BRAND.full,
    title: "PAWS Boutique Pet | Camisetas para Perros",
    description:
      "Tu mejor amigo también merece vestir la pasión. Camisetas premium de la Selección Colombia para perros, hechas con amor en Rionegro, Antioquia.",
    images: [
      {
        url: "/og/paws-og.jpg",
        width: 1200,
        height: 630,
        alt: "PAWS Boutique Pet — Camiseta Selección Colombia para perros",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PAWS Boutique Pet | Camisetas para Perros",
    description:
      "Camisetas premium de la Selección Colombia para perros. Envíos en Rionegro y todo el Oriente Antioqueño.",
    images: ["/og/paws-og.jpg"],
  },
  icons: {
    icon: "/logo/isotipo_ink_t.png",
    apple: "/logo/isotipo_ink_t.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#F6EEE2",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Camiseta Selección Colombia para perros",
  image: `${SITE_URL}/og/paws-og.jpg`,
  description:
    "Camiseta premium de la Selección Colombia para perros, tela transpirable y calce anatómico. Disponible en tallas XS a XXL.",
  brand: { "@type": "Brand", name: BRAND.full },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "COP",
    lowPrice: "35000",
    highPrice: "45000",
    availability: "https://schema.org/InStock",
    areaServed: "Oriente Antioqueño, Colombia",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "5",
  },
};

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: BRAND.full,
  image: `${SITE_URL}/og/paws-og.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.location.city,
    addressRegion: "Antioquia",
    addressCountry: "CO",
  },
  areaServed: "Oriente Antioqueño",
  sameAs: [CONTACT.instagram.url],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
        />
      </head>
      <body className="font-body bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
