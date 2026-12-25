import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/about", "/about"],
    ["/products", "/products/"],
    ["/categories", "/categories/"],
    ["/categories/fr-wires-cables", "/categories/$categoryId"],
    ["/categories/green-plus-fr-lsh", "/categories/$categoryId"],
    ["/categories/voltage-stabilizers", "/categories/$categoryId"],
    ["/categories/led-flood-lights", "/categories/$categoryId"],
    ["/categories/ultra-slim-downlights", "/categories/$categoryId"],
    ["/products/ultra-slim-downlight-7w", "/products/$slug"],
    ["/products/fr-multistrand-wire", "/products/$slug"],
    ["/products/green-fr-lsh-wire", "/products/$slug"],
    ["/products/digital-voltage-stabilizer", "/products/$slug"],
    ["/products/glanz-flood-light-50w", "/products/$slug"],
    ["/quality-safety", "/quality-safety"],
    ["/become-a-dealer", "/become-a-dealer"],
    ["/contact", "/contact"],
    ["/blog", "/blog/"],
    ["/blog/understanding-fr-and-fr-lsh-electrical-wires", "/blog/$slug"],
    ["/blog/how-to-choose-electrical-wires-for-different-applications", "/blog/$slug"],
    ["/blog/understanding-digital-voltage-stabilizers", "/blog/$slug"],
    ["/blog/what-ip66-means-for-outdoor-lighting", "/blog/$slug"],
    ["/blog/led-floodlights-and-common-applications", "/blog/$slug"],
    ["/blog/importance-of-multistrand-copper-conductors", "/blog/$slug"],
    ["/privacy-policy", "/privacy-policy"],
    ["/terms", "/terms"],
    ["/warranty", "/warranty"],
  ])("matches the configured Stonegold page at %s", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});
