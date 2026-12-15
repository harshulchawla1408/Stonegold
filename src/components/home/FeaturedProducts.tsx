import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { showcaseMedia } from "@/data/homeMedia";
import { homeProducts, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

function FeaturedCard({ product, index }: { product: Product; index: number }) {
  const media = showcaseMedia[product.slug];
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.35, ease: "easeOut" }} className="h-full">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="group flex h-full flex-col">
        <div className="relative aspect-square overflow-hidden bg-carbon">
          <img
            src={media?.still ?? product.image}
            alt={media?.alt ?? product.name}
            loading="lazy"
            width={900}
            height={900}
            className="size-full object-cover object-right transition duration-1000 ease-out motion-safe:group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 font-display text-xs font-semibold text-primary-foreground">0{index + 1}</span>
          <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
        </div>
        <div className="flex flex-1 flex-col pt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">{product.series}</p>
          <div className="mt-2 flex items-start justify-between gap-4">
            <h3 className="min-w-0 text-xl font-extrabold tracking-tight">{product.name}</h3>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-primary transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
          <dl className="mt-auto pt-6">
            {product.specs.slice(0, 2).map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-4 border-t py-2.5 text-xs">
                <dt className="text-muted-foreground">{spec.label}</dt>
                <dd className="text-right font-semibold">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Link>
    </motion.div>
  );
}

export function FeaturedProducts() {
  return (
    <section className="premium-surface border-t border-primary/30 py-20 sm:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Featured products" title="Built to be relied on." description="Four essentials from the Stonegold range." />
          <Link to="/products" className="link-underline inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary">View all products <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {homeProducts.map((product, i) => (
            <Reveal key={product.slug} variant="mask" delay={i * 0.1} className={cn(i % 2 === 1 && "xl:mt-14")}>
              <FeaturedCard product={product} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
