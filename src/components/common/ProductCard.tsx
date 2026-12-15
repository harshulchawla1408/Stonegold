import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCategory, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** Catalogue card: original product image, category, verified key features and two CTAs. */
export function ProductCard({ product, layout = "stacked" }: { product: Product; layout?: "stacked" | "wide" }) {
  const category = getCategory(product.category);
  const wide = layout === "wide";
  return (
    <article
      className={cn(
        "group flex h-full flex-col border bg-card text-card-foreground transition duration-300 hover:border-primary/50 hover:shadow-card",
        wide && "md:flex-row",
      )}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("packaging-stage relative block overflow-hidden", wide ? "aspect-[4/3] md:aspect-auto md:w-1/2" : "aspect-[4/3]")}
      >
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className={cn(
            "h-full w-full transition duration-700 motion-safe:group-hover:scale-105",
            product.verifiedPackaging ? "object-contain p-5" : "object-cover",
          )}
        />
        {!product.verifiedPackaging && (
          <span className="absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Illustrative image</span>
        )}
      </Link>
      <div className={cn("flex flex-1 flex-col p-6", wide && "md:justify-center md:p-10")}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">{category?.name ?? product.series}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link to="/products/$slug" params={{ slug: product.slug }} className="transition-colors hover:text-primary">{product.title}</Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{product.tagline}</p>
        <ul className="mt-5 space-y-2">
          {product.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button asChild variant="brand" size="sm" className="px-4">
            <Link to="/products/$slug" params={{ slug: product.slug }}>Explore Product<span className="sr-only">: {product.title}</span> <ArrowUpRight /></Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="rounded-none px-4 hover:border-primary hover:bg-background hover:text-primary">
            <Link to="/contact">Request Quote<span className="sr-only"> for {product.title}</span></Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
