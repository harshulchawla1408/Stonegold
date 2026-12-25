import { siteConfig } from "@/config/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type PageType =
  | "home"
  | "catalogue"
  | "product"
  | "category"
  | "blog_index"
  | "blog_article"
  | "contact"
  | "dealer"
  | "about"
  | "quality_safety"
  | "legal"
  | "other";

export interface AnalyticsItem {
  item_id: string;
  item_name: string;
  item_category?: string | undefined;
  item_brand?: string | undefined;
  index?: number | undefined;
}

let initialized = false;
let lastTrackedPageKey = "";

export function isAnalyticsEnabled(): boolean {
  return Boolean(siteConfig.analytics.gtmId || siteConfig.analytics.ga4MeasurementId);
}

/** Ensures window.dataLayer exists and loads GTM (preferred) or standalone GA4 once. */
export function initAnalytics(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer ?? [];

  const { gtmId, ga4MeasurementId } = siteConfig.analytics;
  if (gtmId) {
    if (!document.querySelector('script[data-sg-gtm="true"]')) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      script.dataset["sgGtm"] = "true";
      document.head.appendChild(script);
    }
    return;
  }

  if (ga4MeasurementId && !document.querySelector('script[data-sg-ga4="true"]')) {
    if (!window.gtag) {
      window.gtag = function gtagFn(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    script.dataset["sgGa4"] = "true";
    document.head.appendChild(script);
    window.gtag("js", new Date());
    window.gtag("config", ga4MeasurementId, { send_page_view: false });
  }
}

function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}

/** Strips query parameters and hashes to guarantee no PII enters tracking URLs. */
export function sanitizePath(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (clean === "/") return "/";
  return clean.startsWith("/") ? clean.replace(/\/+$/, "") : `/${clean.replace(/\/+$/, "")}`;
}

