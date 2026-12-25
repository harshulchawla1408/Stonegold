# SG Stonegold (Stonegold Electricals)

Official web application for **SG Stonegold** (`Stonegold Electricals`, https://stonegold.in/) — showcasing FR and Green+ FR-LSH wires and cables, digital voltage stabilizers, GLANZ LED flood lights, and ultra-slim LED downlights.

## Features

- **Cinematic Product Showcase:** Four-scene interactive homepage hero with poster-first video loading, connection/device-aware clip quality (`full`, `lite`, `still`), swipe navigation on mobile, and reduced-motion support.
- **Pinned FR Wire Story & Wire Comparison:** Scroll-driven engineering breakdown for flagship FR multistrand copper wires alongside the FR vs Green+ FR-LSH showcase.
- **Responsive Poster & Image Architecture:** 15 `4:5` portrait product posters (`src/assets/products/`) paired with `320w`, `640w`, and `960w` WebP derivatives (`src/assets/products/optimized/`), `1200×630` landscape Open Graph share cards (`public/og/`), and full multi-size favicons + `site.webmanifest`.
- **Searchable Product Catalogue (`/products`):** URL-synchronized search, category filtering, and sorting powered by `src/lib/catalogue.ts`.
- **Category & Product Detail Pages (`/categories/:categoryId`, `/products/:slug`):** Packaging-verified technical specifications, zoomable `4:5` galleries with fullscreen lightbox, FAQs, applications, related products, and JSON-LD structured data (`Product`, `BreadcrumbList`).
- **Analytics & Webmaster Ready:** Optional GTM / GA4 `dataLayer` event tracking (`src/lib/analytics.ts`), URL sanitization, deduplicated single `page_view` per route navigation, and Google/Bing site verification meta support.
- **Build-Time Static Prerendering & Image Sitemap:** `npm run build:static` prerenders all 27 public indexable routes plus `404.html` into `dist-static/` with route-specific HTML titles, meta, canonicals, OG tags, JSON-LD schemas, and an automatically validated `sitemap.xml` (including `<image:image>` entries).

## Technology Stack

- **Framework & Routing:** React 19, TypeScript, TanStack Start, TanStack Router, TanStack Query
- **Build & Tooling:** Vite 8, Nitro, Tailwind CSS v4, Zod
- **UI & Motion:** `motion` (Framer Motion), Radix UI primitives, Lucide React, `class-variance-authority`, `tailwind-merge`
- **Quality & Testing:** Oxlint (with type-aware `oxlint-tsgolint`), Prettier, ESLint, Vitest, Testing Library

## Directory Structure

```text
├── deploy/                 # Standalone Hostinger Nginx config example (nginx-stonegold.conf)
├── public/                 # Static public assets (favicons, icons/, og/, site.webmanifest, robots.txt)
├── scripts/                # Build-time static prerendering & XML/image sitemap generator
├── src/
│   ├── assets/
│   │   ├── brand/          # SG Stonegold logo assets
│   │   ├── home/           # Homepage hero videos (full & lite), posters, and section visuals
│   │   └── products/       # 15 portrait posters (PNG) + 45 responsive WebP derivatives (optimized/)
│   ├── components/
│   │   ├── brand/          # Brand logo component
│   │   ├── common/         # Shared UI & motion primitives (Reveal, CinematicVideo, ProductPoster, ProductCard)
│   │   ├── forms/          # Contact & dealer enquiry submission helpers
│   │   ├── home/           # Homepage sections
│   │   ├── layout/         # Navbar, MegaMenu, MobileNav, Footer, PageHero
│   │   ├── product/        # ProductDetail, ProductGallery, ProductStory
│   │   └── ui/             # Reusable UI primitives (Accordion, Button, Dialog, Input, Sheet)
│   ├── config/
│   │   └── site.ts         # SG Stonegold brand identity, analytics IDs, contact details, navigation
│   ├── data/
│   │   ├── articles.ts     # Educational guides & safety notes
│   │   ├── categoryDetails.ts
│   │   ├── homeMedia.ts    # Homepage still & video mappings by product slug
│   │   ├── productPosters.ts
│   │   └── products.ts     # Single source of truth for categories & product catalogue
│   ├── hooks/              # Motion & clip-quality hooks
│   ├── lib/                # Pure helpers (analytics, catalogue filter/sort, clip quality, enquiry, SEO)
│   ├── routes/             # TanStack Router file-based routes
│   ├── test/               # Vitest unit & component tests
│   ├── prerender.tsx       # Build-time route HTML & head metadata renderer
│   ├── router.tsx          # Per-request TanStack Router setup
│   ├── server.ts           # SSR fetch entry with error normalization
│   ├── static.tsx          # Hydrating static client entry with <head> sync
│   └── styles.css          # Tailwind v4 theme tokens & component styles
├── static/                 # Static HTML shell & Apache `.htaccess` rules
├── .env.example            # Environment variable template
├── vite.config.ts          # SSR Vite + TanStack Start + Nitro configuration
└── vite.static.config.ts   # Static SPA Vite configuration
```

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (verified with Node v22.14.0)
- **npm** `>= 10`

### Local Installation

```sh
npm ci
```

Copy `.env.example` to `.env.local` for analytics or verification overrides (`VITE_GTM_ID`, `VITE_GA4_MEASUREMENT_ID`, `VITE_GOOGLE_SITE_VERIFICATION`, `VITE_BING_SITE_VERIFICATION`, `VITE_INDEXNOW_KEY`). Do not commit real `.env` files.

### Development Commands

```sh
npm run dev          # Start the local development server
npm run typecheck    # Run TypeScript type checking
npm run lint         # Run Oxlint checks
npm run test         # Run Vitest test suite
npm run format       # Format codebase with Prettier
```

## Production Builds

### Static Prerendered Build (`dist-static/` — Recommended for Hostinger Nginx)

```sh
npm run build:static
npm run preview:static
```

Generates route-specific HTML under `dist-static/` (`dist-static/<route>/index.html`), `dist-static/404.html`, and validates `dist-static/sitemap.xml` with hashed asset image URLs. See [deploy/nginx-stonegold.conf](deploy/nginx-stonegold.conf) for the standalone Nginx server block (`https://stonegold.in` canonical redirect, `try_files $uri $uri/index.html =404;`, true `404.html`, immutable `/assets/` caching).

### Standard SSR Build (TanStack Start + Nitro `.output/`)

```sh
npm run build
npm run preview
```

## Maintenance Guidelines

- Brand and contact configuration (`+91 72720 89000`, `stonegold9000@gmail.com`, `Nabha, Punjab, India`) lives centrally in `src/config/site.ts`.
- Add or update products and categories only in `src/data/products.ts`; keep unconfirmed fields in `pendingVerification`.
- Do **not** add `"sideEffects": false` to `package.json` — static CSS and client hydration entries depend on side-effect imports.
- Run `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`, and `npm run build:static` before deploying.
