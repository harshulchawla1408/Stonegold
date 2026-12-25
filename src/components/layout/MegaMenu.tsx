import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categories, products } from "@/data/products";
import { cn } from "@/lib/utils";

/** Product mega-menu panel: categories on the left, a live preview of the hovered category on the right. */
export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const active = categories.find((category) => category.id === activeId) ?? categories[0];
  const featured = products.filter((p) => p.featured);

  return (
    <div className="grid gap-10 pb-9 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div>
        <p className="eyebrow mb-4 text-muted-foreground">Categories</p>
        <ul>
          {categories.map((category, i) => (
            <li key={category.id} className="scene-support" style={{ animationDelay: `${i * 45}ms` }}>
              <Link
                to="/categories/$categoryId"
                params={{ categoryId: category.id }}
                onClick={onNavigate}
                onMouseEnter={() => setActiveId(category.id)}
                onFocus={() => setActiveId(category.id)}
                className={cn("group flex items-baseline gap-4 border-t py-3 transition-colors focus-visible:outline-hidden", category.id === active?.id ? "text-foreground" : "text-foreground/55 hover:text-foreground")}
              >
                <span className="font-display text-[11px] font-semibold text-copper">0{i + 1}</span>
                <span className="font-display text-xl font-bold">{category.name}</span>
                <ArrowRight className={cn("ml-auto size-4 self-center text-primary transition duration-300", category.id === active?.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0")} />
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/products" onClick={onNavigate} className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          View all products <ArrowRight className="size-4" />
        </Link>
      </div>
      <div>
        <div className="relative aspect-[16/8] overflow-hidden bg-carbon text-primary-foreground">
          {categories.map((category) => (
            <img
              key={category.id}
              src={category.heroImage}
              alt=""
              loading="lazy"
              className={cn("absolute inset-0 size-full object-cover transition duration-700 ease-out", category.id === active?.id ? "scale-100 opacity-100" : "scale-105 opacity-0")}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-carbon via-carbon/50 to-transparent" />
          {active && (
            <div key={active.id} className="scene-support absolute inset-y-0 left-0 flex max-w-[60%] flex-col justify-end p-7" style={{ animationDelay: "0ms" }}>
              <p className="font-display text-2xl font-extrabold">{active.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-silver">{active.summary}</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {featured.map((product) => (
            <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }} onClick={onNavigate} className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
              {product.name} <ArrowUpRight className="size-3.5 text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
