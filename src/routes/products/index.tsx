import { useState } from "react";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";
import { FilterPanel } from "@/components/catalogue/FilterPanel";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { getCategory, products, productsInCategory, categories, type CategoryId } from "@/data/products";
import { filterProducts, toCategoryFilter, toSortId, type SortId } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";

const defaults = { q: "", category: "all", sort: "featured" };

const catalogueSearch = z.object({
  q: z.string().default(defaults.q).catch(defaults.q),
  category: z.string().default(defaults.category).catch(defaults.category),
  sort: z.string().default(defaults.sort).catch(defaults.sort),
});

export const Route = createFileRoute("/products/")({
  validateSearch: catalogueSearch,
  search: { middlewares: [stripSearchParams(defaults)] },
  head: () =>
    pageHead("Products", "Explore Stonegold FR wires and cables, Green+ FR-LSH wires, digital voltage stabilizers, GLANZ flood lights and ultra slim downlights.", { path: "/products" }),
  component: ProductsPage,
});

const counts: Record<string, number> = Object.fromEntries(categories.map((c) => [c.id, productsInCategory(c.id).length]));

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const category = toCategoryFilter(search.category);
  const sort = toSortId(search.sort);
  const results = filterProducts(products, { q: search.q, category, sort });
  const activeCategory = category === "all" ? undefined : getCategory(category);
  const filtered = search.q !== "" || category !== "all";

  const update = (patch: Partial<typeof defaults>) => {
    void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  };
  const setQuery = (value: string) => { setText(value); update({ q: value }); };
  const setCategory = (id: CategoryId | "all") => update({ category: id });
  const setSort = (id: SortId) => update({ sort: id });
  const clearAll = () => { setText(""); update(defaults); };

  const panel = <FilterPanel category={category} sort={sort} counts={counts} total={products.length} onCategory={setCategory} onSort={setSort} />;

  return (
    <MotionConfig reducedMotion="user">
      <div className="premium-surface">
      <PageHero eyebrow="Catalogue" title="Products" description="Wires, cables and power solutions built to protect what matters.">
        <Breadcrumbs tone="dark" className="mt-8" items={[{ label: "Home", to: "/" }, { label: "Products" }]} />
      </PageHero>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-28">{panel}</div>
          </aside>

          <div className="min-w-0">
            <div className="flex gap-3">
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  aria-label="Search products"
                  placeholder="Search products, features or specifications"
                  value={text}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-12 rounded-none border-border bg-background pl-11 pr-4 text-sm shadow-none focus-visible:ring-primary"
                />
              </div>
              <Button type="button" variant="outline" className="h-12 shrink-0 rounded-none px-5 lg:hidden" onClick={() => setDrawerOpen(true)}>
                <SlidersHorizontal /> Filters
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-b pb-5">
              <p aria-live="polite" className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{results.length}</span> {results.length === 1 ? "product" : "products"}
              </p>
              {activeCategory && (
                <button type="button" onClick={() => setCategory("all")} className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                  {activeCategory.name} <X className="size-3" /><span className="sr-only">Remove category filter</span>
                </button>
              )}
              {filtered && (
                <button type="button" onClick={clearAll} className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Clear all</button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-24 text-center">
                <h2 className="text-2xl font-bold">No products match your search</h2>
                <p className="mt-3 text-muted-foreground">Try a different word or clear the filters.</p>
                <Button type="button" variant="brand" className="mt-6" onClick={clearAll}>Clear filters</Button>
              </div>
            ) : (
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {results.map((product) => (
                    <motion.li
                      key={product.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ProductCard product={product} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      </Container>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="bottom" className="premium-surface max-h-[85vh] overflow-y-auto">
          <SheetHeader className="mb-6 text-left">
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Choose a category and how to sort the products.</SheetDescription>
          </SheetHeader>
          {panel}
          <Button type="button" variant="brand" className="mt-8 w-full" onClick={() => setDrawerOpen(false)}>
            Show {results.length} {results.length === 1 ? "product" : "products"}
          </Button>
        </SheetContent>
      </Sheet>
          </div>
    </MotionConfig>
  );
}
