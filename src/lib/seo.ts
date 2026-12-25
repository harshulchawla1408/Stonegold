import { siteConfig } from "@/config/site";
import type { Category, Product } from "@/data/products";

interface PageHeadOptions {
  /** Site-relative path of the page, used for canonical and og:url. */
  path?: string;
  /** Open Graph type (defaults to "website"). */
  type?: "website" | "article";
  /** Optional social sharing image URL or asset path. */
  image?: string;
  /** Optional image dimensions for Open Graph previews. */
  imageWidth?: number;
  imageHeight?: number;
  /** Structured data objects to emit as JSON-LD. */
  jsonLd?: Record<string, unknown>[];
  /** Set true on utility/error routes that must not be indexed. */
  noindex?: boolean;
}

/** Resolves a site-relative path or URL against the verified production domain. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${normalized}`;
}

export const organizationSchemaId = `${siteConfig.url}/#organization`;
export const websiteSchemaId = `${siteConfig.url}/#website`;

/** WebSite JSON-LD emitted on the homepage. */
export function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteSchemaId,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: `${siteConfig.url}/`,
    publisher: { "@id": organizationSchemaId },
  };
}

/** Organization JSON-LD using verified business contact details only. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationSchemaId,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: `${siteConfig.url}/`,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icons/icon-512x512.png"),
      width: 512,
      height: 512,
    },
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nabha",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    sameAs: [siteConfig.social.instagram],
  };
}

/** Verified Product JSON-LD without fabricated pricing, offers, or reviews. */
export function productJsonLd(
  product: Product,
  category?: Category,
): Record<string, unknown> {
  const path = `/products/${product.slug}`;
  const modelSpec = product.specs.find((s) => /^models?$/i.test(s.label));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    url: absoluteUrl(path),
    image: [
      absoluteUrl(`/og/${product.slug}.jpg`),
      ...product.gallery.map((item) => absoluteUrl(item.poster.w960)),
    ],
    brand: { "@type": "Brand", name: siteConfig.name },
    manufacturer: { "@id": organizationSchemaId },
    ...(category ? { category: category.name } : {}),
    ...(modelSpec ? { model: modelSpec.value } : {}),
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}

/** Builds the per-route head() meta for a page. */
export function pageHead(title: string, description: string, options: PageHeadOptions = {}) {
  const full = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const {
    path = "/",
    type = "website",
    image = "/og-share.jpg",
    imageWidth = image.startsWith("/og") ? 1200 : undefined,
    imageHeight = image.startsWith("/og") ? 630 : undefined,
    jsonLd = [],
    noindex = false,
  } = options;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, nofollow" : "index, follow" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      ...(imageWidth ? [{ property: "og:image:width", content: String(imageWidth) }] : []),
      ...(imageHeight ? [{ property: "og:image:height", content: String(imageHeight) }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  };
}

/** BreadcrumbList structured data from ordered label/path pairs. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** BlogPosting structured data for published educational guides. */
export function articleJsonLd(article: {
  headline: string;
  description: string;
  path: string;
  publishedAt: string;
  modifiedAt?: string;
  image?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.headline,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt ?? article.publishedAt,
    mainEntityOfPage: absoluteUrl(article.path),
    ...(article.image ? { image: absoluteUrl(article.image) } : {}),
    author: { "@type": "Organization", name: siteConfig.name, url: `${siteConfig.url}/` },
    publisher: {
      "@type": "Organization",
      "@id": organizationSchemaId,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icons/icon-512x512.png"),
        width: 512,
        height: 512,
      },
    },
  };
}
