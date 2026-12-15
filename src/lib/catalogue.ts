import { categories, getCategory, type CategoryId, type Product } from "@/data/products";

export type SortId = "featured" | "name-asc" | "name-desc" | "category";

export const sortOptions: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "name-asc", label: "Name A–Z" },
  { id: "name-desc", label: "Name Z–A" },
  { id: "category", label: "Category" },
];

export const toSortId = (value: string): SortId => sortOptions.find((o) => o.id === value)?.id ?? "featured";
export const toCategoryFilter = (value: string): CategoryId | "all" => categories.find((c) => c.id === value)?.id ?? "all";

export interface CatalogueQuery {
  q: string;
  category: CategoryId | "all";
  sort: SortId;
}

const order = (p: Product) => categories.findIndex((c) => c.id === p.category);

function searchText(product: Product): string {
  return [
    product.title,
    product.name,
    product.series,
    product.tagline,
    getCategory(product.category)?.name ?? "",
    ...product.highlights,
    ...product.specs.map((s) => `${s.label} ${s.value}`),
  ]
    .join(" ")
    .toLowerCase();
}

/** Search (every word must match), category filter and sorting for the catalogue. */
export function filterProducts(list: Product[], { q, category, sort }: CatalogueQuery): Product[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = list.filter((product) => {
    if (category !== "all" && product.category !== category) return false;
    const text = searchText(product);
    return words.every((word) => text.includes(word));
  });
  if (sort === "name-asc") return matches.toSorted((a, b) => a.title.localeCompare(b.title));
  if (sort === "name-desc") return matches.toSorted((a, b) => b.title.localeCompare(a.title));
  if (sort === "category") {
    return matches.toSorted((a, b) => order(a) - order(b));
  }
  return matches;
}
