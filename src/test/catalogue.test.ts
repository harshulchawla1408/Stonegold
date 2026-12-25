import { describe, expect, it } from "vitest";
import { products, relatedProducts, getProduct } from "@/data/products";
import { filterProducts, toCategoryFilter, toSortId } from "@/lib/catalogue";

const slugs = (q: string, category = "all", sort = "featured") =>
  filterProducts(products, { q, category: toCategoryFilter(category), sort: toSortId(sort) }).map((p) => p.slug);

describe("catalogue search, filters and sorting", () => {
  it("lists wires and cables first by default", () => {
    expect(slugs("").slice(0, 2)).toEqual(["fr-multistrand-wire", "green-fr-lsh-wire"]);
    expect(slugs("")).toHaveLength(5);
  });

  it("searches across names, features and specifications", () => {
    expect(slugs("flame retardant")).toEqual(["fr-multistrand-wire", "green-fr-lsh-wire"]);
    expect(slugs("IP66")).toEqual(["glanz-flood-light-50w"]);
    expect(slugs("no such thing")).toEqual([]);
  });

  it("filters by category and ignores unknown categories", () => {
    expect(slugs("", "voltage-stabilizers")).toEqual(["digital-voltage-stabilizer"]);
    expect(slugs("", "not-a-category")).toHaveLength(5);
  });

  it("sorts by name", () => {
    expect(slugs("", "all", "name-asc")[0]).toBe("digital-voltage-stabilizer");
    expect(slugs("", "all", "name-desc")[0]).toBe("ultra-slim-downlight-7w");
  });

  it("never relates a product to itself", () => {
    const product = getProduct("fr-multistrand-wire");
    expect(product).toBeDefined();
    if (product) expect(relatedProducts(product).map((p) => p.slug)).not.toContain(product.slug);
  });
});
