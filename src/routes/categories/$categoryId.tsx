import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { Button } from "@/components/ui/button";
import { categories, getCategory, productsInCategory } from "@/data/products";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/categories/$categoryId")({
  loader: ({ params }) => {
    const category = getCategory(params.categoryId);
    if (!category) throw notFound();
    return { category, items: productsInCategory(category.id) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Category not found" }, { name: "robots", content: "noindex" }] };
    const { category } = loaderData;
    const path = `/categories/${category.id}`;
    return pageHead(category.name, category.description, {
      path,
      jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Categories", path: "/categories" }, { name: category.name, path }])],
    });
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold">Category not found</h1>
      <Link to="/categories" className="mt-4 inline-block text-primary">See all categories</Link>
    </Container>
  ),
  errorComponent: () => <Container className="py-24 text-center">Something went wrong loading this category.</Container>,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  const others = categories.filter((c) => c.id !== category.id);
  return (
    <div className="premium-surface">
      <section className="relative isolate overflow-hidden bg-carbon text-primary-foreground">
        <img src={category.heroImage} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-70 sm:opacity-100" />
        <div className="absolute inset-0 -z-10 bg-carbon/60 sm:bg-transparent sm:bg-linear-to-r sm:from-carbon sm:via-carbon/85 sm:to-carbon/10" />
        <Container className="py-16 sm:py-28">
          <Breadcrumbs tone="dark" items={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: category.name }]} />
          <p className="eyebrow mt-10 text-silver">{category.flagship ? "Flagship category" : "Category"}</p>
          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">{category.name}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg">{category.description}</p>
          <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
            {category.points.map((point) => (
              <li key={point} className="hairline-dark border px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em]">{point}</li>
            ))}
          </ul>
          <Button asChild variant="brand" size="lg" className="mt-10"><Link to="/contact">Request a Quote</Link></Button>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
          <h2 className="text-2xl font-bold sm:text-3xl">Products in {category.name}</h2>
          <p className="text-sm text-muted-foreground">{items.length} {items.length === 1 ? "product" : "products"}</p>
        </div>
        {items.length === 1 ? (
          <div className="mt-8">{items.map((p) => <ProductCard key={p.slug} product={p} layout="wide" />)}</div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        )}
      </Container>

      <section className="border-t border-primary/30 bg-offwhite">
        <Container className="py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">Explore other categories</h2>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">View all products <ArrowRight className="size-4" /></Link>
          </div>
          <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => (
              <li key={c.id} className="bg-card">
                <Link to="/categories/$categoryId" params={{ categoryId: c.id }} className="group flex h-full flex-col p-6 transition-colors hover:bg-background/60">
                  <span className="font-display text-lg font-bold transition-colors group-hover:text-primary">{c.name}</span>
                  <span className="mt-2 text-sm text-muted-foreground">{c.summary}</span>
                  <ArrowRight className="mt-5 size-4 text-primary transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
