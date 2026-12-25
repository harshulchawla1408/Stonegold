import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { MotionConfig } from "motion/react";
import copperMacro from "@/assets/home/copper-macro.jpg";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { Button } from "@/components/ui/button";
import { productPosters } from "@/data/productPosters";
import { products } from "@/data/products";
import { trackContactAction } from "@/lib/analytics";
import { whatsappLink } from "@/lib/enquiry";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/quality-safety")({
  head: () =>
    pageHead(
      "Quality & Safety | SG Stonegold",
      "SG Stonegold product quality, copper conductor construction, FR & FR-LSH insulation, voltage stabilization, and IP66 lighting details.",
      {
        path: "/quality-safety",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Quality & Safety", path: "/quality-safety" },
          ]),
        ],
      },
    ),
  component: QualitySafetyPage,
});

const selectionGuide = [
  {
    scenario: "General residential & commercial concealed wiring",
    recommendation: "FR Multistrand Wire (FR Series)",
    slug: "fr-multistrand-wire",
    basis: "Single core, unsheathed twisted copper conductor with 1100 V flame retardant PVC insulation, ISI marked to IS 694.",
  },
  {
    scenario: "Spaces prioritizing low smoke & reduced halogen emission",
    recommendation: "Green+ FR-LSH Wire (Green+ Series)",
    slug: "green-fr-lsh-wire",
    basis: "Flame retardant, low smoke halogen PVC insulated cable rated 1100 V.",
  },
  {
    scenario: "Inverter & regular AC voltage protection (up to 1.5 Ton AC)",
    recommendation: "Digital AC Voltage Stabilizer (Model 130 / 150)",
    slug: "digital-voltage-stabilizer",
    basis: "12 A capacity, 200–250 V output, microcontrolled digital processor, high/low voltage & overload protection.",
  },
  {
    scenario: "Outdoor building facades, compounds & weather-exposed areas",
    recommendation: "GLANZ 50W LED Flood Light",
    slug: "glanz-flood-light-50w",
    basis: "50 W, 240 V die-cast housing, IP66 ingress protection, ribbed housing, and individual LED lens array.",
  },
  {
    scenario: "Concealed indoor false ceilings",
    recommendation: "7W Ultra Slim Downlight (Model 40605)",
    slug: "ultra-slim-downlight-7w",
    basis: "7 W, 220–240 V AC (50 Hz), > 0.9 power factor, CRI ≥ 80, round polycarbonate housing with frosted diffuser and spring clips.",
  },
];

