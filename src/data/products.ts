import frWire from "@/assets/products/fr-multistrand-wire.jpg";
import frWireDetail from "@/assets/products/fr-multistrand-wire-detail.jpg";
import greenWire from "@/assets/products/green-fr-lsh-wire.jpg";
import stabilizer from "@/assets/products/digital-voltage-stabilizer.jpg";
import floodLight from "@/assets/products/glanz-flood-light-50w.jpg";
import floodLightFront from "@/assets/products/glanz-flood-light-50w-front.jpg";
import floodLightSpecs from "@/assets/products/glanz-flood-light-50w-specs.jpg";
import downlightPack from "@/assets/products/ultra-slim-downlight-7w.jpg";
import downlightSpecs from "@/assets/products/ultra-slim-downlight-7w-specs.jpg";
import copperMacro from "@/assets/home/copper-macro.jpg";
import redWireStill from "@/assets/home/hero-red-wire.jpg";
import greenWireStill from "@/assets/home/hero-green-wire.jpg";
import stabilizerStill from "@/assets/home/hero-stabilizer.jpg";
import floodLightStill from "@/assets/home/hero-flood-light.jpg";
import downlightStill from "@/assets/home/slim-downlight.jpg";

/*
 * Central product catalogue. Every page, menu, filter and product detail reads from here.
 * Rule: publish only what is printed on the supplied packaging. Anything not yet confirmed
 * goes in `pendingVerification`, which is never rendered, until the business confirms it.
 */

export type CategoryId =
  | "fr-wires-cables"
  | "green-plus-fr-lsh"
  | "voltage-stabilizers"
  | "led-flood-lights"
  | "ultra-slim-downlights";

export type FeatureIcon =
  | "flame"
  | "layers"
  | "badge-check"
  | "leaf"
  | "home"
  | "shield"
  | "shield-alert"
  | "zap"
  | "cpu"
  | "gauge"
  | "droplets"
  | "sun"
  | "lightbulb"
  | "wind"
  | "cable"
  | "minimize";

/** "packaging" and "detail" are the original uploaded photos; "illustrative" is a representative visual. */
export type ImageKind = "packaging" | "detail" | "illustrative";

export interface ProductImage {
  src: string;
  alt: string;
  kind: ImageKind;
}

