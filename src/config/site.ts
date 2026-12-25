/** Central site & brand configuration: SG Stonegold (Stonegold Electricals). */

function readEnv(key: string): string {
  const value = import.meta.env[key];
  return typeof value === "string" ? value.trim() : "";
}

function normalizeSiteUrl(raw: string): string {
  if (!raw) return "https://stonegold.in";
  return raw.replace(/\/+$/, "");
}

export interface SiteConfiguration {
  name: string;
  alternateName: string;
  shortName: string;
  copyrightYear: number;
  url: string;
  tagline: string;
  description: string;
  contact: {
    phone: string;
    phoneHref: string;
    whatsapp: string;
    email: string;
    emailHref: string;
    address: string;
  };
  social: { instagram: string };
  analytics: {
    gtmId: string;
    ga4MeasurementId: string;
  };
  verification: {
    google: string;
    bing: string;
    indexNowKey: string;
  };
}

export const siteConfig: SiteConfiguration = {
  name: "SG Stonegold",
  alternateName: "Stonegold Electricals",
  shortName: "SG Stonegold",
  copyrightYear: 2026,
  url: normalizeSiteUrl(readEnv("VITE_SITE_URL")),
  tagline: "Wires & cables engineered for safety.",
  description:
    "Explore SG Stonegold electrical wires, FR-LSH copper wires, digital AC stabilizers, LED flood lights and ultra slim downlights. Discover our product range.",
  contact: {
    phone: "+91 72720 89000",
    phoneHref: "tel:+917272089000",
    whatsapp: "917272089000",
    email: "stonegold9000@gmail.com",
    emailHref: "mailto:stonegold9000@gmail.com",
    address: "Nabha, Punjab, India",
  },
  social: {
    instagram: "https://www.instagram.com/stonegold_electricals/",
  },
  analytics: {
    gtmId: readEnv("VITE_GTM_ID"),
    ga4MeasurementId: readEnv("VITE_GA4_MEASUREMENT_ID"),
  },
  verification: {
    google: readEnv("VITE_GOOGLE_SITE_VERIFICATION"),
    bing: readEnv("VITE_BING_SITE_VERIFICATION"),
    indexNowKey: readEnv("VITE_INDEXNOW_KEY"),
  },
};

export const mainNav = [
  { label: "About", to: "/about" },
  { label: "Quality & Safety", to: "/quality-safety" },
  { label: "Become a Dealer", to: "/become-a-dealer" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const legalNav = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Warranty Policy", to: "/warranty" },
] as const;