export function sanitizeLocation(pathname: string): string {
  const path = sanitizePath(pathname);
  return path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`;
}

export function resolvePageType(pathname: string): PageType {
  const path = sanitizePath(pathname);
  if (path === "/") return "home";
  if (path === "/products") return "catalogue";
  if (path.startsWith("/products/")) return "product";
  if (path === "/categories" || path.startsWith("/categories/")) return "category";
  if (path === "/blog") return "blog_index";
  if (path.startsWith("/blog/")) return "blog_article";
  if (path === "/contact") return "contact";
  if (path === "/become-a-dealer") return "dealer";
  if (path === "/about") return "about";
  if (path === "/quality-safety") return "quality_safety";
  if (path === "/privacy-policy" || path === "/terms" || path === "/warranty") return "legal";
  return "other";
}

/** Fires exactly one virtual/initial page_view per resolved route state. */
export function trackPageView(pathname: string, pageTitle?: string): void {
  if (typeof window === "undefined") return;
  const cleanPath = sanitizePath(pathname);
  const resolvedTitle = pageTitle || document.title || siteConfig.name;
  const key = `${cleanPath}::${resolvedTitle}`;
  if (key === lastTrackedPageKey) return;
  lastTrackedPageKey = key;

  pushDataLayer({
    event: "page_view",
    page_title: resolvedTitle,
    page_path: cleanPath,
    page_location: sanitizeLocation(cleanPath),
    page_type: resolvePageType(cleanPath),
  });
}

export function resetLastTrackedPageForTests(): void {
  lastTrackedPageKey = "";
}

export function trackViewItemList(listName: string, items: AnalyticsItem[]): void {
  const pageType = typeof window !== "undefined" ? resolvePageType(window.location.pathname) : "catalogue";
  pushDataLayer({
    event: "view_item_list",
    item_list_name: listName,
    page_type: pageType,
    ecommerce: {
      item_list_name: listName,
      items: items.map((item, idx) => ({
        ...item,
        item_brand: siteConfig.name,
        index: item.index ?? idx + 1,
      })),
    },
  });
}

export function trackSelectItem(
  listName: string,
  item: AnalyticsItem & { product_slug: string },
): void {
  pushDataLayer({
    event: "select_item",
    item_list_name: listName,
    item_id: item.item_id,
    item_name: item.item_name,
    item_category: item.item_category,
    product_slug: item.product_slug,
    ecommerce: {
      item_list_name: listName,
      items: [{ ...item, item_brand: siteConfig.name }],
    },
  });
}

export function trackViewItem(item: AnalyticsItem & { product_slug: string }): void {
  pushDataLayer({
    event: "view_item",
    item_id: item.item_id,
    item_name: item.item_name,
    item_category: item.item_category,
    product_slug: item.product_slug,
    ecommerce: {
      items: [{ ...item, item_brand: siteConfig.name }],
    },
  });
}

export function trackProductGalleryView(params: {
  item_id: string;
  item_name: string;
  product_slug: string;
  image_kind: string;
  image_index: number;
}): void {
  pushDataLayer({ event: "product_gallery_view", ...params });
}

export function trackProductImageZoom(params: {
  item_id: string;
  item_name: string;
  product_slug: string;
  zoom_mode: "hover" | "fullscreen";
  image_index: number;
}): void {
  pushDataLayer({ event: "product_image_zoom", ...params });
}

export function trackProductEnquiryClick(params: {
  item_id: string;
  item_name: string;
  item_category?: string | undefined;
  product_slug: string;
  button_location: string;
}): void {
  pushDataLayer({ event: "product_enquiry_click", ...params });
}

export function trackRequestQuoteClick(buttonLocation: string, productSlug?: string): void {
  pushDataLayer({
    event: "request_quote_click",
    button_location: buttonLocation,
    ...(productSlug ? { product_slug: productSlug } : {}),
  });
}

export function trackDealerEnquiryClick(buttonLocation: string): void {
  pushDataLayer({ event: "dealer_enquiry_click", button_location: buttonLocation });
}

export function trackContactAction(
  method: "phone" | "email" | "whatsapp" | "instagram",
  buttonLocation: string,
): void {
  pushDataLayer({
    event: "contact_click",
    contact_method: method,
    button_location: buttonLocation,
  });
  pushDataLayer({
    event: `${method}_click`,
    contact_method: method,
    button_location: buttonLocation,
  });
}

export function trackFormStart(
  formName: "contact_enquiry" | "dealer_enquiry",
  productSlug?: string | undefined,
): void {
  pushDataLayer({
    event: "form_start",
    form_name: formName,
    ...(productSlug ? { product_slug: productSlug } : {}),
  });
}

export function trackFormSubmitSuccess(
  formName: "contact_enquiry" | "dealer_enquiry",
  mode: "endpoint" | "direct_handoff",
  productSlug?: string | undefined,
): void {
  pushDataLayer({
    event: "form_submit_success",
    form_name: formName,
    enquiry_mode: mode,
    ...(productSlug ? { product_slug: productSlug } : {}),
  });
  if (mode === "endpoint") {
    pushDataLayer({
      event: "generate_lead",
      form_name: formName,
      lead_type: formName,
      ...(productSlug ? { product_slug: productSlug } : {}),
    });
  }
}

export function trackFormSubmitError(
  formName: "contact_enquiry" | "dealer_enquiry",
  reason: "validation" | "network" | "server" | "honeypot",
): void {
  pushDataLayer({
    event: "form_submit_error",
    form_name: formName,
    error_reason: reason,
  });
}

export function trackVideoMilestone(
  kind: "video_start" | "video_progress" | "video_complete",
  videoName: string,
  videoPercent?: number,
): void {
  pushDataLayer({
    event: kind,
    video_name: videoName,
    ...(videoPercent !== undefined ? { video_percent: videoPercent } : {}),
  });
}

export function trackScrollDepth(scrollPercentage: number, pathname: string): void {
  const cleanPath = sanitizePath(pathname);
  pushDataLayer({
    event: "scroll_depth",
    scroll_percentage: scrollPercentage,
    page_path: cleanPath,
    page_type: resolvePageType(cleanPath),
  });
}

export function trackNxtquikCreditClick(): void {
  pushDataLayer({
    event: "nxtquik_credit_click",
    button_location: "footer",
  });
}
