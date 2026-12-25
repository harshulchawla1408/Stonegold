import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { MotionConfig, useInView } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { Reveal } from "@/components/common/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { showcaseMedia } from "@/data/homeMedia";
import type { Category, Product, ProductAccent } from "@/data/products";
import {
  trackContactAction,
  trackDealerEnquiryClick,
  trackProductEnquiryClick,
  trackRequestQuoteClick,
  trackViewItem,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { featureIcons } from "./featureIcons";
import { ProductGallery } from "./ProductGallery";
import { ProductStory } from "./ProductStory";

interface Props {
  product: Product;
  category: Category | undefined;
  related: Product[];
}

const accentText: Record<ProductAccent, string> = {
  red: "text-primary",
  emerald: "text-green-plus",
  teal: "text-cyan-400",
  amber: "text-amber-400",
  champagne: "text-copper",
};

const accentBorder: Record<ProductAccent, string> = {
  red: "border-primary/40",
  emerald: "border-green-plus/40",
  teal: "border-cyan-400/40",
  amber: "border-amber-400/40",
  champagne: "border-copper/40",
};

const sectionTitle = "text-2xl font-bold sm:text-3xl";

/** Reusable premium product detail template driven by src/data/products.ts. */
export function ProductDetail({ product, category, related }: Props) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const mediaInView = useInView(mediaRef, { amount: 0.3 });
  const videoMedia = showcaseMedia[product.slug];
  const accent = accentText[product.accent];
  const borderAccent = accentBorder[product.accent];

  useEffect(() => {
    trackViewItem({
      item_id: product.id,
      item_name: product.title,
      item_category: category?.name,
      product_slug: product.slug,
    });
  }, [product.id, product.title, product.slug, category?.name]);

  return (
    <MotionConfig reducedMotion="user">
      <article className="premium-surface pb-20 md:pb-0">
        {/* Section 1: Breadcrumbs */}
        <Container className="pt-12 sm:pt-14">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              ...(category ? [{ label: category.name, categoryId: category.id }] : []),
              { label: product.name },
            ]}
          />
        </Container>

        {/* Section 2: Product Hero (independent mobile ordering via CSS grid order) */}
        <Container className="grid gap-8 py-8 lg:grid-cols-12 lg:gap-14 lg:py-12">
          <div className="min-w-0 lg:col-span-7 lg:col-start-6">
            <p className={cn("text-xs font-semibold uppercase tracking-[0.22em]", accent)}>
              {category?.name ?? product.series} · {product.series}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.04] sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-silver sm:text-xl">
              {product.headline}
            </p>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
            <ProductGallery
              key={product.slug}
              images={product.gallery}
              title={product.title}
              productId={product.id}
              productSlug={product.slug}
            />
          </div>

          <div className="min-w-0 lg:col-span-7 lg:col-start-6">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {product.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {product.detailedDescription}
            </p>

            {/* Key specification highlights */}
            <dl className="mt-7 grid grid-cols-2 gap-px border bg-border sm:grid-cols-4">
              {product.specs.slice(0, 4).map((spec) => (
                <div key={spec.label} className="bg-card p-3.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg" className="shadow-red">
                <Link
                  to="/contact"
                  search={{ product: product.slug, type: "Product enquiry" }}
                  onClick={() =>
                    trackProductEnquiryClick({
                      item_id: product.id,
                      item_name: product.title,
                      item_category: category?.name,
                      product_slug: product.slug,
                      button_location: "product_hero",
                    })
                  }
                >
                  Enquire About This Product <ArrowUpRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-none px-6 hover:border-primary hover:bg-background hover:text-primary"
              >
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() => trackContactAction("phone", "product_hero")}
                >
                  <Phone /> Call Now
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="rounded-none px-4 text-muted-foreground hover:text-foreground"
              >
                <a href="#technical-specifications">
                  Technical Specifications <ArrowDown />
                </a>
              </Button>
            </div>

            {product.variants.length > 0 && (
              <div className="mt-8 border-t pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Configuration
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <li key={variant.label} className={cn("border px-3.5 py-1.5 text-sm font-semibold", borderAccent)}>
                      {variant.label}
                    </li>
                  ))}
                </ul>
                {product.variants[0]?.note && (
                  <p className="mt-2.5 text-xs text-muted-foreground">{product.variants[0].note}</p>
                )}
              </div>
            )}
          </div>
        </Container>

        {/* Section 3: Key Product Benefits */}
        <section className="border-t border-primary/25 bg-offwhite py-16 sm:py-20">
          <Container>
            <Reveal className="max-w-2xl">
              <p className={cn("text-xs font-semibold uppercase tracking-[0.2em]", accent)}>
                Key product benefits
              </p>
              <h2 className="mt-3 text-2xl font-bold sm:text-4xl">
                Built for dependable everyday service.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {product.features.map((feature, i) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <Reveal key={feature.label} delay={(i % 3) * 0.06}>
                    <li className="flex h-full flex-col border bg-card p-6">
                      <Icon className={cn("size-6", accent)} strokeWidth={1.6} />
                      <h3 className="mt-4 text-base font-bold">{feature.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </Container>
        </section>

        {/* Section 4: Product Construction / Feature Showcase (Poster 3) */}
        <ProductStory story={product.story} />

        {/* Optional cinematic video preview when hero clip exists */}
        {videoMedia && (
          <section className="border-t border-white/10 bg-carbon text-primary-foreground">
            <Container className="py-12 sm:py-16">
              <div
                ref={mediaRef}
                className="relative aspect-[16/7] min-h-56 overflow-hidden border border-primary-foreground/15 bg-carbon"
              >
                <CinematicVideo
                  media={videoMedia}
                  active={mediaInView}
                  trackVideoName={`${product.slug}_showcase`}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-carbon/85 via-carbon/30 to-transparent" />
                <div className="pointer-events-none relative flex h-full flex-col justify-end p-6 sm:p-10">
                  <p className="eyebrow text-silver">{product.series}</p>
                  <p className="mt-2 max-w-lg font-display text-xl font-extrabold sm:text-3xl">
                    {product.tagline}
                  </p>
                </div>
              </div>
            </Container>
          </section>
        )}

        {/* Section 5 & 6: Technical Specifications + Applications */}
        <section
          id="technical-specifications"
          className="scroll-mt-24 border-y border-primary/30 bg-offwhite"
        >
          <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <h2 className={sectionTitle}>Technical Specifications</h2>
              <table className="mt-8 w-full border-collapse bg-background text-sm">
                <caption className="sr-only">Technical specifications for {product.title}</caption>
                <thead>
                  <tr className="border bg-carbon text-left text-xs uppercase tracking-[0.16em] text-silver">
                    <th scope="col" className="w-2/5 px-5 py-3.5 font-semibold">
                      Specification
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label} className="border-b border-x">
                      <th
                        scope="row"
                        className="w-2/5 px-5 py-3.5 text-left font-medium text-muted-foreground"
                      >
                        {spec.label}
                      </th>
                      <td className="px-5 py-3.5 font-semibold">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <h2 className={sectionTitle}>Applications</h2>
              <ul className="mt-8 space-y-2">
                {product.applications.map((application) => (
                  <li
                    key={application}
                    className="flex items-center gap-3 border bg-background px-5 py-4 text-sm font-medium"
                  >
                    <Check className={cn("size-4 shrink-0", accent)} />
                    {application}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>

        {/* Section 7: Frequently Asked Questions */}
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className={sectionTitle}>Frequently Asked Questions</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Product-specific answers for {product.name}. Need further details? Call{" "}
              <a href={siteConfig.contact.phoneHref} className="font-semibold text-primary underline">
                {siteConfig.contact.phone}
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible className="lg:col-span-8">
            {product.faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left text-base font-semibold hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>

        {/* Section 8: Related Products */}
        {related.length > 0 && (
          <section className="border-t bg-offwhite">
            <Container className="py-16 sm:py-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className={sectionTitle}>Related Products</h2>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  All products <ArrowRight className="size-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} listName={`Related to ${product.name}`} />
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Section 9: Final Enquiry CTA */}
        <section className="brand-panel py-16 sm:py-24">
          <Container className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-muted-foreground">Product enquiry</p>
              <h2 className="display-heading mt-4 text-3xl font-extrabold sm:text-5xl">
                Need more information?
              </h2>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                Speak to {siteConfig.name} about product specifications, availability and your
                requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="lg" className="rounded-none font-bold">
                <Link
                  to="/contact"
                  search={{ product: product.slug, type: "Price or quotation request" }}
                  onClick={() => {
                    trackRequestQuoteClick("product_final_cta", product.slug);
                    trackProductEnquiryClick({
                      item_id: product.id,
                      item_name: product.title,
                      item_category: category?.name,
                      product_slug: product.slug,
                      button_location: "product_final_cta",
                    });
                  }}
                >
                  Request a Quote <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="inverseOutline" size="lg">
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() => trackContactAction("phone", "product_final_cta")}
                >
                  <Phone /> Call Now
                </a>
              </Button>
              <Button asChild variant="inverseOutline" size="lg">
                <Link
                  to="/become-a-dealer"
                  onClick={() => trackDealerEnquiryClick("product_final_cta")}
                >
                  Become a Dealer
                </Link>
              </Button>
            </div>
          </Container>
        </section>

        {/* Discreet mobile sticky bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-border bg-border md:hidden">
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackContactAction("phone", "product_mobile_sticky")}
            className="flex min-h-12 items-center justify-center gap-2 bg-carbon px-4 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
          >
            <Phone className="size-3.5 text-copper" /> Call Now
          </a>
          <Link
            to="/contact"
            search={{ product: product.slug, type: "Product enquiry" }}
            onClick={() =>
              trackProductEnquiryClick({
                item_id: product.id,
                item_name: product.title,
                item_category: category?.name,
                product_slug: product.slug,
                button_location: "product_mobile_sticky",
              })
            }
            className="flex min-h-12 items-center justify-center gap-2 bg-primary px-4 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
          >
            Enquire Now <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </article>
    </MotionConfig>
  );
}
