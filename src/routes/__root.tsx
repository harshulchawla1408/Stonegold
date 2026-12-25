import { useEffect, useRef, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Cable } from "lucide-react";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { initAnalytics, trackPageView, trackScrollDepth } from "@/lib/analytics";
import { absoluteUrl, organizationJsonLd } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <section className="grid-texture flex min-h-[75vh] items-center justify-center bg-carbon px-4 py-24 text-primary-foreground">
      <div className="max-w-xl text-center">
        <div className="mx-auto inline-flex size-14 items-center justify-center border border-primary/40 bg-primary/10 text-primary">
          <Cable className="size-6" />
        </div>
        <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.24em] text-copper">
          Error 404
        </p>
        <h1 className="display-heading mt-4 text-4xl font-extrabold sm:text-6xl">
          Looks like this connection was lost.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-silver sm:text-base">
          The page you are looking for does not exist or may have moved. Explore our product range or reach our team directly.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild variant="brand" size="lg">
            <Link to="/">
              Return to Homepage <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="inverseOutline" size="lg">
            <Link to="/products">
              Explore Products <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="inverseOutline" size="lg">
            <Link to="/contact">Contact SG Stonegold</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SG Stonegold | Electrical Wires, Cables & LED Lighting" },
      { name: "description", content: siteConfig.description },
      { name: "author", content: siteConfig.name },
      { name: "theme-color", content: "#141414" },
      { name: "application-name", content: siteConfig.name },
      { name: "apple-mobile-web-app-title", content: siteConfig.name },
      ...(siteConfig.verification.google
        ? [{ name: "google-site-verification", content: siteConfig.verification.google }]
        : []),
      ...(siteConfig.verification.bing
        ? [{ name: "msvalidate.01", content: siteConfig.verification.bing }]
        : []),
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: "SG Stonegold | Electrical Wires, Cables & LED Lighting" },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteConfig.url}/` },
      { property: "og:image", content: absoluteUrl("/og-share.jpg") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationJsonLd()),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  if (import.meta.env["VITE_STATIC"] === "true") return <>{children}</>;
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  const scrollMilestones = useRef<Set<number>>(new Set());

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      trackPageView(pathname, document.title);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    scrollMilestones.current.clear();
    const thresholds = [25, 50, 75, 90];
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / docHeight) * 100));
      for (const t of thresholds) {
        if (pct >= t && !scrollMilestones.current.has(t)) {
          scrollMilestones.current.add(t);
          trackScrollDepth(t, pathname);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </QueryClientProvider>
  );
}
