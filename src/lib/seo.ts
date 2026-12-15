import { siteConfig } from "@/config/site";

interface PageHeadOptions {
  /** Site-relative path of the page, used for canonical and og:url. */
  path?: string;
  /** Structured data objects to emit as JSON-LD. */
  jsonLd?: Record<string, unknown>[];
}

/** Builds the per-route head() meta for a page. */
export function pageHead(title: string, description: string, options: PageHeadOptions = {}) {
  const full = `${title} | ${siteConfig.name}`;
  const { path, jsonLd = [] } = options;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(path ? [{ property: "og:url", content: path }] : []),
    ],
    links: path ? [{ rel: "canonical", href: path }] : [],
    scripts: jsonLd.map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  };
}

/** BreadcrumbList structured data from ordered label/path pairs. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.path })),
  };
}
