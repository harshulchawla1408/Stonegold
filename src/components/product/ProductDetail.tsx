import { Link } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { Reveal } from "@/components/common/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { Category, Product } from "@/data/products";
import { productEnquiryMessage, whatsappLink } from "@/lib/enquiry";
import { featureIcons } from "./featureIcons";
import { ProductGallery } from "./ProductGallery";
import { ProductStory } from "./ProductStory";

interface Props {
  product: Product;
  category: Category | undefined;
  related: Product[];
}

const sectionTitle = "text-2xl font-bold sm:text-3xl";

/** Reusable product page template. All content comes from src/data/products.ts. */
export function ProductDetail({ product, category, related }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <article className="premium-surface">
        <Container className="pt-8 sm:pt-10">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              ...(category ? [{ label: category.name, categoryId: category.id }] : []),
              { label: product.title },
            ]}
          />
        </Container>

        <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <ProductGallery key={product.slug} images={product.gallery} title={product.title} />
          </div>

          <div className="min-w-0">
            <p className="eyebrow text-muted-foreground">{category?.flagship ? "Flagship · " : ""}{product.series}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{product.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

            <h2 className="mt-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Key features</h2>
            <ul className="mt-4 grid grid-cols-2 gap-px border bg-border sm:grid-cols-3">
              {product.features.map((feature) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <li key={feature.label} className="flex flex-col gap-3 bg-card p-4">
                    <Icon className="size-6 text-primary" strokeWidth={1.6} />
                    <span className="text-sm font-medium leading-snug">{feature.label}</span>
                  </li>
                );
              })}
            </ul>

            {product.variants.length > 0 && (
              <>
                <h2 className="mt-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Available variants</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <li key={variant.label} className="border px-4 py-2 text-sm font-semibold">{variant.label}</li>
                  ))}
                </ul>
                {product.variants[0]?.note && <p className="mt-3 text-xs text-muted-foreground">{product.variants[0].note}</p>}
              </>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg" className="shadow-red">
                <Link to="/contact">Request a Quote <ArrowUpRight /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-none px-6 hover:border-primary hover:bg-background hover:text-primary">
                <a href={whatsappLink(productEnquiryMessage(product.title))} target="_blank" rel="noreferrer"><MessageCircle /> Enquire on WhatsApp</a>
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              {product.verifiedPackaging ? "Details shown are as printed on the product packaging." : "Image is illustrative. Full details are shared with your quote."}
            </p>
          </div>
        </Container>

        <section className="border-y border-primary/30 bg-offwhite">
          <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <h2 className={sectionTitle}>Technical specifications</h2>
              <table className="mt-8 w-full border-collapse bg-background text-sm">
                <caption className="sr-only">Technical specifications for {product.title}</caption>
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label} className="border">
                      <th scope="row" className="w-2/5 px-5 py-3.5 text-left font-medium text-muted-foreground">{spec.label}</th>
                      <td className="px-5 py-3.5 font-semibold">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <h2 className={sectionTitle}>Applications</h2>
              <ul className="mt-8 space-y-px">
                {product.applications.map((application) => (
                  <li key={application} className="flex items-center gap-3 border bg-background px-5 py-3.5 text-sm font-medium">
                    <Check className="size-4 shrink-0 text-primary" />{application}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>

        {product.story && <ProductStory story={product.story} />}

        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className={sectionTitle}>Frequently asked questions</h2>
            <p className="mt-4 text-sm text-muted-foreground">Can't find what you need? Ask us directly.</p>
            <Button asChild variant="link" className="mt-2 px-0">
              <a href={whatsappLink(productEnquiryMessage(product.title))} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
            </Button>
          </div>
          <Accordion type="single" collapsible className="lg:col-span-8">
            {product.faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left text-base font-semibold hover:text-primary hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>

        {related.length > 0 && (
          <section className="border-t">
            <Container className="py-16 sm:py-20">
              <h2 className={sectionTitle}>Related products</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => <ProductCard key={item.slug} product={item} />)}
              </div>
            </Container>
          </section>
        )}
      </article>
    </MotionConfig>
  );
}
