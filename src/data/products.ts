import downlightStill from "@/assets/home/slim-downlight.jpg";
import floodLightStill from "@/assets/home/hero-flood-light.jpg";
import greenWireStill from "@/assets/home/hero-green-wire.jpg";
import redWireStill from "@/assets/home/hero-red-wire.jpg";
import stabilizerStill from "@/assets/home/hero-stabilizer.jpg";
import { productPosters, type PosterAsset } from "@/data/productPosters";

/*
 * Central product catalogue. Every page, menu, filter and product detail reads from here.
 * Rule: publish only verified product specifications. Anything unconfirmed goes in
 * `pendingVerification`, which is never rendered, until the business confirms it.
 */

export type CategoryId =
  | "fr-wires-cables"
  | "green-plus-fr-lsh"
  | "voltage-stabilizers"
  | "led-flood-lights"
  | "ultra-slim-downlights";

export type ProductAccent = "red" | "emerald" | "teal" | "amber" | "champagne";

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

export type ImageKind = "cover" | "construction" | "specifications";

export interface ProductImage {
  poster: PosterAsset;
  alt: string;
  kind: ImageKind;
}

export interface Category {
  id: CategoryId;
  name: string;
  summary: string;
  description: string;
  /** Short verified facts shown in the category hero. */
  points: string[];
  /** Landscape hero visual for widescreen backdrops. */
  heroImage: string;
  heroAlt: string;
  /** Portrait 4:5 cover poster representing the category. */
  coverPoster: PosterAsset;
  coverAlt: string;
  flagship?: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFeature {
  icon: FeatureIcon;
  label: string;
  description: string;
}

export interface ProductVariant {
  label: string;
  note?: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductStory {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: string[];
  poster: PosterAsset;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  /** Short name used in menus and on the homepage. */
  name: string;
  /** Full name used in the catalogue and on the product page. */
  title: string;
  headline: string;
  series: string;
  category: CategoryId;
  accent: ProductAccent;
  tagline: string;
  description: string;
  detailedDescription: string;
  /** Cover 4:5 poster. */
  cover: PosterAsset;
  imageAlt: string;
  /** Ordered 1 (cover), 3 (construction/features), 2 (specifications). */
  gallery: ProductImage[];
  /** Short key features for cards. */
  highlights: string[];
  features: ProductFeature[];
  specs: ProductSpec[];
  applications: string[];
  variants: ProductVariant[];
  faqs: ProductFaq[];
  story: ProductStory;
  featured: boolean;
  seo: { title: string; description: string };
  /** Unpublished: awaiting confirmation from the business. Never rendered. */
  pendingVerification: ProductSpec[];
}

export const categories: Category[] = [
  {
    id: "fr-wires-cables",
    name: "FR Wires & Cables",
    summary: "Flame retardant multistrand copper wire, 1100 V PVC insulated.",
    description:
      "The core of the Stonegold range. FR multistrand wires pair a twisted copper conductor with flame retardant PVC insulation, rated 1100 V and ISI marked to IS 694.",
    points: ["Flame retardant", "1100 V PVC insulated", "ISI marked · IS 694", "Triple layer protection"],
    heroImage: redWireStill,
    heroAlt: "Coil of red FR wire with exposed copper strands",
    coverPoster: productPosters.redwire1,
    coverAlt: "Stonegold FR Multistrand Wire poster — Flame retardant 1100 V",
    flagship: true,
  },
  {
    id: "green-plus-fr-lsh",
    name: "Green+ FR-LSH Series",
    summary: "Flame retardant, low smoke, reduced halogen wire rated 1100 V.",
    description:
      "The Green+ Series uses FR-LSH PVC insulation: flame retardant with low smoke and reduced halogen emission, for wiring where indoor air clarity during fire conditions matters.",
    points: ["Flame retardant", "Low smoke", "Reduced halogen", "1100 V PVC insulated"],
    heroImage: greenWireStill,
    heroAlt: "Coil of green FR-LSH wire with exposed copper strands",
    coverPoster: productPosters.greenwire1,
    coverAlt: "Stonegold Green+ FR-LSH Wire poster — Low smoke 1100 V",
    flagship: true,
  },
  {
    id: "voltage-stabilizers",
    name: "Digital Voltage Stabilizers",
    summary: "Microcontrolled stabilizers for inverter and regular AC.",
    description:
      "Digital voltage stabilizers designed for inverter and regular air conditioners up to 1.5 Ton, with high voltage, low voltage and overload protection.",
    points: ["12 A capacity", "200–250 V output", "High & low voltage protection", "Overload protection"],
    heroImage: stabilizerStill,
    heroAlt: "Digital voltage stabilizer with glowing voltage display",
    coverPoster: productPosters.stabilizer1,
    coverAlt: "Stonegold Digital Voltage Stabilizer poster for inverter and regular ACs",
  },
  {
    id: "led-flood-lights",
    name: "GLANZ LED Flood Lights",
    summary: "50 W, IP66 weatherproof die-cast LED flood light.",
    description:
      "GLANZ 50W LED flood lights pair a ribbed die-cast housing and multi-lens LED array with IP66 dust and water protection for outdoor illumination.",
    points: ["50 W power", "240 V rated", "IP66 proof", "Die-cast housing"],
    heroImage: floodLightStill,
    heroAlt: "GLANZ 50W Stonegold IP66 LED flood light",
    coverPoster: productPosters.floodlight1,
    coverAlt: "Stonegold GLANZ LED Flood Light 50 W IP66 poster",
  },
  {
    id: "ultra-slim-downlights",
    name: "Ultra Slim Downlights",
    summary: "7 W round concealed LED panel light for modern ceilings.",
    description:
      "Ultra slim concealed LED panel light (Model 40605) for modern interiors, combining a frosted diffuser and spring mounting clips in a compact polycarbonate body.",
    points: ["7 W power", "220–240 V AC · 50 Hz", "CRI ≥ 80", "Concealed installation"],
    heroImage: downlightStill,
    heroAlt: "Ultra slim round LED downlight",
    coverPoster: productPosters.downlight1,
    coverAlt: "Stonegold Ultra Slim LED Downlight 7 W Model 40605 poster",
  },
];

export const products: Product[] = [
  {
    id: "fr-multistrand-wire",
    slug: "fr-multistrand-wire",
    name: "FR Multistrand Wire",
    title: "FR Multistrand Wire",
    headline: "Copper at the core. Protection in every layer.",
    series: "FR Series",
    category: "fr-wires-cables",
    accent: "red",
    tagline: "Flame retardant 1100 V PVC insulated multistrand copper wire.",
    description:
      "Stonegold FR Multistrand Wire combines a multistrand copper conductor with flame-retardant PVC insulation for residential, commercial, and industrial wiring.",
    detailedDescription:
      "Built as a single-core, unsheathed cable rated to 1100 V, Stonegold FR Multistrand Wire pairs flexible twisted copper strands with flame-retardant PVC insulation and triple-layer protection, carrying the ISI mark under IS 694.",
    cover: productPosters.redwire1,
    imageAlt: "SG Stonegold FR multistrand copper wire with red PVC insulation",
    gallery: [
      {
        poster: productPosters.redwire1,
        alt: "Stonegold FR Multistrand Wire cover poster",
        kind: "cover",
      },
      {
        poster: productPosters.redwire3,
        alt: "Inside the wire — Flame-retardant PVC insulation and twisted copper strands",
        kind: "construction",
      },
      {
        poster: productPosters.redwire2,
        alt: "FR Multistrand Wire technical specifications — 1100 V, single core, multistrand copper, flame-retardant PVC",
        kind: "specifications",
      },
    ],
    highlights: ["1100 V voltage grade", "Multistrand copper", "Flame-retardant PVC", "ISI marked · IS 694"],
    features: [
      { icon: "cable", label: "Twisted multistrand copper", description: "Flexible bundled copper strands ease pulling through conduit bends and switchboard terminations." },
      { icon: "flame", label: "Flame-retardant PVC", description: "Insulation engineered to resist flame spread along concealed wiring runs." },
      { icon: "layers", label: "Triple layer protection", description: "Layered insulation structure marked on the FR Series packaging." },
      { icon: "badge-check", label: "ISI marked · IS 694", description: "Marked to IS 694 on the 1.0 sq mm, 90 m FR Series packaging." },
      { icon: "zap", label: "1100 V rated", description: "Voltage grade rated for single-phase and three-phase building distribution." },
      { icon: "shield", label: "Single-core unsheathed", description: "Consistent single-core geometry designed for concealed conduit routing." },
    ],
    specs: [
      { label: "Product series", value: "FR Series" },
      { label: "Conductor", value: "Multistrand twisted copper" },
      { label: "Construction", value: "Single core, unsheathed" },
      { label: "Insulation", value: "Flame-retardant (FR) PVC" },
      { label: "Voltage grade", value: "1100 V" },
      { label: "Size shown", value: "1.0 sq mm" },
      { label: "Coil length", value: "90 metres" },
      { label: "Standard", value: "IS 694 (ISI marked)" },
    ],
    applications: [
      "Household concealed conduit wiring",
      "Commercial office & retail circuits",
      "Industrial distribution & panel wiring",
    ],
    variants: [{ label: "1.0 sq mm", note: "Size shown on packaging. Contact us for available sizes and colours." }],
    faqs: [
      {
        question: "What is the voltage grade of Stonegold FR Multistrand Wire?",
        answer: "It is rated at 1100 V with flame-retardant PVC insulation.",
      },
      {
        question: "What conductor construction does this wire use?",
        answer: "It uses a single-core, unsheathed twisted multistrand copper conductor.",
      },
      {
        question: "Is Stonegold FR Multistrand Wire ISI marked?",
        answer: "Yes. The FR Series packaging carries the ISI mark under IS 694.",
      },
      {
        question: "What coil length and size are documented on the pack?",
        answer: "The verified pack shows 1.0 sq mm in a 90 metre coil. Enquire with our team for additional sizes.",
      },
      {
        question: "How do I request project pricing or bulk availability?",
        answer: "Use Enquire About This Product or Call +91 72720 89000 for current trade pricing and stock availability.",
      },
    ],
    story: {
      eyebrow: "Inside the wire · FR Series",
      title: "Copper at the core. Protection in every layer.",
      intro: "A single-core cable performs only as well as its conductor and insulation jacket. Every layer of the FR Series is built for clean routing and steady service.",
      highlights: [
        "Twisted multistrand copper core bends smoothly through concealed bends",
        "Flame-retardant PVC compound wraps the conductor in a 1100 V jacket",
        "Triple-layer protection and IS 694 marking on verified coils",
      ],
      poster: productPosters.redwire3,
      alt: "Inside the wire diagram showing flame-retardant PVC and twisted copper strands",
    },
    featured: true,
    seo: {
      title: "FR Multistrand Copper Wire 1100V | SG Stonegold",
      description:
        "SG Stonegold FR Multistrand Wire: single-core 1100 V flame-retardant PVC insulated twisted copper cable, ISI marked to IS 694.",
    },
    pendingVerification: [
      { label: "Conductor class", value: "To confirm from label" },
      { label: "Coil weight", value: "To confirm from label" },
      { label: "Other sizes & colours", value: "To confirm" },
    ],
  },
  {
    id: "green-fr-lsh-wire",
    slug: "green-fr-lsh-wire",
    name: "Green+ FR-LSH Wire",
    title: "Green+ FR-LSH Wire",
    headline: "The same copper. Lower smoke.",
    series: "Green+ Series",
    category: "green-plus-fr-lsh",
    accent: "emerald",
    tagline: "Flame retardant, low smoke, reduced halogen 1100 V copper wire.",
    description:
      "Stonegold Green+ FR-LSH Wire combines multistrand copper conductors with flame-retardant, low-smoke and reduced-halogen PVC insulation.",
    detailedDescription:
      "Rated at 1100 V, the Green+ Series builds on our multistrand copper construction with FR-LSH PVC insulation designed to limit smoke density and reduce halogen emission during fire conditions compared with standard FR PVC.",
    cover: productPosters.greenwire1,
    imageAlt: "SG Stonegold Green+ FR-LSH 1100V copper wire",
    gallery: [
      {
        poster: productPosters.greenwire1,
        alt: "Stonegold Green+ FR-LSH Wire cover poster",
        kind: "cover",
      },
      {
        poster: productPosters.greenwire3,
        alt: "Inside the wire — FR-LSH PVC insulation and multistrand copper conductor",
        kind: "construction",
      },
      {
        poster: productPosters.greenwire2,
        alt: "Green+ FR-LSH Wire technical specifications — 1100 V, flame retardant, low smoke, reduced halogen",
        kind: "specifications",
      },
    ],
    highlights: ["1100 V voltage grade", "Flame retardant", "Low smoke", "Reduced halogen"],
    features: [
      { icon: "wind", label: "Low smoke emission", description: "FR-LSH PVC formulation reduces dense smoke output in enclosed spaces during heat exposure." },
      { icon: "leaf", label: "Reduced halogen", description: "Lowers corrosive halogen gas release compared to standard FR PVC insulation." },
      { icon: "flame", label: "Flame retardant", description: "Engineered to resist flame propagation along wiring runs." },
      { icon: "cable", label: "Multistrand copper", description: "Twisted copper strands deliver smooth pulling and dependable electrical continuity." },
      { icon: "zap", label: "1100 V rated", description: "Suitable for residential, commercial, and industrial building circuits." },
    ],
    specs: [
      { label: "Product series", value: "Green+ Series" },
      { label: "Conductor", value: "Multistrand copper" },
      { label: "Insulation", value: "FR-LSH PVC" },
      { label: "Voltage grade", value: "1100 V" },
      { label: "Fire behaviour", value: "Flame retardant, low smoke, reduced halogen" },
      { label: "Size shown", value: "1.0 sq mm" },
    ],
    applications: [
      "Apartments & enclosed residential interiors",
      "Offices, clinics & commercial buildings",
      "High-occupancy spaces prioritizing lower smoke",
    ],
    variants: [{ label: "1.0 sq mm", note: "Size shown on packaging. Enquire for available sizes." }],
    faqs: [
      {
        question: "What is the difference between FR and Green+ FR-LSH wire?",
        answer: "Standard FR wire focuses on flame retardancy, while Green+ FR-LSH adds low-smoke and reduced-halogen characteristics to help maintain clearer air and lower corrosive fumes under fire conditions.",
      },
      {
        question: "Is Green+ FR-LSH wire completely halogen-free or smoke-free?",
        answer: "No. FR-LSH PVC is flame-retardant with low smoke and reduced halogen emission—not completely halogen-free or smoke-free.",
      },
      {
        question: "What voltage rating is Green+ FR-LSH Wire rated for?",
        answer: "It carries an 1100 V grade rating across household, commercial, and industrial wiring.",
      },
      {
        question: "Does Green+ use the same copper conductor construction?",
        answer: "Yes, it uses a twisted multistrand copper conductor paired with FR-LSH PVC insulation.",
      },
    ],
    story: {
      eyebrow: "Inside the wire · Green+ Series",
      title: "The same copper. Lower smoke.",
      intro: "Green+ retains Stonegold's multistrand copper core while upgrading the outer jacket to FR-LSH PVC for lower smoke and reduced halogen release.",
      highlights: [
        "FR-LSH PVC jacket designed for enclosed residential and commercial spaces",
        "Twisted multistrand copper core rated for 1100 V installations",
        "Practical upgrade where visibility and air quality during faults matter",
      ],
      poster: productPosters.greenwire3,
      alt: "Inside the wire diagram showing FR-LSH PVC insulation and multistrand copper",
    },
    featured: true,
    seo: {
      title: "Green+ FR-LSH Copper Wire 1100V | SG Stonegold",
      description:
        "SG Stonegold Green+ FR-LSH Wire: 1100 V multistrand copper wire with flame-retardant, low-smoke and reduced-halogen PVC insulation.",
    },
    pendingVerification: [
      { label: "Coil length", value: "To confirm from label" },
      { label: "Standard / ISI mark", value: "To confirm from label" },
      { label: "Other sizes", value: "To confirm" },
    ],
  },
  {
    id: "digital-voltage-stabilizer",
    slug: "digital-voltage-stabilizer",
    name: "Digital Voltage Stabilizer",
    title: "Digital Voltage Stabilizer",
    headline: "Power. Protected.",
    series: "Microcontrolled",
    category: "voltage-stabilizers",
    accent: "teal",
    tagline: "Microcontrolled 12 A voltage protection for inverter and regular ACs.",
    description:
      "Stonegold Digital Voltage Stabilizer is designed for inverter and regular air conditioners, with microcontrolled voltage regulation and integrated protection features.",
    detailedDescription:
      "Engineered for up to 1.5-ton inverter and regular air conditioners, this 12 A unit regulates output to 200–250 V inside a ventilated white enclosure featuring a teal-blue SG Stonegold front panel, digital in/out voltage display, and 3-pin power socket.",
    cover: productPosters.stabilizer1,
    imageAlt: "SG Stonegold digital voltage stabilizer for air conditioners",
    gallery: [
      {
        poster: productPosters.stabilizer1,
        alt: "Stonegold Digital Voltage Stabilizer cover poster",
        kind: "cover",
      },
      {
        poster: productPosters.stabilizer3,
        alt: "A closer look — Digital voltage display and power socket callouts",
        kind: "construction",
      },
      {
        poster: productPosters.stabilizer2,
        alt: "Digital Voltage Stabilizer specifications — 12 A capacity, 200–250 V output, 1.5 ton AC application",
        kind: "specifications",
      },
    ],
    highlights: ["12 A capacity", "200–250 V output", "Up to 1.5-ton AC", "High/low & overload protection"],
    features: [
      { icon: "cpu", label: "Digital processor", description: "Microcontrolled sensing monitors incoming fluctuations continuously." },
      { icon: "gauge", label: "Digital in/out voltmeter", description: "Front-panel digital voltage display lets you verify supply and output voltage clearly." },
      { icon: "shield-alert", label: "High-voltage protection", description: "Protects AC electronics and compressors from damaging over-voltage spikes." },
      { icon: "shield", label: "Low-voltage protection", description: "Cuts off unsafe under-voltage supply during brownouts." },
      { icon: "zap", label: "Overload protection", description: "Guards against excessive current draw on 12 A circuits." },
    ],
    specs: [
      { label: "Models", value: "130 and 150" },
      { label: "Capacity", value: "12 A" },
      { label: "Output voltage", value: "200–250 V" },
      { label: "Application", value: "1.5-ton AC (inverter and regular)" },
      { label: "Control", value: "Microcontrolled digital processor" },
      { label: "Display", value: "Digital input/output voltmeter" },
      { label: "Protections", value: "High-voltage, low-voltage, overload" },
    ],
    applications: [
      "Inverter and regular split ACs up to 1.5 ton",
      "Residential bedrooms & living spaces",
      "Offices, clinics & retail shops",
    ],
    variants: [
      { label: "Model 130", note: "Listed on packaging label." },
      { label: "Model 150", note: "Listed on packaging label." },
    ],
    faqs: [
      {
        question: "Does it support both inverter and regular air conditioners?",
        answer: "Yes. It is specifically designed for both inverter and regular ACs up to 1.5 ton.",
      },
      {
        question: "What capacity and output voltage does it provide?",
        answer: "It is rated at 12 A capacity with a regulated output voltage range of 200–250 V.",
      },
      {
        question: "What electrical protections are integrated?",
        answer: "It includes high-voltage protection, low-voltage protection, and overload protection controlled by a digital processor.",
      },
      {
        question: "What does the front digital screen display?",
        answer: "The digital input/output voltmeter displays live incoming and output voltage values.",
      },
      {
        question: "What is the difference between Model 130 and Model 150?",
        answer: "Input voltage window specifications per model are pending confirmation. Contact +91 72720 89000 to match the right model to your local supply.",
      },
    ],
    story: {
      eyebrow: "A closer look · Power Protection",
      title: "Power. Protected.",
      intro: "A clean white rectangular enclosure with side ventilation slots houses microcontrolled voltage regulation behind a teal-blue SG front panel.",
      highlights: [
        "Recessed digital voltage display for instant input/output checks",
        "Front-facing 3-pin black power socket and integrated power cord",
        "Side ventilation louvers to assist thermal airflow during AC runs",
      ],
      poster: productPosters.stabilizer3,
      alt: "A closer look at the Digital Voltage Stabilizer display and power socket",
    },
    featured: true,
    seo: {
      title: "Digital Voltage Stabilizer for AC | SG Stonegold",
      description:
        "SG Stonegold Digital Voltage Stabilizer (Models 130 & 150): 12 A microcontrolled protection with 200–250 V output and digital voltmeter for 1.5-ton ACs.",
    },
    pendingVerification: [
      { label: "Input voltage range per model", value: "To confirm" },
      { label: "Warranty", value: "To confirm" },
    ],
  },
  {
    id: "glanz-flood-light-50w",
    slug: "glanz-flood-light-50w",
    name: "GLANZ LED Flood Light",
    title: "GLANZ LED Flood Light",
    headline: "Brilliance Beyond Boundaries.",
    series: "GLANZ",
    category: "led-flood-lights",
    accent: "amber",
    tagline: "50 W, IP66 weatherproof die-cast LED flood light.",
    description:
      "Stonegold GLANZ 50 W LED Flood Light pairs an individual-lens LED array with a ribbed die-cast housing and IP66 ingress protection for demanding outdoor spaces.",
    detailedDescription:
      "Built for exterior walls, gates, driveways, and commercial perimeters, the GLANZ 50 W luminaire features a sealed glass front secured by metallic perimeter screws, individual optical lenses over its LED chip matrix, and printed 50W Stonegold IP66 markings.",
    cover: productPosters.floodlight1,
    imageAlt: "SG Stonegold GLANZ 50W IP66 LED flood light",
    gallery: [
      {
        poster: productPosters.floodlight1,
        alt: "Stonegold GLANZ 50 W LED Flood Light cover poster",
        kind: "cover",
      },
      {
        poster: productPosters.floodlight3,
        alt: "A closer look — LED lens array and ribbed die-cast housing",
        kind: "construction",
      },
      {
        poster: productPosters.floodlight2,
        alt: "GLANZ LED Flood Light specifications — 50 W power, 240 V rated voltage, IP66 ingress protection, die-cast housing",
        kind: "specifications",
      },
    ],
    highlights: ["50 W power", "240 V rated voltage", "IP66 ingress protection", "Die-cast ribbed housing"],
    features: [
      { icon: "droplets", label: "IP66 weatherproof sealing", description: "Dust-tight and protected against heavy rain and outdoor water jets." },
      { icon: "shield", label: "Ribbed die-cast housing", description: "Fin-ribbed die-cast body helps dissipate heat while resisting outdoor impact." },
      { icon: "sun", label: "Individual LED lens array", description: "Dedicated optical lenses sit over each LED chip behind a screw-secured front frame." },
      { icon: "zap", label: "240 V AC operation", description: "Designed for standard 240 V mains outdoor lighting circuits." },
    ],
    specs: [
      { label: "Product series", value: "GLANZ" },
      { label: "Power", value: "50 W" },
      { label: "Rated voltage", value: "240 V" },
      { label: "Ingress protection", value: "IP66" },
      { label: "Housing", value: "Die-cast ribbed housing" },
      { label: "Optics", value: "Individual LED lens array" },
    ],
    applications: [
      "Building exteriors and architectural facades",
      "Driveways, gates, and residential compounds",
      "Commercial yards exposed to dust and rain",
    ],
    variants: [{ label: "50 W", note: "Standard 50 W GLANZ configuration." }],
    faqs: [
      {
        question: "What does the IP66 rating on the GLANZ 50 W Flood Light indicate?",
        answer: "IP66 confirms dust-tight sealing and resistance to strong water jets, making the fixture suitable for exposed outdoor installations.",
      },
      {
        question: "How is the housing constructed?",
        answer: "It uses a ribbed die-cast housing with perimeter metallic screws securing the protective front glass over the LED lens array.",
      },
      {
        question: "What voltage is the GLANZ 50 W Flood Light rated for?",
        answer: "It is rated for 240 V operation.",
      },
      {
        question: "Are additional optical figures or wattage variants available?",
        answer: "Only the 50 W configuration with verified 240 V and IP66 ratings is currently published. Contact our team for project guidance.",
      },
    ],
    story: {
      eyebrow: "A closer look · GLANZ 50W",
      title: "Brilliance Beyond Boundaries.",
      intro: "Every external detail of the GLANZ floodlight—from its ribbed die-cast body to the screw-locked front bezel—is engineered for outdoor reliability.",
      highlights: [
        "Individual optical lenses focus output across the LED matrix",
        "Ribbed die-cast housing with adjustable mounting bracket",
        "IP66 sealed front bezel with 50W Stonegold IP66 marking",
      ],
      poster: productPosters.floodlight3,
      alt: "A closer look at the GLANZ LED Flood Light lens array and ribbed housing",
    },
    featured: true,
    seo: {
      title: "GLANZ 50W IP66 LED Flood Light | SG Stonegold",
      description:
        "SG Stonegold GLANZ 50 W LED Flood Light: 240 V outdoor luminaire with IP66 ingress protection, ribbed die-cast housing, and LED lens array.",
    },
    pendingVerification: [
      { label: "Lumen efficacy / output", value: "To confirm" },
      { label: "Beam angle & CRI", value: "To confirm" },
      { label: "Surge rating & warranty", value: "To confirm" },
    ],
  },
  {
    id: "ultra-slim-downlight-7w",
    slug: "ultra-slim-downlight-7w",
    name: "Ultra Slim LED Downlight",
    title: "Ultra Slim LED Downlight",
    headline: "Slim Design. Seamless Lighting.",
    series: "Ultra Slim",
    category: "ultra-slim-downlights",
    accent: "champagne",
    tagline: "7 W round concealed LED panel light for modern interiors.",
    description:
      "Stonegold Ultra Slim LED Downlight is a round concealed LED panel light designed for modern interiors, combining a slim profile with uniform illumination.",
    detailedDescription:
      "Model 40605 pairs a frosted polycarbonate diffuser with dual spring mounting clips in a low-profile round housing, operating on 220–240 V AC at 50 Hz with > 0.9 power factor and CRI ≥ 80.",
    cover: productPosters.downlight1,
    imageAlt: "SG Stonegold 7W ultra slim LED downlight",
    gallery: [
      {
        poster: productPosters.downlight1,
        alt: "Stonegold Ultra Slim LED Downlight cover poster",
        kind: "cover",
      },
      {
        poster: productPosters.downlight3,
        alt: "A closer look — Frosted diffuser and spring mounting clips",
        kind: "construction",
      },
      {
        poster: productPosters.downlight2,
        alt: "Ultra Slim LED Downlight specifications — 7 W, 220–240 V AC, 50 Hz, Model 40605",
        kind: "specifications",
      },
    ],
    highlights: ["7 W · Model 40605", "220–240 V AC · 50 Hz", "Power factor > 0.9 · CRI ≥ 80", "Concealed spring clips"],
    features: [
      { icon: "minimize", label: "Ultra slim round profile", description: "Low-profile concealed polycarbonate body fits neatly into modern false ceilings." },
      { icon: "sun", label: "Frosted diffuser", description: "Distributes light evenly across interiors while softening harsh glare." },
      { icon: "home", label: "Spring mounting clips", description: "Integrated dual metal spring clips lock securely into ceiling openings." },
      { icon: "zap", label: "Power factor > 0.9", description: "Operates on 220–240 V AC, 50 Hz at 7 W rated input." },
      { icon: "lightbulb", label: "CRI ≥ 80", description: "Natural colour rendering for living rooms, offices, and retail interiors." },
    ],
    specs: [
      { label: "Model", value: "40605" },
      { label: "Power", value: "7 W" },
      { label: "Input voltage", value: "220–240 V AC" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Power factor", value: "> 0.9" },
      { label: "CRI", value: "≥ 80" },
      { label: "Material", value: "Polycarbonate" },
      { label: "Shape", value: "Round" },
      { label: "Installation", value: "Concealed (spring mounting clips)" },
      { label: "Diffuser", value: "Frosted diffuser" },
    ],
    applications: [
      "Concealed residential ceiling lighting",
      "Offices, corridors & reception spaces",
      "Modern retail & commercial interiors",
    ],
    variants: [{ label: "7 W · Model 40605", note: "Confirm available colour options with our team." }],
    faqs: [
      {
        question: "What is the model number and power rating of this downlight?",
        answer: "Model 40605 is rated at 7 W on a 220–240 V AC, 50 Hz input supply.",
      },
      {
        question: "How is the Ultra Slim LED Downlight mounted?",
        answer: "It is designed for concealed ceiling installation using integrated dual spring mounting clips.",
      },
      {
        question: "What material and diffuser does it use?",
        answer: "It features a round polycarbonate housing with a frosted diffuser for uniform light distribution.",
      },
      {
        question: "How do I confirm exact ceiling cutout dimensions and colour temperatures?",
        answer: "Please confirm exact cutout tolerances and colour options (CW/WW/NW) with our team on +91 72720 89000 before cutting ceiling openings.",
      },
    ],
    story: {
      eyebrow: "A closer look · Ultra Slim 7W",
      title: "Slim Design. Seamless Lighting.",
      intro: "Designed to sit flush with the ceiling plane while delivering even, diffused illumination.",
      highlights: [
        "Frosted diffuser softens brightness across a clean round aperture",
        "Spring mounting clips hold the slim polycarbonate body firmly in place",
        "Rated 7 W, 220–240 V AC, 50 Hz with power factor > 0.9 and CRI ≥ 80",
      ],
      poster: productPosters.downlight3,
      alt: "A closer look at the Ultra Slim LED Downlight frosted diffuser and spring clips",
    },
    featured: true,
    seo: {
      title: "7W Ultra Slim LED Downlight | SG Stonegold",
      description:
        "SG Stonegold 7 W Ultra Slim LED Downlight (Model 40605): 220–240 V AC, 50 Hz, CRI ≥ 80 round concealed polycarbonate panel light.",
    },
    pendingVerification: [
      { label: "Lumen output (1350 lm on sheet)", value: "Flagged for confirmation before publishing" },
      { label: "Rated life (>30,000 hours on sheet)", value: "Flagged for confirmation before publishing" },
      { label: "Cutout & outer dimension (120 mm vs 110 mm on sheet)", value: "Flagged for confirmation before publishing" },
      { label: "Colour options", value: "To confirm" },
    ],
  },
];

export const homeProducts = products;

export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (id: string) => products.filter((p) => p.category === id);

/** Same-category products first, then flagship wires, never the product itself. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  const flagship = others.filter(
    (p) => p.category !== product.category && getCategory(p.category)?.flagship,
  );
  const rest = others.filter((p) => !same.includes(p) && !flagship.includes(p));
  return [...same, ...flagship, ...rest].slice(0, limit);
}
