/** Central site configuration: brand identity, contact details and navigation. */
interface SiteConfiguration {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  contact: { phone: string; whatsapp: string; email: string; address: string };
  social: { instagram: string };
}

export const siteConfig: SiteConfiguration = {
  name: "Stonegold Electricals",
  shortName: "SG Stonegold",
  tagline: "Wires & cables engineered for safety.",
  description:
    "Discover Stonegold Electricals: FR and FR-LSH wires and cables, voltage stabilizers and LED lighting.",
  // Populate verified business details before developing the contact page.
  // whatsapp: full number with country code, digits only (e.g. 91XXXXXXXXXX).
  contact: { phone: "", whatsapp: "917814272742", email: "", address: "" },
  social: {
    instagram: "https://www.instagram.com/stonegold_electricals/",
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
