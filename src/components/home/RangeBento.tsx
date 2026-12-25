import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { categories, type Category } from "@/data/products";
import { cn } from "@/lib/utils";

function CategoryCard({ category, index, flagship }: { category: Category; index: number; flagship: boolean }) {
  return (
    <Link
      to="/categories/$categoryId"
      params={{ categoryId: category.id }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-primary-foreground/15 bg-carbon text-primary-foreground transition duration-300 hover:border-primary/60 hover:shadow-card",
        flagship && "md:grid md:grid-cols-[minmax(0,230px)_minmax(0,1fr)] md:items-center",
      )}
    >
      <div
        className={cn(
          "aspect-[4/5] w-full overflow-hidden bg-carbon p-2 sm:p-3",
          flagship ? "md:h-full" : "",
        )}
      >
        <div className="size-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
          <ProductPoster
            poster={category.coverPoster}
            alt={category.coverAlt}
            variant="card"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-silver">
              <span className="font-display text-copper">0{index + 1}</span>
              <span className="block h-px w-5 bg-primary-foreground/30" />
              {category.flagship ? "Core range" : "Range"}
            </p>
            <span className="flex size-9 shrink-0 items-center justify-center border border-primary-foreground/25 transition-colors duration-300 group-hover:border-primary group-hover:bg-primary">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <h3 className={cn("display-heading mt-5 font-extrabold", flagship ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}>
            {category.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-silver">{category.summary}</p>
        </div>

        <div className="mt-6">
          <ul className="mb-4 flex flex-wrap gap-1.5">
            {category.points.slice(0, 2).map((pt) => (
              <li
                key={pt}
                className="hairline-dark border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-silver"
              >
                {pt}
              </li>
            ))}
          </ul>
          <span className="block h-px w-12 bg-primary transition-all duration-700 group-hover:w-full" />
        </div>
      </div>
    </Link>
  );
}

export function RangeBento() {
  const flagshipCategories = categories.filter((c) => c.flagship);
  const supportingCategories = categories.filter((c) => !c.flagship);

  return (
    <section
      id="range"
      className="premium-surface grid-texture border-t border-primary/30 py-20 sm:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-muted-foreground">Product categories</p>
            <h2 className="display-heading mt-6 text-5xl font-extrabold sm:text-7xl lg:text-8xl">
              <RevealText text="One brand. Every connection." />
            </h2>
          </div>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:ml-auto">
              Wires and cables at the core, with power protection and lighting built around them.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2">
          {flagshipCategories.map((category, i) => (
            <Reveal key={category.id} variant="mask" delay={i * 0.08}>
              <CategoryCard category={category} index={i} flagship />
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {supportingCategories.map((category, i) => (
            <Reveal key={category.id} variant="wipe" delay={i * 0.08}>
              <CategoryCard category={category} index={i + flagshipCategories.length} flagship={false} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
