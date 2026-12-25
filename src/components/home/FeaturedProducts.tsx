import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/common/Container";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeProducts, type Product } from "@/data/products";
import { trackSelectItem } from "@/lib/analytics";

function FeaturedCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        onClick={() =>
          trackSelectItem("Home Featured Products", {
            item_id: product.id,
            item_name: product.title,
            item_category: product.series,
            product_slug: product.slug,
          })
        }
        className="group flex h-full flex-col border border-border bg-card transition-colors duration-300 hover:border-primary/60 hover:shadow-card"
      >
        <div className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2">
          <div className="size-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
            <ProductPoster
              poster={product.cover}
              alt={product.imageAlt}
              variant="card"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
            {product.series}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="min-w-0 text-lg font-extrabold tracking-tight group-hover:text-primary">
              {product.name}
            </h3>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{product.tagline}</p>
          <dl className="mt-auto pt-4">
            {product.specs.slice(0, 3).map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-3 border-t py-2 text-[11px]"
              >
                <dt className="text-muted-foreground">{spec.label}</dt>
                <dd className="text-right font-semibold text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            View Product <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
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
          <SectionHeading
            eyebrow="Featured products"
            title="Built to be relied on."
            description="All five products across the SG Stonegold range."
          />
          <Link
            to="/products"
            className="link-underline inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary"
          >
            View all products <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {homeProducts.map((product, i) => (
            <Reveal key={product.slug} variant="mask" delay={i * 0.06}>
              <FeaturedCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
