import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Button } from "@/components/ui/button";
import { getCategory, type Product } from "@/data/products";
import { trackProductEnquiryClick, trackSelectItem } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Catalogue card: complete 4:5 portrait poster, category, key features and two CTAs. */
export function ProductCard({
  product,
  layout = "stacked",
  listName = "Product Catalogue",
}: {
  product: Product;
  layout?: "stacked" | "wide";
  listName?: string;
}) {
  const category = getCategory(product.category);
  const wide = layout === "wide";
  const handleSelect = () =>
    trackSelectItem(listName, {
      item_id: product.id,
      item_name: product.title,
      item_category: category?.name,
      product_slug: product.slug,
    });

  return (
    <article
      className={cn(
        "group flex h-full flex-col border bg-card text-card-foreground transition duration-300 hover:border-primary/50 hover:shadow-card",
        wide && "md:grid md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-center",
      )}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        onClick={handleSelect}
        tabIndex={-1}
        aria-hidden="true"
        className="aspect-[4/5] w-full overflow-hidden bg-carbon p-2"
      >
        <div className="size-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
          <ProductPoster poster={product.cover} alt="" variant="card" />
        </div>
      </Link>
      <div className={cn("flex flex-1 flex-col p-6", wide && "md:p-10")}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
          {category?.name ?? product.series}
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            onClick={handleSelect}
            className="transition-colors hover:text-primary"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{product.tagline}</p>
        <ul className="mt-5 space-y-2">
          {product.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button asChild variant="brand" size="sm" className="px-4">
            <Link to="/products/$slug" params={{ slug: product.slug }} onClick={handleSelect}>
              View Product<span className="sr-only">: {product.title}</span> <ArrowUpRight />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-none px-4 hover:border-primary hover:bg-background hover:text-primary"
          >
            <Link
              to="/contact"
              search={{ product: product.slug, type: "Price or quotation request" }}
              onClick={() =>
                trackProductEnquiryClick({
                  item_id: product.id,
                  item_name: product.title,
                  item_category: category?.name,
                  product_slug: product.slug,
                  button_location: "product_card",
                })
              }
            >
              Enquire Now<span className="sr-only"> for {product.title}</span>
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
