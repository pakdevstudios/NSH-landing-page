import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { LanguageProvider } from "@/lib/i18n";
import { UIProvider } from "@/lib/ui";
import { AppointmentModal } from "@/components/AppointmentModal";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e1a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "NSH Consulting F.Z.C – Building International Businesses | Dubai UAE",
    template: "%s | NSH Consulting F.Z.C",
  },
  description:
    "NSH Consulting, cabinet de conseil international basé à Dubaï. Création de société aux Émirats, conseil en management, gestion de projets, développement international en Afrique, Europe et Moyen-Orient.",
  keywords: [
    "création société Dubaï",
    "conseil entreprise Dubai",
    "holding Dubai",
    "investir à Dubaï",
    "développement international",
    "gestion de projet international",
    "business consulting UAE",
    "Dubai business consulting",
    "expansion internationale",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "NSH Consulting F.Z.C – Building International Businesses | Dubai UAE",
    description:
      "Cabinet de conseil international basé à Dubaï : création de société aux Émirats, conseil en management, développement international en Afrique, Europe et Moyen-Orient.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NSH Consulting F.Z.C – Building International Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NSH Consulting F.Z.C – Building International Businesses",
    description:
      "Cabinet de conseil international basé à Dubaï. Création de société, conseil et développement international.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  description:
    "Cabinet de conseil international basé à Dubaï : création de société aux Émirats, conseil en management, gestion de projets et développement international.",
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ajman",
    addressRegion: "Ajman Free Zone",
    addressCountry: "AE",
  },
  areaServed: ["AE", "FR", "MA", "Africa", "Middle East", "Europe"],
  slogan: siteConfig.tagline,
  sameAs: [siteConfig.whatsapp],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <UIProvider>
            {children}
            <AppointmentModal />
          </UIProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
