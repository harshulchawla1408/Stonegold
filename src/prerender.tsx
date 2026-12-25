import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { siteConfig } from "@/config/site";
import { articles } from "@/data/articles";
import { categories, products } from "@/data/products";
import { routeTree } from "./routeTree.gen";

export interface ExtractedHead {
  title: string;
  meta: { name?: string | undefined; property?: string | undefined; content?: string | undefined }[];
  links: { rel: string; href: string }[];
  scripts: { type: string; children: string }[];
}

export interface RenderedRoute {
  path: string;
  appHtml: string;
  head: ExtractedHead;
  notFound: boolean;
}

export interface SitemapProductEntry {
  path: string;
  title: string;
  posters: { key: string; caption: string; title: string }[];
}

export interface SitemapSpec {
  staticRoutes: string[];
  categories: { path: string }[];
  products: SitemapProductEntry[];
  articles: { path: string; lastmod: string }[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(obj: Record<string, unknown>, key: string): string | undefined {
  const val = obj[key];
  return typeof val === "string" ? val : undefined;
}

function extractHead(matches: readonly unknown[]): ExtractedHead {
  let title = `${siteConfig.name} | Electrical Wires, Cables & LED Lighting`;
  const metaMap = new Map<string, { name?: string; property?: string; content?: string }>();
  const links: { rel: string; href: string }[] = [];
  const scripts: { type: string; children: string }[] = [];

  for (const match of matches) {
    if (!isRecord(match)) continue;
    const rawMeta = match["meta"];
    if (Array.isArray(rawMeta)) {
      for (const item of rawMeta) {
        if (!isRecord(item)) continue;
        const maybeTitle = readString(item, "title");
        if (maybeTitle) {
          title = maybeTitle;
          continue;
        }
        const name = readString(item, "name");
        const property = readString(item, "property");
        const content = readString(item, "content");
        if (name && content !== undefined) {
          metaMap.set(`name:${name}`, { name, content });
        } else if (property && content !== undefined) {
          metaMap.set(`property:${property}`, { property, content });
        }
      }
    }

    const rawLinks = match["links"];
    if (Array.isArray(rawLinks)) {
      for (const item of rawLinks) {
        if (!isRecord(item)) continue;
        const rel = readString(item, "rel");
        const href = readString(item, "href");
        if (rel === "canonical" && href) {
          const existing = links.findIndex((l) => l.rel === "canonical");
          if (existing >= 0) links[existing] = { rel, href };
          else links.push({ rel, href });
        }
      }
    }

    const rawScripts = match["headScripts"] ?? match["scripts"];
    if (Array.isArray(rawScripts)) {
      for (const item of rawScripts) {
        if (!isRecord(item)) continue;
        const type = readString(item, "type");
        const children = readString(item, "children");
        if (type === "application/ld+json" && children) {
          scripts.push({ type, children });
        }
      }
    }
  }

  return {
    title,
    meta: [...metaMap.values()],
    links,
    scripts,
  };
}

function posterKeyFromUrl(url: string): string {
  const filename = url.split("/").pop() ?? "";
  return filename.replace(/-[A-Za-z0-9_-]+\.png$/i, "").replace(/\.png$/i, "");
}

export function getSitemapSpec(): SitemapSpec {
  return {
    staticRoutes: [
      "/",
      "/about",
      "/quality-safety",
      "/products",
      "/categories",
      "/become-a-dealer",
      "/blog",
      "/contact",
      "/privacy-policy",
      "/terms",
      "/warranty",
    ],
    categories: categories.map((c) => ({ path: `/categories/${c.id}` })),
    products: products.map((p) => ({
      path: `/products/${p.slug}`,
      title: p.title,
      posters: p.gallery.map((g, idx) => ({
        key: posterKeyFromUrl(g.poster.original),
        title: idx === 0 ? p.title : `${p.title} — ${g.kind}`,
        caption: g.alt,
      })),
    })),
    articles: articles.map((a) => ({
      path: `/blog/${a.slug}`,
      lastmod: a.publishedAt,
    })),
  };
}

export function getIndexablePaths(): string[] {
  const spec = getSitemapSpec();
  return [
    ...spec.staticRoutes,
    ...spec.categories.map((c) => c.path),
    ...spec.products.map((p) => p.path),
    ...spec.articles.map((a) => a.path),
  ];
}

export async function renderStaticRoute(routePath: string): Promise<RenderedRoute> {
  const queryClient = new QueryClient();
  const history = createMemoryHistory({ initialEntries: [routePath] });
  const router = createRouter({
    routeTree,
    history,
    context: { queryClient },
    defaultPreloadStaleTime: 0,
  });

  await router.load();
  const appHtml = renderToString(<RouterProvider router={router} />);
  const head = extractHead(router.state.matches);
  const notFound = router.state.matches.some((m) => m.status === "notFound");

  return {
    path: routePath,
    appHtml,
    head,
    notFound,
  };
}
