import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProductImage } from "@/data/products";
import { trackProductGalleryView, trackProductImageZoom } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * 4:5 portrait product gallery: crossfades, hover zoom, prev/next controls,
 * keyboard arrows, mobile swipe, 3 interactive thumbnails, and full-res PNG fullscreen modal.
 */
export function ProductGallery({
  images,
  title,
  productId,
  productSlug,
}: {
  images: ProductImage[];
  title: string;
  productId?: string;
  productSlug?: string;
}) {
  const [index, setIndex] = useState(0);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);
  const [open, setOpen] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const hoverZoomTracked = useRef<Set<number>>(new Set());

  const count = images.length;
  const active = images[index] ?? images[0];

  const notifySlide = useCallback(
    (nextIdx: number) => {
      const target = images[nextIdx];
      if (!target || !productSlug) return;
      trackProductGalleryView({
        item_id: productId ?? productSlug,
        item_name: title,
        product_slug: productSlug,
        image_kind: target.kind,
        image_index: nextIdx + 1,
      });
    },
    [images, productId, productSlug, title],
  );

  const openFullscreen = useCallback(() => {
    setOpen(true);
    if (productSlug) {
      trackProductImageZoom({
        item_id: productId ?? productSlug,
        item_name: title,
        product_slug: productSlug,
        zoom_mode: "fullscreen",
        image_index: index + 1,
      });
    }
  }, [index, productId, productSlug, title]);

  const prev = useCallback(() => {
    setZoomed(false);
    setIndex((i) => {
      const nextIdx = (i - 1 + count) % count;
      notifySlide(nextIdx);
      return nextIdx;
    });
  }, [count, notifySlide]);

  const next = useCallback(() => {
    setZoomed(false);
    setIndex((i) => {
      const nextIdx = (i + 1) % count;
      notifySlide(nextIdx);
      return nextIdx;
    });
  }, [count, notifySlide]);

  useEffect(() => {
    if (!open || count <= 1) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count, prev, next]);

  if (!active) return null;

  const track = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const t = event.touches[0];
    touchStart.current = t ? { x: t.clientX, y: t.clientY } : null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    const t = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !t || count <= 1) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    if (dx < 0) next();
    else prev();
  };

  const onStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  return (
    <div onKeyDown={onStageKeyDown}>
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-carbon"
      >
        <button
          type="button"
          aria-label={`Enlarge image: ${active.alt}`}
          onClick={openFullscreen}
          onMouseEnter={() => {
            setZoomed(true);
            if (productSlug && !hoverZoomTracked.current.has(index)) {
              hoverZoomTracked.current.add(index);
              trackProductImageZoom({
                item_id: productId ?? productSlug,
                item_name: title,
                product_slug: productSlug,
                zoom_mode: "hover",
                image_index: index + 1,
              });
            }
          }}
          onMouseLeave={() => setZoomed(false)}
          onMouseMove={track}
          className="group relative block size-full cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.poster.original}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.45 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="size-full p-1 sm:p-2"
            >
              <ProductPoster
                poster={active.poster}
                alt={active.alt}
                variant="display"
                priority={index === 0}
                className="transition-transform duration-200 ease-out"
                style={{ transformOrigin: origin, transform: zoomed ? "scale(1.85)" : "scale(1)" }}
              />
            </motion.div>
          </AnimatePresence>
        </button>

        <button
          type="button"
          aria-label="Open fullscreen view"
          onClick={openFullscreen}
          className="absolute right-3 top-3 grid size-9 cursor-pointer place-items-center bg-carbon/85 text-primary-foreground ring-1 ring-white/20 transition-colors hover:bg-primary"
        >
          <Expand className="size-4" />
        </button>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={prev}
              className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center bg-carbon/80 text-primary-foreground ring-1 ring-white/20 transition-colors hover:bg-primary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={next}
              className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center bg-carbon/80 text-primary-foreground ring-1 ring-white/20 transition-colors hover:bg-primary"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-3" aria-label={`${title} gallery thumbnails`}>
          {images.map((image, i) => {
            const isCurrent = i === index;
            return (
              <li key={image.poster.original}>
                <button
                  type="button"
                  aria-label={`View poster ${i + 1}: ${image.alt}`}
                  aria-pressed={isCurrent}
                  onClick={() => {
                    setIndex(i);
                    setZoomed(false);
                    notifySlide(i);
                  }}
                  className={cn(
                    "relative block aspect-[4/5] w-full cursor-pointer overflow-hidden border bg-carbon p-1 transition",
                    isCurrent
                      ? "border-primary ring-2 ring-primary"
                      : "border-border opacity-70 hover:opacity-100",
                  )}
                >
                  <ProductPoster poster={image.poster} alt="" variant="thumb" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="premium-surface max-w-3xl p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4 pr-8">
            <div>
              <DialogTitle className="text-base">{title}</DialogTitle>
              <DialogDescription className="text-xs">
                Poster {index + 1} of {count} · Full resolution
              </DialogDescription>
            </div>
            {count > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous fullscreen poster"
                  onClick={prev}
                  className="grid size-9 cursor-pointer place-items-center border border-border bg-carbon text-primary-foreground hover:border-primary"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next fullscreen poster"
                  onClick={next}
                  className="grid size-9 cursor-pointer place-items-center border border-border bg-carbon text-primary-foreground hover:border-primary"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}
          </div>
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="mx-auto aspect-[4/5] max-h-[78vh] w-full max-w-[62vh] overflow-hidden bg-carbon"
          >
            <ProductPoster poster={active.poster} alt={active.alt} variant="full" priority />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