function QualitySafetyPage() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="grid-texture bg-carbon text-primary-foreground">
        <Container className="py-20 sm:py-28">
          <Breadcrumbs tone="dark" items={[{ label: "Home", to: "/" }, { label: "Quality & Safety" }]} />
          <p className="eyebrow mt-10 text-silver">Standards &amp; verification</p>
          <h1 className="display-heading mt-5 max-w-4xl text-5xl font-extrabold sm:text-7xl">
            Quality &amp; Safety
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
            Every technical specification published by SG Stonegold is verified directly
            against product documentation and packaging. Different product lines carry distinct markings and ratings —
            presented transparently product by product.
          </p>
          <div className="copper-line mt-8 w-24" />
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal variant="mask" className="lg:col-span-6">
            <img
              src={copperMacro}
              alt="Macro view of multistrand twisted copper conductor"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="eyebrow text-muted-foreground">Conductor &amp; insulation</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              <RevealText text="Built from the copper outward." />
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Multistrand Copper Conductor Construction
                </h3>
                <p className="mt-1.5">
                  Stonegold FR multistrand wire uses a single-core, unsheathed twisted multistrand
                  copper conductor engineered for flexibility during conduit pulling and reliable
                  electrical continuity.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Flame Retardant (FR) PVC Insulation
                </h3>
                <p className="mt-1.5">
                  The FR Series pairs the copper core with flame retardant PVC insulation and triple
                  layer protection, rated 1100 V and carrying the ISI mark under IS 694 as printed
                  on the 1.0 sq mm, 90 m packaging.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Green+ FR-LSH Insulation Characteristics
                </h3>
                <p className="mt-1.5">
                  The Green+ Series uses FR-LSH (Flame Retardant, Low Smoke Halogen) PVC insulation
                  rated 1100 V, designed for installations where lower smoke emission during fire
                  conditions is prioritized.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-muted-foreground">Technical specification sheets</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              <RevealText text="Product-specific specifications & markings." />
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Ratings and markings belong to individual products and are never generalized across
              unrelated lines.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal className="border bg-card p-6 sm:p-8">
              <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2">
                <ProductPoster
                  poster={productPosters.redwire2}
                  alt="Stonegold FR Multistrand Wire technical specification poster"
                  variant="card"
                />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                FR Series · Wire &amp; Cable
              </p>
              <h3 className="mt-2 text-2xl font-bold">FR Multistrand Wire</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  Single core, multistrand copper conductor with flame retardant PVC insulation
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  1100 V voltage grade · Triple-layer protection · ISI marked to IS 694
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="border bg-card p-6 sm:p-8">
              <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2">
                <ProductPoster
                  poster={productPosters.greenwire2}
                  alt="Stonegold Green+ FR-LSH Wire technical specification poster"
                  variant="card"
                />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Green+ Series · Wire &amp; Cable
              </p>
              <h3 className="mt-2 text-2xl font-bold">Green+ FR-LSH Wire</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  Flame retardant, low smoke and reduced halogen (FR-LSH) PVC insulation
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  1100 V voltage grade with multistrand copper conductor
                </li>
              </ul>
            </Reveal>

            <Reveal className="border bg-card p-6 sm:p-8">
              <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2">
                <ProductPoster
                  poster={productPosters.stabilizer2}
                  alt="Stonegold Digital Voltage Stabilizer technical specification poster"
                  variant="card"
                />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Power Protection · Models 130 &amp; 150
              </p>
              <h3 className="mt-2 text-2xl font-bold">Digital Voltage Stabilizer</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  Digital processor with digital input/output voltmeter
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  12 A capacity · 200–250 V output · High voltage, low voltage &amp; overload protection
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="border bg-card p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-1.5">
                  <ProductPoster
                    poster={productPosters.floodlight2}
                    alt="GLANZ 50W LED Flood Light technical specification poster"
                    variant="card"
                  />
                </div>
                <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-1.5">
                  <ProductPoster
                    poster={productPosters.downlight2}
                    alt="7W Ultra Slim Downlight technical specification poster"
                    variant="card"
                  />
                </div>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                LED Lighting · GLANZ &amp; Ultra Slim
              </p>
              <h3 className="mt-2 text-2xl font-bold">GLANZ 50W &amp; Ultra Slim 7W</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  GLANZ 50W: 50 W, 240 V, IP66 ingress protection, ribbed die-cast housing, LED lens array
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  Ultra Slim 7W (Model 40605): 7 W, 220–240 V AC (50 Hz), &gt; 0.9 PF, CRI &ge; 80, polycarbonate
                </li>
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-muted-foreground">Technical comparison</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              Verified product summary
            </h2>
          </Reveal>
          <div className="mt-10 overflow-x-auto border">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-carbon text-primary-foreground">
                <tr>
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Key Verified Specs</th>
                  <th className="px-5 py-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug} className="border-t">
                    <td className="px-5 py-4 font-bold">{product.title}</td>
                    <td className="px-5 py-4 text-muted-foreground">{product.series}</td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {product.specs
                        .slice(0, 4)
                        .map((s) => `${s.label}: ${s.value}`)
                        .join(" · ")}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        Specs <ArrowUpRight className="size-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="premium-surface border-t border-primary/30 py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-silver">Product selection guidance</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              Match the product to the application.
            </h2>
            <p className="mt-4 text-sm text-silver">
              Always consult a qualified licensed electrician for load calculations, circuit sizing,
              and installation compliance.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {selectionGuide.map((item) => (
              <div key={item.slug} className="hairline-dark flex flex-col border bg-carbon p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                  {item.scenario}
                </p>
                <h3 className="mt-3 text-xl font-bold">{item.recommendation}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{item.basis}</p>
                <Link
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:underline"
                >
                  Inspect full datasheet <ArrowUpRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col justify-between gap-6 border border-primary/40 bg-carbon p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                <ShieldCheck className="size-4" /> Technical enquiries
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Need product-specific documentation or trade pricing?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <Button asChild variant="brand" size="lg">
                  <Link to="/contact" search={{ type: "Technical information" }}>
                    Technical Enquiry <ArrowUpRight />
                  </Link>
                </Button>
              </Magnetic>
              <Button asChild variant="inverseOutline" size="lg">
                <a
                  href={whatsappLink(
                    "Hello SG Stonegold, I have a technical product enquiry.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactAction("whatsapp", "quality_safety_cta")}
                >
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