export interface Category {
  id: CategoryId;
  name: string;
  summary: string;
  description: string;
  /** Short facts shown in the category hero. Packaging-verified only. */
  points: string[];
  heroImage: string;
  heroAlt: string;
  flagship?: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFeature {
  icon: FeatureIcon;
  label: string;
}

export interface ProductVariant {
  label: string;
  note?: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface StoryChapter {
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface ProductStory {
  eyebrow: string;
  title: string;
  intro: string;
  chapters: StoryChapter[];
}

export interface Product {
  slug: string;
  /** Short name used in menus and on the homepage. */
  name: string;
  /** Full name used in the catalogue and on the product page. */
  title: string;
  series: string;
  category: CategoryId;
  tagline: string;
  description: string;
  /** Card image. */
  image: string;
  imageAlt: string;
  /** False when no packaging photo has been supplied and the image is a representative visual. */
  verifiedPackaging: boolean;
  gallery: ProductImage[];
  /** Short key features for cards. */
  highlights: string[];
  features: ProductFeature[];
  specs: ProductSpec[];
  applications: string[];
  variants: ProductVariant[];
  faqs: ProductFaq[];
  story?: ProductStory;
  featured?: boolean;
  /** Unpublished: awaiting confirmation from the business. Never rendered. */
  pendingVerification: ProductSpec[];
}

export const categories: Category[] = [
  {
    id: "fr-wires-cables",
    name: "FR Wires & Cables",
    summary: "Flame retardant multistrand copper wire, 1100 V PVC insulated.",
    description:
      "The core of the Stonegold range. FR multistrand wires pair a twisted copper conductor with flame retardant PVC insulation, ISI marked to IS 694.",
    points: ["Flame retardant", "1100 V PVC insulated", "ISI marked · IS 694", "Triple layer protection"],
    heroImage: redWireStill,
    heroAlt: "Coil of red FR wire with exposed copper strands",
    flagship: true,
  },
  {
    id: "green-plus-fr-lsh",
    name: "Green+ FR-LSH Series",
    summary: "Flame retardant, low smoke halogen wire rated 1100 V.",
    description:
      "The Green+ Series uses FR-LSH PVC insulation: flame retardant with low smoke halogen, for wiring where air quality during a fire matters.",
    points: ["Flame retardant", "Low smoke halogen", "1100 V PVC insulated"],
    heroImage: greenWireStill,
    heroAlt: "Coil of green FR-LSH wire with exposed copper strands",
    flagship: true,
  },
  {
    id: "voltage-stabilizers",
    name: "Digital Voltage Stabilizers",
    summary: "Microcontrolled stabilizers for inverter and regular AC.",
    description:
      "Digital voltage stabilizers designed for inverter and regular air conditioners, with high voltage, low voltage and overload protection.",
    points: ["High & low voltage protection", "Overload protection", "Digital in/out volt meter"],
    heroImage: stabilizerStill,
    heroAlt: "Digital voltage stabilizer with glowing voltage display",
  },
  {
    id: "led-flood-lights",
    name: "GLANZ LED Flood Lights",
    summary: "Super bright, IP66 proof die-cast aluminium flood lights.",
    description:
      "GLANZ flood lights combine a die-cast aluminium housing with IP66 protection and surge protection up to 6 kV.",
    points: ["IP66 proof", "Surge protection up to 6 kV", "Die-cast aluminium housing"],
    heroImage: floodLightStill,
    heroAlt: "LED flood light shining through rain at night",
  },
  {
    id: "ultra-slim-downlights",
    name: "Ultra Slim Downlights",
    summary: "Low-profile LED downlights for modern ceilings.",
    description: "Ultra slim LED concealed panel lights for modern interiors, with uniform lighting, low power consumption and long life.",
    points: ["Ultra slim", "Energy saving", "Flicker free"],
    heroImage: downlightStill,
    heroAlt: "Ultra slim round LED downlight",
  },
];

const quoteFaq: ProductFaq = {
  question: "How do I get pricing and availability?",
  answer: "Pricing depends on quantity and location. Use Request a Quote or the WhatsApp enquiry button and our team will respond with current pricing and availability.",
};

export const products: Product[] = [
  {
    slug: "fr-multistrand-wire",
    name: "FR Multistrand Wire",
    title: "FR Multistrand Wires & Cables",
    series: "FR Series",
    category: "fr-wires-cables",
    tagline: "Flame retardant, 1100V PVC insulated industrial cable.",
    description:
      "Stonegold FR multistrand wire is a single core, unsheathed cable with a twisted copper conductor and flame retardant PVC insulation, rated 1100 V and ISI marked to IS 694.",
    image: frWire,
    imageAlt: "Original Stonegold FR Multistrand wire packaging with a red wire coil",
    verifiedPackaging: true,
    gallery: [
      { src: frWire, alt: "Original Stonegold FR Multistrand wire packaging with a red wire coil", kind: "packaging" },
      { src: frWireDetail, alt: "Packaging detail showing FR flame retardant, ISI mark and triple layer protection", kind: "detail" },
      { src: redWireStill, alt: "Coil of red FR wire with exposed copper strands", kind: "illustrative" },
    ],
    highlights: ["Triple layer protection", "Flame retardant", "ISI marked (IS 694)", "Eco friendly"],
    features: [
      { icon: "layers", label: "Triple layer protection" },
      { icon: "flame", label: "Flame retardant" },
      { icon: "badge-check", label: "ISI marked · IS 694" },
      { icon: "leaf", label: "Eco friendly" },
      { icon: "home", label: "Protect your home" },
      { icon: "shield", label: "Quality & safety" },
    ],
    specs: [
      { label: "Type", value: "Unsheathed, single core" },
      { label: "Conductor", value: "Copper, twisted multistrand" },
      { label: "Insulation", value: "FR (flame retardant) PVC" },
      { label: "Voltage grade", value: "1100 V" },
      { label: "Size shown", value: "1.0 sq mm" },
      { label: "Coil length", value: "90 metres" },
      { label: "Standard", value: "IS 694" },
    ],
    applications: ["Household wiring", "Commercial wiring", "Industrial wiring"],
    variants: [{ label: "1.0 sq mm", note: "Size shown on the packaging. Ask us about other sizes." }],
    faqs: [
      { question: "What voltage is this wire rated for?", answer: "The packaging states 1100 volts, PVC insulated." },
      { question: "Is it ISI marked?", answer: "Yes. The packaging carries the ISI mark under IS 694." },
      { question: "Which sizes are available?", answer: "The pack shown is 1.0 sq mm in a 90 metre coil. Contact us for the full list of available sizes." },
      quoteFaq,
    ],
    story: {
      eyebrow: "Flagship · FR Series",
      title: "Copper at the core. Protection in every layer.",
      intro: "What sits behind the wall matters most. This is how the FR multistrand wire is put together.",
      chapters: [
        { title: "Twisted multistrand copper", text: "A copper conductor made of many twisted strands sits at the centre of every coil.", image: copperMacro, alt: "Macro view of twisted copper strands" },
        { title: "Flame retardant PVC insulation", text: "FR PVC insulation surrounds the conductor, rated for 1100 volts.", image: redWireStill, alt: "Red PVC insulated wire coil with exposed copper tips" },
        { title: "Triple layer protection, ISI marked", text: "Triple layer protection and the ISI mark under IS 694, as printed on every pack.", image: frWireDetail, alt: "Packaging detail with triple layer protection and ISI mark" },
      ],
    },
    featured: true,
    pendingVerification: [
      { label: "Conductor class", value: "To confirm from label" },
      { label: "Coil weight", value: "To confirm from label" },
      { label: "Other sizes", value: "To confirm" },
      { label: "Colours available", value: "To confirm" },
    ],
  },
  {
    slug: "green-fr-lsh-wire",
    name: "Green+ FR-LSH Wire",
    title: "Green+ FR-LSH Wires & Cables",
    series: "Green+ Series",
    category: "green-plus-fr-lsh",
    tagline: "Flame retardant, low smoke halogen cable for safer homes.",
    description:
      "The Green+ Series is Stonegold's FR-LSH wire: flame retardant, low smoke halogen PVC insulated industrial cable rated 1100 volts.",
    image: greenWire,
    imageAlt: "Original Stonegold Green+ Series FR-LSH wire packaging",
    verifiedPackaging: true,
    gallery: [
      { src: greenWire, alt: "Original Stonegold Green+ Series FR-LSH wire packaging", kind: "packaging" },
      { src: greenWireStill, alt: "Coil of green FR-LSH wire with exposed copper strands", kind: "illustrative" },
    ],
    highlights: ["Flame retardant", "Low smoke halogen", "1100 V PVC insulated"],
    features: [
      { icon: "flame", label: "Flame retardant" },
      { icon: "wind", label: "Low smoke halogen" },
      { icon: "zap", label: "1100 V rated" },
      { icon: "cable", label: "PVC insulated" },
    ],
    specs: [
      { label: "Insulation", value: "FR-LSH PVC" },
      { label: "Voltage grade", value: "1100 V" },
      { label: "Size shown", value: "1.0 sq mm" },
    ],
    applications: ["Household wiring", "Commercial wiring", "Industrial wiring"],
    variants: [{ label: "1.0 sq mm", note: "Size shown on the packaging. Ask us about other sizes." }],
    faqs: [
      { question: "What does FR-LSH mean?", answer: "Flame Retardant Low Smoke Halogen, as printed on the Green+ Series packaging." },
      { question: "What voltage is this wire rated for?", answer: "The packaging states 1100 volts, PVC insulated." },
      { question: "Which sizes are available?", answer: "The pack shown is 1.0 sq mm. Contact us for the full list of available sizes." },
      quoteFaq,
    ],
    story: {
      eyebrow: "Flagship · Green+ Series",
      title: "Flame retardant. Low smoke.",
      intro: "Green+ takes the Stonegold wire further with FR-LSH insulation.",
      chapters: [
        { title: "FR-LSH insulation", text: "Flame retardant, low smoke halogen PVC insulation wraps the conductor.", image: greenWireStill, alt: "Green PVC insulated wire coil with exposed copper tips" },
        { title: "Rated for 1100 volts", text: "PVC insulated industrial cable with an 1100 volt rating.", image: copperMacro, alt: "Macro view of copper strands" },
      ],
    },
    featured: true,
    pendingVerification: [
      { label: "Conductor", value: "To confirm from label" },
      { label: "Coil length", value: "To confirm from label" },
      { label: "Standard / ISI mark", value: "To confirm from label" },
      { label: "Other sizes", value: "To confirm" },
    ],
  },
  {
    slug: "digital-voltage-stabilizer",
    name: "Digital Voltage Stabilizer",
    title: "Digital AC Voltage Stabilizer",
    series: "Microcontrolled",
    category: "voltage-stabilizers",
    tagline: "Specially designed for inverter and regular AC.",
    description:
      "A microcontrolled digital voltage stabilizer specially designed for inverter and regular air conditioners, with a digital in/out volt meter and built-in protection.",
    image: stabilizer,
    imageAlt: "Original Stonegold Digital Voltage Stabilizer packaging and unit",
    verifiedPackaging: true,
    gallery: [
      { src: stabilizer, alt: "Original Stonegold Digital Voltage Stabilizer packaging and unit", kind: "packaging" },
      { src: stabilizerStill, alt: "Digital voltage stabilizer with glowing voltage display", kind: "illustrative" },
    ],
    highlights: ["High & low voltage protection", "Overload protection", "Digital processor inside", "Digital in/out volt meter"],
    features: [
      { icon: "shield-alert", label: "High voltage protection" },
      { icon: "shield", label: "Low voltage protection" },
      { icon: "zap", label: "Overload protection" },
      { icon: "cpu", label: "Digital processor inside" },
      { icon: "gauge", label: "Digital in/out volt meter" },
    ],
    specs: [
      { label: "Capacity", value: "12 A" },
      { label: "Output voltage", value: "200–250 V" },
      { label: "Application", value: "Up to 1.5 Ton AC" },
      { label: "Control", value: "Microcontrolled" },
    ],
    applications: ["Inverter and regular air conditioners", "Homes", "Offices", "Shops"],
    variants: [
      { label: "Model 130", note: "As listed on the packaging label." },
      { label: "Model 150", note: "As listed on the packaging label." },
    ],
    faqs: [
      { question: "Which air conditioners is it made for?", answer: "It is specially designed for inverter and regular AC, with the packaging listing an application of 1.5 Ton AC." },
      { question: "What protection does it include?", answer: "High voltage protection, low voltage protection and overload protection." },
      { question: "Does it show the voltage?", answer: "Yes. It has a digital in/out volt meter." },
      quoteFaq,
    ],
    pendingVerification: [
      { label: "ISO certification", value: "To confirm from label" },
      { label: "Input voltage range per model", value: "To confirm" },
      { label: "Warranty", value: "To confirm" },
    ],
  },
  {
    slug: "glanz-flood-light-50w",
    name: "Glanz Flood Light 50W",
    title: "GLANZ 50W LED Flood Light",
    series: "Glanz",
    category: "led-flood-lights",
    tagline: "Super bright, IP66 proof die-cast LED flood light.",
    description:
      "The GLANZ 50W flood light is a super bright, energy saving LED flood light in a die-cast aluminium housing, IP66 proof with surge protection up to 6 kV.",
    image: floodLightFront,
    imageAlt: "Original Stonegold GLANZ 50W flood light packaging front",
    verifiedPackaging: true,
    gallery: [
      { src: floodLightFront, alt: "Original Stonegold GLANZ 50W flood light packaging front", kind: "packaging" },
      { src: floodLightSpecs, alt: "GLANZ 50W flood light packaging panel with printed specifications", kind: "detail" },
      { src: floodLight, alt: "Full original GLANZ 50W flood light packaging artwork", kind: "packaging" },
      { src: floodLightStill, alt: "LED flood light shining through rain at night", kind: "illustrative" },
    ],
    highlights: ["IP66 proof", "Surge protection up to 6 kV", "110 lm/W efficacy", "Energy saving"],
    features: [
      { icon: "droplets", label: "IP66 proof" },
      { icon: "zap", label: "Surge protection up to 6 kV" },
      { icon: "sun", label: "Super bright" },
      { icon: "lightbulb", label: "Energy saving" },
    ],
    specs: [
      { label: "Power", value: "50 W" },
      { label: "Rated voltage", value: "240 V" },
      { label: "Rated frequency", value: "50/60 Hz" },
      { label: "Lumen efficacy", value: "110 lm/W" },
      { label: "Power factor", value: "≥ 0.95" },
      { label: "Beam angle", value: "120°" },
      { label: "CRI", value: "> 80" },
      { label: "Housing", value: "Die-cast aluminium" },
      { label: "Ingress protection", value: "IP66" },
    ],
    applications: ["Building exteriors", "Driveways and compounds", "Areas exposed to rain and dust"],
    variants: [{ label: "50 W" }],
    faqs: [
      { question: "Can it be used outdoors?", answer: "The packaging states IP66 proof." },
      { question: "What is the housing made of?", answer: "Die-cast aluminium." },
      { question: "Does it have surge protection?", answer: "Yes, surge protection up to 6 kV." },
      quoteFaq,
    ],
    pendingVerification: [
      { label: "Luminous flux", value: "To confirm (front panel shows 5500)" },
      { label: "Working temperature", value: "To confirm from label" },
      { label: "Compliance marks", value: "To confirm from label" },
      { label: "Other wattages", value: "To confirm" },
    ],
  },
  {
    slug: "ultra-slim-downlight-7w",
    name: "Ultra Slim Downlight 7W",
    title: "7W Ultra Slim Downlight",
    series: "Ultra Slim",
    category: "ultra-slim-downlights",
    tagline: "A 7 W concealed LED panel light for modern interiors.",
    description:
      "A high-quality LED concealed panel light designed for modern interiors. It provides uniform lighting with low power consumption and long life.",
    image: downlightPack,
    imageAlt: "Original Stonegold 7W Ultra Slim Down Light packaging",
    verifiedPackaging: true,
    gallery: [
      { src: downlightPack, alt: "Original Stonegold 7W Ultra Slim Down Light packaging, front panel", kind: "packaging" },
      { src: downlightSpecs, alt: "Specification panel printed on the 7W Ultra Slim Down Light packaging", kind: "detail" },
      { src: downlightStill, alt: "Illustrative image of an ultra slim round LED downlight", kind: "illustrative" },
    ],
    highlights: ["Ultra slim, energy saving", "1350 lm at 7 W", "Flicker free"],
    features: [
      { icon: "minimize", label: "Ultra slim" },
      { icon: "zap", label: "Energy saving" },
      { icon: "sun", label: "High brightness" },
      { icon: "home", label: "Easy installation" },
      { icon: "leaf", label: "Long life" },
      { icon: "lightbulb", label: "Flicker free" },
    ],
    specs: [
      { label: "Wattage", value: "7 W" },
      { label: "Input voltage", value: "220-240 V AC" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Power factor", value: ">0.9" },
      { label: "Lumen", value: "1350 lm" },
      { label: "CRI", value: "≥80" },
      { label: "Material", value: "Polycarbonate" },
      { label: "Cutout size", value: "120 mm" },
      { label: "Shape", value: "Round" },
      { label: "Life", value: ">30,000 hours" },
      { label: "Model No.", value: "40605" },
    ],
    applications: ["Concealed ceiling lighting for modern interiors"],
    variants: [
      { label: "7 W", note: "Model No. 40605" },
      { label: "Colour options", note: "CW, WW, NW, Red, Green, Blue, Pink and 3in1, as printed on the pack" },
    ],
    faqs: [
      { question: "What cutout size does it need?", answer: "The packaging lists a cutout size of 120 mm for the round 7 W downlight." },
      { question: "Which colours is it offered in?", answer: "The pack lists CW, WW, NW, Red, Green, Blue, Pink and 3in1. Ask us which are in stock when you request a quote." },
      quoteFaq,
    ],
    pendingVerification: [
      { label: "110 mm dimension on the pack diagram", value: "To confirm what it measures" },
      { label: "Colour abbreviations (CW, WW, NW)", value: "To confirm wording before spelling out" },
      { label: "Other wattages", value: "To confirm" },
    ],
  },
];

/** The first four products with real packaging photos, shown on the homepage. */
export const homeProducts = products.filter((p) => p.verifiedPackaging).slice(0, 4);

export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (id: string) => products.filter((p) => p.category === id);

/** Same-category products first, then flagship wires, never the product itself. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  const flagship = others.filter((p) => p.category !== product.category && getCategory(p.category)?.flagship);
  const rest = others.filter((p) => !same.includes(p) && !flagship.includes(p));
  return [...same, ...flagship, ...rest].slice(0, limit);
}
