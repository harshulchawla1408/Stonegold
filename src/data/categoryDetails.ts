import type { CategoryId } from "@/data/products";

export type CategoryComposition =
  | "wires-fr"
  | "wires-green"
  | "stabilizer"
  | "floodlight"
  | "downlight";

export interface CategoryDetailContent {
  composition: CategoryComposition;
  eyebrow: string;
  editorialTitle: string;
  editorialBody: string;
  advantages: { title: string; detail: string }[];
  applications: string[];
  selectionNotes: string[];
  faqs: { question: string; answer: string }[];
  videoSlug?: string;
}

export const categoryDetails: Record<CategoryId, CategoryDetailContent> = {
  "fr-wires-cables": {
    composition: "wires-fr",
    eyebrow: "Copper & FR PVC Engineering",
    editorialTitle: "Twisted multistrand copper behind triple-layer protection.",
    editorialBody:
      "Stonegold FR Multistrand Wires pair a flexible twisted copper conductor with flame-retardant PVC insulation rated at 1100 V and ISI marked to IS 694.",
    advantages: [
      {
        title: "Multistrand Copper Conductor",
        detail: "Twisted copper strands designed for smooth conduit routing and steady conductivity.",
      },
      {
        title: "Flame-Retardant PVC Insulation",
        detail: "Formulated to resist flame spread in concealed household, commercial, and industrial circuits.",
      },
      {
        title: "Triple Layer Protection & IS 694",
        detail: "Carries the ISI mark under IS 694 on the 1.0 sq mm, 90 m coil packaging.",
      },
    ],
    applications: ["Household internal wiring", "Commercial offices & retail", "Industrial control & distribution"],
    selectionNotes: [
      "Verify conductor cross-section against circuit load requirements with a qualified electrician.",
      "Confirm coil length and required colour coding when requesting your quotation.",
    ],
    faqs: [
      {
        question: "What standard is the Stonegold FR Multistrand Wire marked to?",
        answer: "The FR Multistrand packaging carries the ISI mark under IS 694 and states 1100 V PVC insulated.",
      },
      {
        question: "What is the standard coil length shown on the packaging?",
        answer: "The 1.0 sq mm pack lists a 90 metre coil length. Enquire for size availability and current stock.",
      },
    ],
    videoSlug: "fr-multistrand-wire",
  },
  "green-plus-fr-lsh": {
    composition: "wires-green",
    eyebrow: "Low Smoke, Reduced Halogen",
    editorialTitle: "Flame-retardant wiring engineered for lower smoke emission.",
    editorialBody:
      "The Green+ Series uses FR-LSH PVC insulation rated 1100 V for residential and commercial spaces where lower smoke and reduced halogen emission matter.",
    advantages: [
      {
        title: "FR-LSH Insulation Compound",
        detail: "Flame-retardant, low-smoke, reduced-halogen PVC insulation surrounding the copper conductor.",
      },
      {
        title: "1100 V Grade Rating",
        detail: "Rated for 1100 volts across household, commercial, and industrial installations.",
      },
      {
        title: "Safer Enclosed Spaces",
        detail: "Designed for apartments, offices, and high-occupancy interiors prioritizing lower smoke density.",
      },
    ],
    applications: ["Modern apartments & homes", "Offices & commercial interiors", "Enclosed public & institutional buildings"],
    selectionNotes: [
      "Choose Green+ FR-LSH over standard FR wire when low-smoke and reduced-halogen characteristics are specified.",
      "Confirm exact gauge sizes and coil quantities with our sales team via quote or phone.",
    ],
    faqs: [
      {
        question: "How does Green+ FR-LSH differ from standard FR wire?",
        answer: "Green+ uses FR-LSH PVC insulation rated at 1100 V, designed for flame retardancy alongside low smoke and reduced halogen emission compared to standard FR PVC.",
      },
      {
        question: "What voltage rating is Green+ Series wire rated for?",
        answer: "The Green+ Series is rated for 1100 V PVC insulated building and industrial circuits.",
      },
    ],
    videoSlug: "green-fr-lsh-wire",
  },
  "voltage-stabilizers": {
    composition: "stabilizer",
    eyebrow: "Microcontrolled Power Protection",
    editorialTitle: "Precision AC protection in a compact, vented enclosure.",
    editorialBody:
      "Built around a white rectangular housing with side ventilation slots, a teal-blue SG Stonegold front panel, digital voltage display, and 3-pin power socket, our digital stabilizers guard inverter and regular air conditioners up to 1.5 ton.",
    advantages: [
      {
        title: "High & Low Voltage Cut-Off",
        detail: "Protects AC compressors and inverter boards during voltage surges and deep drops.",
      },
      {
        title: "Overload & Digital Processor Control",
        detail: "Microcontrolled digital processor monitors input and output across a 200–250 V output band at 12 A.",
      },
      {
        title: "Digital Input/Output Voltmeter",
        detail: "Front-panel digital readout lets users check input and regulated output voltage at a glance.",
      },
    ],
    applications: ["Inverter & regular split ACs (up to 1.5 ton)", "Residential bedrooms & living spaces", "Offices & retail shops"],
    selectionNotes: [
      "Available in Model 130 and Model 150 where confirmed on packaging.",
      "Confirm your AC tonnage (up to 1.5 ton application) and local supply voltage conditions before ordering.",
    ],
    faqs: [
      {
        question: "Does this stabilizer work with inverter air conditioners?",
        answer: "Yes. It is designed for both inverter and regular AC units up to 1.5 ton.",
      },
      {
        question: "Which models and capacity are listed?",
        answer: "Models 130 and 150, with a 12 A capacity and 200–250 V output voltage.",
      },
    ],
    videoSlug: "digital-voltage-stabilizer",
  },
  "led-flood-lights": {
    composition: "floodlight",
    eyebrow: "GLANZ Industrial Outdoor Lighting",
    editorialTitle: "Die-cast durability with IP66 weather resistance.",
    editorialBody:
      "Featuring a ribbed die-cast housing with metallic perimeter screws, individual LED lenses, and printed 50W Stonegold IP66 markings, GLANZ flood lights deliver outdoor illumination built for exposed conditions.",
    advantages: [
      {
        title: "IP66 Weatherproof Enclosure",
        detail: "Sealed against dust ingress and heavy rain for exposed exterior walls and compounds.",
      },
      {
        title: "Ribbed Die-Cast Construction",
        detail: "Die-cast body with rear cooling ribs and adjustable mounting bracket.",
      },
      {
        title: "50 W at 240 V",
        detail: "Individual LED lens array powered on standard 240 V outdoor circuits.",
      },
    ],
    applications: ["Building exteriors & facades", "Driveways, gates & residential compounds", "Commercial yards & rain-exposed perimeters"],
    selectionNotes: [
      "Available in the 50 W, 240 V IP66 configuration.",
      "Consult your electrical contractor on mounting height and weatherproof earthing connections.",
    ],
    faqs: [
      {
        question: "What does IP66 mean on the GLANZ 50 W Flood Light?",
        answer: "IP66 indicates dust-tight protection and protection against strong water jets, making it suitable for exposed outdoor installations.",
      },
      {
        question: "What are the verified ratings for the GLANZ Flood Light?",
        answer: "50 W power, 240 V rated voltage, IP66 ingress protection, ribbed die-cast housing, and individual LED lens array.",
      },
    ],
    videoSlug: "glanz-flood-light-50w",
  },
  "ultra-slim-downlights": {
    composition: "downlight",
    eyebrow: "Architectural Concealed Lighting",
    editorialTitle: "Uniform illumination in a slim concealed profile.",
    editorialBody:
      "The 7 W Ultra Slim LED Downlight (Model 40605) combines a round polycarbonate housing, frosted diffuser, and spring mounting clips for modern residential and commercial ceilings.",
    advantages: [
      {
        title: "7 W Efficient Output",
        detail: "Operates on 220–240 V AC, 50 Hz with power factor > 0.9 and CRI ≥ 80.",
      },
      {
        title: "Frosted Diffuser & Concealed Trim",
        detail: "Round polycarbonate body sits cleanly in false ceilings with uniform illumination.",
      },
      {
        title: "Spring Mounting Clips",
        detail: "Dual metal spring clips enable straightforward concealed ceiling mounting.",
      },
    ],
    applications: ["Living rooms & false ceilings", "Offices, corridors & reception areas", "Modern retail & commercial interiors"],
    selectionNotes: [
      "Confirm exact ceiling cutout dimensions with our team before cutting ceiling panels.",
      "Specify required quantities and interior applications when requesting a quotation.",
    ],
    faqs: [
      {
        question: "What model number and electrical input are verified for this downlight?",
        answer: "Model 40605 operates at 7 W on 220–240 V AC, 50 Hz with power factor > 0.9 and CRI ≥ 80.",
      },
      {
        question: "How is it installed in a ceiling?",
        answer: "It uses a concealed round polycarbonate design held by integrated spring mounting clips.",
      },
    ],
  },
};
