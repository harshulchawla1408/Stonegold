import copperMacro from "@/assets/home/copper-macro.jpg";
import floodLightHero from "@/assets/home/hero-flood-light.jpg";
import greenWireHero from "@/assets/home/hero-green-wire.jpg";
import redWireHero from "@/assets/home/hero-red-wire.jpg";
import stabilizerHero from "@/assets/home/hero-stabilizer.jpg";
import type { CategoryId } from "@/data/products";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  categoryLabel: string;
  publishedAt: string;
  publishedLabel: string;
  readTime: string;
  image: string;
  imageAlt: string;
  relatedProductSlug: string;
  relatedProductName: string;
  relatedCategoryId: CategoryId;
  sections: ArticleSection[];
  safetyNote: string;
}

export const articles: Article[] = [
  {
    slug: "understanding-fr-and-fr-lsh-electrical-wires",
    title: "Understanding FR and FR-LSH Electrical Wires",
    summary:
      "How Flame Retardant (FR) and Flame Retardant Low Smoke Halogen (FR-LSH) PVC insulation differ, and where each is commonly specified.",
    categoryLabel: "Wiring Safety",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "4 min read",
    image: redWireHero,
    imageAlt: "Red FR multistrand copper wire coil",
    relatedProductSlug: "fr-multistrand-wire",
    relatedProductName: "FR Multistrand Wires & Cables",
    relatedCategoryId: "fr-wires-cables",
    sections: [
      {
        heading: "What FR (Flame Retardant) Insulation Does",
        paragraphs: [
          "FR stands for Flame Retardant PVC insulation. In building wiring, insulation is formulated so that if an electrical fault or external heat source ignites the outer jacket, the material resists rapid flame propagation along the cable run.",
          "Stonegold FR Multistrand Wire pairs a twisted copper conductor with 1100 V flame retardant PVC insulation and triple-layer protection, carrying the ISI mark under IS 694 as printed on the packaging.",
        ],
      },
      {
        heading: "What Green+ FR-LSH Adds",
        paragraphs: [
          "FR-LSH stands for Flame Retardant, Low Smoke Halogen. In addition to resisting flame spread, FR-LSH PVC compounds are engineered to produce lower smoke density and reduced halogen acid gas emission compared to standard FR PVC when exposed to high heat.",
          "Reduced smoke matters in enclosed residential corridors, commercial offices, and multi-storey buildings where visibility during evacuation is critical.",
        ],
      },
      {
        heading: "Choosing Between FR and FR-LSH",
        paragraphs: [
          "Both Stonegold FR and Green+ FR-LSH wires are rated for 1100 V and suited to household, commercial, and industrial wiring. Standard FR serves everyday concealed circuits reliably, while Green+ FR-LSH is preferred where low-smoke characteristics are prioritized.",
        ],
      },
    ],
    safetyNote:
      "Electrical circuit design, conductor sizing, and concealed conduit installation should always be carried out by a qualified, licensed electrician in accordance with applicable local electrical codes.",
  },
  {
    slug: "how-to-choose-electrical-wires-for-different-applications",
    title: "How to Choose Electrical Wires for Different Applications",
    summary:
      "Key checks electricians and homeowners review before selecting wiring for lighting, power sockets, and heavy appliances.",
    categoryLabel: "Selection Guide",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "4 min read",
    image: greenWireHero,
    imageAlt: "Green FR-LSH wire coil with exposed copper strands",
    relatedProductSlug: "green-fr-lsh-wire",
    relatedProductName: "Green+ FR-LSH Wires & Cables",
    relatedCategoryId: "green-plus-fr-lsh",
    sections: [
      {
        heading: "Start With Voltage Rating and Insulation Type",
        paragraphs: [
          "Residential and commercial single-phase or three-phase building circuits typically specify 1100 V grade PVC insulated cables. Checking the voltage grade and insulation type (FR vs FR-LSH) directly on the coil box confirms suitability before installation.",
        ],
      },
      {
        heading: "Verify Conductor Construction and Size",
        paragraphs: [
          "Conductor cross-sectional area (such as 1.0 sq mm shown on Stonegold's starter pack) determines safe current-carrying capacity. Lighting circuits, general sockets, and high-load appliances such as air conditioners each require appropriate sizing calculated by a licensed electrician.",
        ],
      },
      {
        heading: "Inspect Packaging Markings",
        paragraphs: [
          "Always verify printed details on the box: voltage rating (1100 V), conductor type (twisted multistrand copper), coil length (such as 90 m), and applicable standard markings such as IS 694 on the Stonegold FR Series.",
        ],
      },
    ],
    safetyNote:
      "Do not attempt live-circuit wiring or load estimation without a licensed electrician. Incorrect wire gauge selection can lead to overheating.",
  },
  {
    slug: "understanding-digital-voltage-stabilizers",
    title: "Understanding Digital Voltage Stabilizers for Air Conditioners",
    summary:
      "Why microcontrolled voltage stabilizers protect inverter and regular ACs, and what the ratings on the box mean.",
    categoryLabel: "Power Protection",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "4 min read",
    image: stabilizerHero,
    imageAlt: "Digital voltage stabilizer showing live voltage display",
    relatedProductSlug: "digital-voltage-stabilizer",
    relatedProductName: "Digital AC Voltage Stabilizer",
    relatedCategoryId: "voltage-stabilizers",
    sections: [
      {
        heading: "Why Air Conditioners Need Voltage Protection",
        paragraphs: [
          "Both inverter and regular air conditioners contain sensitive compressors and electronic control boards that can suffer stress or damage during sudden voltage spikes or prolonged under-voltage brownouts.",
        ],
      },
      {
        heading: "Microcontrolled Processing & Output Regulation",
        paragraphs: [
          "The Stonegold Digital Voltage Stabilizer (Models 130 and 150) uses an internal digital processor to monitor incoming supply and maintain a regulated 200–250 V output band at a 12 A capacity, designed for AC units up to 1.5 Ton.",
        ],
      },
      {
        heading: "Reading the Digital In/Out Volt Meter",
        paragraphs: [
          "A front-panel digital meter displays input and output voltage levels, backed by built-in high voltage protection, low voltage protection, and overload cut-off.",
        ],
      },
    ],
    safetyNote:
      "Have a qualified technician confirm AC current draw, earthing quality, and socket wiring before connecting high-load appliances.",
  },
  {
    slug: "what-ip66-means-for-outdoor-lighting",
    title: "What IP66 Means for Outdoor LED Lighting",
    summary:
      "Breaking down the Ingress Protection (IP) rating system and why IP66 matters for exterior flood lights.",
    categoryLabel: "Outdoor Lighting",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "3 min read",
    image: floodLightHero,
    imageAlt: "Outdoor LED flood light shining through rain",
    relatedProductSlug: "glanz-flood-light-50w",
    relatedProductName: "GLANZ 50W LED Flood Light",
    relatedCategoryId: "led-flood-lights",
    sections: [
      {
        heading: "Decoding the Two Digits of IP66",
        paragraphs: [
          "Under IEC 60529 Ingress Protection ratings, the first digit ('6') indicates complete dust-tight protection against airborne dust and particles. The second digit ('6') indicates protection against powerful water jets from any direction — crucial during monsoon rain and outdoor washdowns.",
        ],
      },
      {
        heading: "Combining Sealing With Heat Dissipation",
        paragraphs: [
          "Outdoor circuits face dust, moisture, and ambient temperature swings. The Stonegold GLANZ 50W LED Flood Light pairs an IP66-rated die-cast ribbed housing with individual LED lenses engineered for perimeter and facade lighting at 240 V.",
        ],
      },
    ],
    safetyNote:
      "Outdoor luminaires must be mounted securely with weatherproof cable glands and proper earthing installed by a qualified electrician.",
  },
  {
    slug: "led-floodlights-and-common-applications",
    title: "LED Flood Lights and Their Common Outdoor Applications",
    summary:
      "Practical considerations for housing construction, lens layout, and ingress protection when planning perimeter and facade lighting.",
    categoryLabel: "Lighting Applications",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "3 min read",
    image: floodLightHero,
    imageAlt: "GLANZ 50W LED Flood Light outdoor illumination",
    relatedProductSlug: "glanz-flood-light-50w",
    relatedProductName: "GLANZ 50W LED Flood Light",
    relatedCategoryId: "led-flood-lights",
    sections: [
      {
        heading: "Wide-Area Illumination for Exteriors",
        paragraphs: [
          "A multi-LED lens array helps distribute uniform exterior illumination across driveways, building elevations, gates, and commercial compounds when fixtures are positioned at an appropriate mounting height.",
        ],
      },
      {
        heading: "Ribbed Die-Cast Housing and 240 V Operation",
        paragraphs: [
          "The GLANZ 50W LED Flood Light features a 50 W rating at 240 V, an IP66 weather-resistant enclosure, and a ribbed die-cast body designed to support passive heat dissipation outdoors.",
        ],
      },
    ],
    safetyNote:
      "Avoid aiming high-output floodlights directly into oncoming traffic or neighbouring windows; use qualified electrical installation for outdoor circuits.",
  },
  {
    slug: "importance-of-multistrand-copper-conductors",
    title: "Understanding the Importance of Multistrand Copper Conductors",
    summary:
      "Why twisted multistrand copper wire is preferred over rigid single-solid conductors in modern concealed conduit wiring.",
    categoryLabel: "Conductor Engineering",
    publishedAt: "2026-12-26",
    publishedLabel: "December 26, 2026",
    readTime: "3 min read",
    image: copperMacro,
    imageAlt: "Close-up of twisted multistrand copper wire strands",
    relatedProductSlug: "fr-multistrand-wire",
    relatedProductName: "FR Multistrand Wires & Cables",
    relatedCategoryId: "fr-wires-cables",
    sections: [
      {
        heading: "Flexibility Through Concealed Conduits",
        paragraphs: [
          "Building conduits frequently include bends, junction boxes, and tight switchboard terminations. Grouping multiple fine copper strands twisted together allows the wire to bend smoothly without kinking or work-hardening during installation.",
        ],
      },
      {
        heading: "Consistent Electrical Performance",
        paragraphs: [
          "Copper offers high electrical conductivity and mechanical reliability at screw terminals when properly terminated. Combined with 1100 V flame retardant PVC insulation, multistrand copper forms the foundation of Stonegold's FR and Green+ wire series.",
        ],
      },
    ],
    safetyNote:
      "Always ensure proper lugging or clean twisting at terminals by a licensed electrician to prevent loose contacts.",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function relatedArticles(currentSlug: string, limit = 3): Article[] {
  return articles.filter((a) => a.slug !== currentSlug).slice(0, limit);
}
