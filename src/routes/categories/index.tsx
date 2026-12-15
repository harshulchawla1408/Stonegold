import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/layout/PageHero";
import { categories, productsInCategory, type Category } from "@/data/products";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/categories/")({
  head: () => pageHead("Product Categories", "Browse Stonegold product categories, led by FR and Green+ FR-LSH wires and cables.", { path: "/categories" }),
  component: CategoriesPage,
});

function CategoryTile({ category, large }: { category: Category; large: boolean }) {
  const count = productsInCategory(category.id).length;
  return (
    <Link
      to="/categories/$categoryId"
      params={{ categoryId: category.id }}
      className={cn("group flex flex-col border bg-card transition duration-300 hover:border-primary/50 hover:shadow-card", large ? "md:col-span-3" : "md:col-span-2")}
    >
      <div className={cn("overflow-hidden bg-carbon", large ? "aspect-[16/9]" : "aspect-[4/3]")}>
        <img src={category.heroImage} alt={category.heroAlt} loading="lazy" className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
          {category.flagship ? "Flagship · " : ""}{count} {count === 1 ? "product" : "products"}
        </p>
        <h2 className={cn("mt-3 font-bold", large ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}>{category.name}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{category.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary">
          View category <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function CategoriesPage() {
  return (
    <div className="premium-surface">
      <PageHero eyebrow="Range" title="Product Categories" description="Wires and cables first, with power protection and lighting alongside.">
        <Breadcrumbs tone="dark" className="mt-8" items={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
      </PageHero>
      <Container className="grid gap-6 py-14 sm:py-20 md:grid-cols-6">
        {categories.map((category) => <CategoryTile key={category.id} category={category} large={category.flagship === true} />)}
      </Container>
    </div>
  );
}
