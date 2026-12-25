import { useEffect, useState } from "react";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { z } from "zod";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCategory, products } from "@/data/products";
import { trackViewItemList } from "@/lib/analytics";
import {
  catalogueGroups,
  filterProducts,
  sortOptions,
  toCategoryFilter,
  toSortId,
  type CatalogueFilter,
  type SortId,
} from "@/lib/catalogue";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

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
    pageHead(
      "Electrical Wires, Stabilizers & LED Lights | SG Stonegold",
      "Explore SG Stonegold's electrical range: FR and Green+ FR-LSH copper wires, digital voltage stabilizers, GLANZ 50 W flood lights, and 7 W ultra slim LED downlights.",
      {
        path: "/products",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ],
      },
    ),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q);

  const category = toCategoryFilter(search.category);
  const sort = toSortId(search.sort);
  const results = filterProducts(products, { q: search.q, category, sort });
  const activeGroup = catalogueGroups.find((g) => g.id === category);
  const activeSpecific =
    !activeGroup && category !== "all" ? getCategory(category) : undefined;
  const filtered = search.q !== "" || category !== "all";
  const listTitle = activeGroup?.label ?? activeSpecific?.name ?? "All Products";

  useEffect(() => {
    trackViewItemList(
      `Catalogue — ${listTitle}`,
      results.map((item, idx) => ({
        item_id: item.id,
        item_name: item.title,
        item_category: getCategory(item.category)?.name ?? item.series,
        index: idx + 1,
      })),
    );
  }, [listTitle, results]);

  const update = (patch: Partial<typeof defaults>) => {
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });
  };
  const setQuery = (value: string) => {
    setText(value);
    update({ q: value });
  };
  const setCategory = (id: CatalogueFilter) => update({ category: id });
  const setSort = (id: SortId) => update({ sort: id });
  const clearAll = () => {
    setText("");
    update(defaults);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="premium-surface">
        <PageHero
          eyebrow="Catalogue"
          title="Explore Our Electrical Range."
          description="Discover SG Stonegold's range of wires, power protection and lighting solutions."
        >
          <Breadcrumbs
            tone="dark"
            className="mt-8"
            items={[{ label: "Home", to: "/" }, { label: "Products" }]}
          />
        </PageHero>

        <Container className="py-12 sm:py-16">
          <div className="flex flex-col gap-5 border-b pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter by product category"
              className="flex flex-wrap gap-2"
            >
              {catalogueGroups.map((group) => {
                const active = category === group.id;
                const count = filterProducts(products, {
                  q: "",
                  category: group.id,
                  sort: "featured",
                }).length;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(group.id)}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/60",
                    )}
                  >
                    <span>{group.label}</span>
                    <span className={cn("tabular-nums", active ? "opacity-90" : "text-muted-foreground")}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-0 sm:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  aria-label="Search products"
                  placeholder="Search by product or spec"
                  value={text}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-10 rounded-none border-border bg-background pl-10 pr-4 text-sm shadow-none focus-visible:ring-primary"
                />
              </div>

              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) => setSort(toSortId(event.target.value))}
                className="h-10 border border-border bg-background px-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    Sort: {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <p aria-live="polite" className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{results.length}</span>{" "}
              {results.length === 1 ? "product" : "products"}
            </p>
            {activeSpecific && (
              <button
                type="button"
                onClick={() => setCategory("all")}
                className="inline-flex items-center gap-1.5 border border-primary/50 px-3 py-1 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {activeSpecific.name} <X className="size-3" />
              </button>
            )}
            {filtered && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="my-12 border bg-card px-6 py-20 text-center">
              <h2 className="text-2xl font-bold">No products match your search</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Try another keyword (such as copper, 1100 V, stabilizer, IP66, or 7 W) or reset the
                filters.
              </p>
              <Button type="button" variant="brand" className="mt-6" onClick={clearAll}>
                Show All Products
              </Button>
            </div>
          ) : (
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((product) => (
                  <motion.li
                    key={product.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={product} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </Container>
      </div>
    </MotionConfig>
  );
}
