import { useEffect, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider, useRouterState } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

interface HeadMetaTag {
  title?: string | undefined;
  name?: string | undefined;
  property?: string | undefined;
  content?: string | undefined;
}

interface HeadLinkTag {
  rel?: string | undefined;
  href?: string | undefined;
}

interface HeadScriptTag {
  type?: string | undefined;
  children?: string | undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(obj: Record<string, unknown>, key: string): string | undefined {
  const val = obj[key];
  return typeof val === "string" ? val : undefined;
}

function upsertMeta(selectorAttr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${selectorAttr}="${CSS.escape(key)}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(selectorAttr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function syncHeadFromMatches(matches: readonly unknown[]): void {
  const metaList: HeadMetaTag[] = [];
  const linkList: HeadLinkTag[] = [];
  const scriptList: HeadScriptTag[] = [];

  for (const match of matches) {
    if (!isRecord(match)) continue;
    const rawMeta = match["meta"];
    if (Array.isArray(rawMeta)) {
      for (const item of rawMeta) {
        if (!isRecord(item)) continue;
        metaList.push({
          title: readString(item, "title"),
          name: readString(item, "name"),
          property: readString(item, "property"),
          content: readString(item, "content"),
        });
      }
    }
    const rawLinks = match["links"];
    if (Array.isArray(rawLinks)) {
      for (const item of rawLinks) {
        if (!isRecord(item)) continue;
        linkList.push({
          rel: readString(item, "rel"),
          href: readString(item, "href"),
        });
      }
    }
    const rawScripts = match["headScripts"] ?? match["scripts"];
    if (Array.isArray(rawScripts)) {
      for (const item of rawScripts) {
        if (!isRecord(item)) continue;
        scriptList.push({
          type: readString(item, "type"),
          children: readString(item, "children"),
        });
      }
    }
  }

  let nextTitle = "";
  for (const tag of metaList) {
    if (tag.title) nextTitle = tag.title;
  }
  if (nextTitle) document.title = nextTitle;

  const metaByKey = new Map<string, { attr: "name" | "property"; key: string; content: string }>();
  for (const tag of metaList) {
    if (tag.name && tag.content !== undefined) {
      metaByKey.set(`name:${tag.name}`, { attr: "name", key: tag.name, content: tag.content });
    } else if (tag.property && tag.content !== undefined) {
      metaByKey.set(`property:${tag.property}`, {
        attr: "property",
        key: tag.property,
        content: tag.content,
      });
    }
  }
  for (const entry of metaByKey.values()) {
    upsertMeta(entry.attr, entry.key, entry.content);
  }

  let canonicalHref = "";
  for (const link of linkList) {
    if (link.rel === "canonical" && link.href) canonicalHref = link.href;
  }
  if (canonicalHref) {
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalHref);
  }

  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((node) => {
    node.remove();
  });
  for (const script of scriptList) {
    if (script.type === "application/ld+json" && script.children) {
      const node = document.createElement("script");
      node.type = "application/ld+json";
      node.textContent = script.children;
      document.head.appendChild(node);
    }
  }
}

/** Keeps <head> metadata synchronized during client-side navigation without polluting #root hydration. */
function StaticHeadSync({ children }: { children: ReactNode }) {
  const matches = useRouterState({ select: (state) => state.matches });
  useEffect(() => {
    syncHeadFromMatches(matches);
  }, [matches]);
  return <>{children}</>;
}

const element = document.getElementById("root");
if (!element) throw new Error("SG Stonegold application root is missing.");

const router = getRouter();
await router.load();

if (element.hasChildNodes()) {
  hydrateRoot(element, <RouterProvider router={router} InnerWrap={StaticHeadSync} />);
} else {
  createRoot(element).render(<RouterProvider router={router} InnerWrap={StaticHeadSync} />);
}
