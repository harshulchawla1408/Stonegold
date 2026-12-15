# Stonegold Electricals

Official web application for **Stonegold Electricals** — showcasing FR and Green+ FR-LSH wires and cables, digital voltage stabilizers, GLANZ LED flood lights, and ultra-slim LED downlights.

## Features

- **Cinematic Product Showcase:** Four-scene interactive homepage hero with poster-first video loading, connection/device-aware clip quality (`full`, `lite`, `still`), swipe navigation on mobile, and reduced-motion support.
- **Pinned FR Wire Story:** Scroll-driven engineering breakdown for flagship FR multistrand copper wires with responsive mobile and reduced-motion fallbacks.
- **Interactive Product Range & Bento Grid:** Category highlights and featured product showcases with pointer/scroll-driven visual polish.
- **Searchable Product Catalogue (`/products`):** URL-synchronized search, category filtering, sorting, and mobile filter drawer powered by a pure catalogue engine (`src/lib/catalogue.ts`).
- **Category & Product Detail Pages (`/categories/:categoryId`, `/products/:slug`):** Packaging-verified technical specifications, image galleries with zoom, FAQs, applications, related products, and JSON-LD structured data.
- **Direct WhatsApp Enquiries:** Pre-filled product and general enquiry links configured from `src/config/site.ts`.
- **Dual Build Targets:** Full-stack SSR/Nitro build (`npm run build`) and an optional client-only static SPA build (`npm run build:static`) for shared/static hosting such as Hostinger.

## Technology Stack

- **Framework & Routing:** React 19, TypeScript, TanStack Start, TanStack Router, TanStack Query
- **Build & Tooling:** Vite 8, Nitro, Tailwind CSS v4, Zod
- **UI & Motion:** `motion` (Framer Motion), Radix UI primitives, Lucide React, `class-variance-authority`, `tailwind-merge`
- **Quality & Testing:** Oxlint (with type-aware `oxlint-tsgolint`), Prettier, ESLint, Vitest, Testing Library

## Directory Structure

```text
├── public/                 # Static public files (favicon.png, robots.txt)
├── src/
│   ├── assets/
│   │   ├── brand/          # SG Stonegold logo assets
│   │   ├── home/           # Homepage hero videos (full & lite), posters, and section visuals
│   │   └── products/       # Product packaging & detail photography
│   ├── components/
│   │   ├── brand/          # Brand logo component
│   │   ├── catalogue/      # Catalogue filter controls
│   │   ├── common/         # Shared UI & motion primitives (Reveal, CinematicVideo, ProductCard, etc.)
│   │   ├── home/           # Homepage sections
│   │   ├── layout/         # Navbar, MegaMenu, MobileNav, Footer, PageHero
│   │   ├── product/        # ProductDetail, ProductGallery, ProductStory
│   │   └── ui/             # Reusable UI primitives (Accordion, Button, Dialog, Input, Sheet)
│   ├── config/
│   │   └── site.ts         # Brand identity, navigation links, social & contact details
│   ├── data/
│   │   ├── homeMedia.ts    # Homepage still & video mappings by product slug
│   │   └── products.ts     # Single source of truth for categories & product catalogue
│   ├── hooks/              # Motion & clip-quality hooks
│   ├── lib/                # Pure helpers (catalogue filter/sort, clip quality, enquiry, SEO, error handling)
│   ├── routes/             # TanStack Router file-based routes
│   ├── test/               # Vitest unit & component tests
│   ├── router.tsx          # Per-request TanStack Router setup
│   ├── server.ts           # SSR fetch entry with error normalization
│   ├── start.ts            # TanStack Start middleware setup (error & CSRF middleware)
│   ├── static.tsx          # Client-only static SPA entry
│   └── styles.css          # Tailwind v4 theme tokens & component styles
├── static/                 # Static SPA HTML entry and Apache `.htaccess` rewrite rules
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

Copy `.env.example` to `.env.local` if you need local environment overrides.

### Development Commands

```sh
npm run dev          # Start the local development server
npm run typecheck    # Run TypeScript type checking
npm run lint         # Run Oxlint checks
npm run test         # Run Vitest test suite
npm run format       # Format codebase with Prettier
```

## Production Builds

### Standard SSR Build (TanStack Start + Nitro)

```sh
npm run build
npm run preview
```

### Static SPA Build (Hostinger / Static Hosting)

```sh
npm run build:static
npm run preview:static
```

Outputs a self-contained static bundle in `dist-static/` including `static/.htaccess` for Apache/LiteSpeed deep-link rewrites.

## Environment Variables & Business Configuration

- Copy `.env.example` to `.env` / `.env.local` if deploying with custom environment settings. Do not commit `.env` files.
- **Business Contact Details:** Update `src/config/site.ts` (`contact.phone`, `contact.email`, `contact.address`, `contact.whatsapp`) before publishing contact/dealer forms.
- **Verified Production Domain:** No production domain is hardcoded yet. Once your domain is live:
  1. Set `VITE_SITE_URL` in your deployment environment (and optionally resolve absolute canonical/OG URLs in `src/lib/seo.ts`).
  2. Add a `Sitemap:` directive and `sitemap.xml` in `public/` if desired.

## Asset Management

- Brand and product photography live under `src/assets/brand/` and `src/assets/products/` and are imported directly in TypeScript so Vite bundles and hashes them cleanly.
- Homepage hero clips provide both standard (`*.mp4`) and lightweight (`*-lite.mp4`) variants alongside poster images (`*.jpg`) mapped in `src/data/homeMedia.ts`.
- Product data and specifications live exclusively in `src/data/products.ts`. Unconfirmed fields remain in `pendingVerification` and are never rendered on the site.

## Deployment

- **Static Hosts (Hostinger, Netlify, Cloudflare Pages, Vercel Static, S3/Nginx):**
  - Run `npm run build:static` and deploy the contents of `dist-static/`.
  - On Apache/LiteSpeed (Hostinger), ensure `.htaccess` inside `dist-static/` is uploaded to `public_html/` so deep links (e.g., `/products/fr-multistrand-wire`) fall back to `index.html`.
  - On Nginx, configure `try_files $uri $uri/ /index.html;`.
  - On Netlify/Cloudflare Pages, add a SPA redirect rule (`/* /index.html 200`).
- **Node / Edge SSR Hosts (Vercel, Cloudflare Workers, Node VPS):**
  - Run `npm run build` and deploy the Nitro output in `.output/` (or adjust Nitro's preset in `vite.config.ts` to match your target platform such as `node-server`, `vercel`, or `cloudflare-module`).

## Maintenance Guidelines

- Add or update products and categories only in `src/data/products.ts`.
- Run `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` before any deployment.
