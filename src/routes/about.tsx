import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Cable, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { MotionConfig } from "motion/react";
import cableDrums from "@/assets/home/cable-drums.jpg";
import copperMacro from "@/assets/home/copper-macro.jpg";
import heroRedWire from "@/assets/home/hero-red-wire.jpg";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CableLine } from "@/components/common/CableLine";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About SG Stonegold | Electrical Products & Solutions",
      "SG Stonegold (Stonegold Electricals) — dependable wires and cables, digital voltage stabilizers, and LED lighting based in Nabha, Punjab, India.",
      {
        path: "/about",
        jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])],
      },
    ),
  component: AboutPage,
});

const pillars = [
  {
    title: "Quality",
    text: "Materials and construction grounded in verifiable specifications printed on every Stonegold package.",
  },
  {
    title: "Safety",
    text: "Flame retardant FR and low-smoke halogen FR-LSH insulation designed for safer residential and commercial wiring.",
  },
  {
    title: "Performance",
    text: "Multistrand twisted copper conductors rated at 1100 V and microcontrolled power protection built for everyday reliability.",
  },
  {
    title: "Innovation",
    text: "Practical engineering across digital voltage stabilization and energy-saving indoor and outdoor LED luminaires.",
  },
];

const partners = [
  "Electrical Retailers",
  "Electrical Wholesalers",
  "Distributors",
  "Electrical Contractors",
  "Electricians & Specifiers",
];

function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-carbon text-primary-foreground">
        <img
          src={heroRedWire}
          alt="Stonegold red FR multistrand copper wire coil"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-55 lg:opacity-75"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-carbon via-carbon/85 to-carbon/35" />
        <Container className="py-20 sm:py-32">
          <Breadcrumbs tone="dark" items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
          <p className="eyebrow mt-10 text-silver">About SG Stonegold</p>
          <h1 className="display-heading mt-5 max-w-4xl text-5xl font-extrabold sm:text-7xl">
            Powering Tomorrow. Today.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
            SG Stonegold (Stonegold Electricals) is an electrical products brand based in Nabha,
            Punjab, India, focused on dependable building wires and cables, voltage protection,
            and LED lighting solutions for homes, commercial spaces, and industrial applications.
          </p>
          <div className="copper-line mt-8 w-24" />
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal variant="mask" className="lg:col-span-6">
            <img
              src={copperMacro}
              alt="Twisted multistrand copper conductor macro view"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="eyebrow text-muted-foreground">Our story</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              <RevealText text="Wires and cables at the core of every connection." />
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Every electrical installation depends on what sits behind the wall. SG Stonegold
              places copper wiring at the heart of its portfolio — led by FR Multistrand
              Wires and the Green+ FR-LSH Series — paired with Digital AC Voltage Stabilizers,
              GLANZ LED Flood Lights, and Ultra Slim Concealed Downlights.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Rather than overcomplicating our range, we focus on clear product specifications,
              transparent packaging details, and everyday electrical essentials that homeowners,
              electricians, and trade partners can evaluate with confidence.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="premium-surface grid-texture border-y border-primary/30 py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-silver">Our philosophy</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-6xl">
              <RevealText text="Built around four commitments." />
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08} className="bg-carbon p-8">
                <p className="font-display text-xs font-semibold text-copper">0{i + 1}</p>
                <h3 className="mt-4 text-2xl font-extrabold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-offwhite py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-muted-foreground">Product ecosystem</p>
              <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-5xl">
                <RevealText text="Five focused product lines." />
              </h2>
            </div>
            <Link
              to="/products"
              className="link-underline inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary"
            >
              Explore full catalogue <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 0.08}>
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="group flex h-full flex-col border bg-card transition duration-300 hover:border-primary/50 hover:shadow-card"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2">
                    <ProductPoster
                      poster={product.cover}
                      alt={product.imageAlt}
                      variant="card"
                      className="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
                      {product.series}
                    </p>
                    <h3 className="mt-2 text-xl font-bold transition-colors group-hover:text-primary">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{product.tagline}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary">
                      View specifications <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-2">
          <Reveal className="border p-8 sm:p-10">
            <p className="eyebrow text-muted-foreground">Our vision</p>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight">
              Safer electrical infrastructure in every building we reach.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              To grow as a trusted electrical brand chosen by homeowners, electricians, and
              commercial specifiers for straightforward specifications, dependable protection, and
              consistent product standards.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="border bg-carbon p-8 text-primary-foreground sm:p-10">
            <p className="eyebrow text-silver">Our mission</p>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight">
              Deliver honest electrical essentials backed by responsive support.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-silver">
              To supply flame-retardant copper wiring, voltage protection, and efficient lighting
              with accurate technical communication and responsive service for trade partners and
              project buyers.
            </p>
          </Reveal>
        </Container>
      </section>

      <CableLine />

      <section className="relative isolate overflow-hidden bg-carbon py-20 text-primary-foreground sm:py-28">
        <img
          src={cableDrums}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-carbon via-carbon/90 to-carbon/70" />
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-silver">Trade &amp; partnerships</p>
            <h2 className="display-heading mt-5 text-4xl font-extrabold sm:text-6xl">
              <RevealText text="Partner with Stonegold." />
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-silver">
              We welcome enquiries from electrical trade professionals looking to stock or specify
              Stonegold wires, stabilizers, and LED lighting.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {partners.map((role) => (
                <li
                  key={role}
                  className="hairline-dark inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em]"
                >
                  <ShieldCheck className="size-3.5 text-primary" />
                  {role}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Button asChild variant="brand" size="lg">
                  <Link to="/become-a-dealer">
                    Become a Dealer <ArrowUpRight />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild variant="inverseOutline" size="lg">
                  <Link to="/contact">
                    Contact Us <ArrowRight />
                  </Link>
                </Button>
              </Magnetic>
            </div>
          </div>

          <div className="hairline-dark border bg-carbon/90 p-8 lg:col-span-5">
            <p className="eyebrow text-silver">Direct contact</p>
            <h3 className="mt-4 text-2xl font-bold">Reach our team</h3>
            <div className="mt-6 space-y-4 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-3 text-silver transition-colors hover:text-primary-foreground"
              >
                <Phone className="size-4 shrink-0 text-copper" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-3 break-all text-silver transition-colors hover:text-primary-foreground"
              >
                <Mail className="size-4 shrink-0 text-copper" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-center gap-3 text-silver">
                <MapPin className="size-4 shrink-0 text-copper" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-3 text-silver">
                <Cable className="size-4 shrink-0 text-copper" />
                <span>{siteConfig.url}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
