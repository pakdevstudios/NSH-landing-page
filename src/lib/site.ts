/**
 * Central site configuration — single source of truth for contact details,
 * URLs and brand info used across SEO metadata, structured data and the UI.
 */
export const siteConfig = {
  name: "NSH Consulting F.Z.C",
  shortName: "NSH Group",
  tagline: "Building International Businesses",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nsh-group.com",
  phone: "+971 58 503 5428",
  phoneRaw: "971585035428",
  whatsapp: "https://wa.me/971585035428",
  email: "contact@nsh-group.com",
  address: {
    locality: "Ajman Free Zone",
    country: "AE",
    countryName: "United Arab Emirates",
  },
  locales: ["fr", "en"] as const,
  defaultLocale: "fr" as const,
} as const;

export type Locale = (typeof siteConfig.locales)[number];

/** Anchor sections used by the navbar and footer links. */
export const navSections = [
  { id: "accueil", fr: "Accueil", en: "Home" },
  { id: "apropos", fr: "À Propos", en: "About" },
  { id: "services", fr: "Nos Services", en: "Services" },
  { id: "secteurs", fr: "Secteurs", en: "Sectors" },
  { id: "implantations", fr: "Implantations", en: "Offices" },
  { id: "actualites", fr: "Actualités", en: "News" },
  { id: "contact", fr: "Contact", en: "Contact" },
] as const;
