## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.mjs`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Project structure
- Brand/contact/nav config lives in src/config/site.ts; product + category data in src/data/products.ts — add products there, not in components. Why: single source for menus, pages and future CMS swap.
- Brand and product media are local imports under src/assets/{brand,products}; the SG logo is cropped from original packaging and must never be redrawn. Why: retains the original identity and supports standalone hosting.
- Shared layout (Navbar, MegaMenu, MobileNav, Footer, PageHero) is in src/components/layout; generic pieces in src/components/common. Every page uses pageHead() from src/lib/seo.ts.
- Routing is TanStack Router (fixed by the stack), not react-router-dom.
- The optional static target uses static/index.html, src/static.tsx and vite.static.config.ts; regular Vite configuration stays unchanged — allows an independent static client bundle alongside SSR.
- Homepage sections live in src/components/home (one file per section, composed in src/routes/index.tsx); cinematic stills and looping clips sit in src/assets/home and are mapped to product slugs in src/data/homeMedia.ts. Why: keeps the route thin and lets media be swapped without touching sections.
- Scroll reveals use the shared Reveal component (motion/react) inside a MotionConfig reducedMotion="user"; the hero text never depends on JS to become visible. Why: consistent motion and safe first paint.
- Homepage background clips use CinematicVideo with poster-first loading, viewport/visibility pausing and exclusive playback; preserve existing video files. Why: one moving product at a time without wasting offscreen playback.
- Product pages are one template (src/components/product/ProductDetail.tsx) driven by src/data/products.ts; never hardcode a per-product component. Unconfirmed details go in each product's `pendingVerification` (never rendered) and `verifiedPackaging: false` marks an illustrative image. Why: only packaging-verified claims are published.
- Catalogue search/filter/sort logic is pure in src/lib/catalogue.ts (tested in src/test/catalogue.test.ts) and its state lives in the /products URL search params; enquiry links come from src/lib/enquiry.ts. Why: shareable filters and one place to change rules.
- Shared motion lives in src/components/common: Reveal (variants up/left/mask/wipe), RevealText (word-mask headings), Magnetic (primary CTAs only), CableLine and CinematicVideo. Hooks in src/hooks/use-enhanced-motion.ts gate it: useEnhancedMotion for pointer effects, useScrollScenes for pinned/parallax scenes on any screen tall enough (phones included), useCompactLayout for their phone composition, useTouchMotion for scroll-driven stand-ins for hover; a still layout is the default render. Why: phones get the desktop motion, reduced-motion visitors and SSR get stills.
- On phones, scroll-driven motion over video animates transform and opacity only (no clip-path, blend modes or backdrop blur). Why: those repaint every frame and stutter on slower phones.
- Each showcase clip has a smaller `videoLite` file; src/lib/clip-quality.ts picks full/lite/still (tested) and CinematicVideo attaches no clip until the page has loaded. Why: posters paint first and phones download about half the data.
- Clip-path reveals observe an unclipped wrapper, never the clipped element itself. Why: a fully clipped element is not reported as in view on phones, so content stayed hidden.
- MobileNav keeps its close control and quote footer outside the scrolling link list; phone hero controls have visible short product labels and full-width CTAs. Why: touch navigation remains reachable on short screens without removing motion.

- Pinned story compositions remount at the compact breakpoint and use zero-minimum grid tracks. Why: scroll transforms must use the current timing ranges and text must never expand the phone viewport.
- Header and footer use the shared Logo with the cleaned original-lettering asset; preserve its silhouettes. Why: brand red/white stays consistent without redrawing SG.

- Apply premium-surface tokens only to selected homepage sections and product/category pages; keep packaging-stage light. Why: carbon/red styling remains scoped and original artwork stays readable.
