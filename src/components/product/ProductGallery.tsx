import { useState, type MouseEvent } from "react";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ImageKind, ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

const kindLabel: Record<ImageKind, string> = {
  packaging: "Original packaging",
  detail: "Packaging detail",
  illustrative: "Illustrative visual",
};

/** Large image with hover zoom, click-to-enlarge and thumbnails. */
export function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);
  const [open, setOpen] = useState(false);
  const active = images[index] ?? images[0];
  if (!active) return null;

  const fit = active.kind === "illustrative" ? "object-cover" : "object-contain";
  const track = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <button
        type="button"
        aria-label={`Enlarge image: ${active.alt}`}
        onClick={() => setOpen(true)}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={track}
        className="group relative block aspect-square w-full cursor-zoom-in packaging-stage overflow-hidden border"
      >
        <img
          src={active.src}
          alt={active.alt}
          fetchPriority="high"
          className={cn("h-full w-full transition-transform duration-200 ease-out", fit, active.kind !== "illustrative" && "p-4 sm:p-8")}
          style={{ transformOrigin: origin, transform: zoomed ? "scale(2)" : "scale(1)" }}
        />
        <span className="pointer-events-none absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{kindLabel[active.kind]}</span>
        <span className="pointer-events-none absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 text-foreground transition-colors group-hover:text-primary"><Expand className="size-4" /></span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3" aria-label={`${title} images`}>
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Show image ${i + 1}: ${image.alt}`}
                aria-pressed={i === index}
                onClick={() => { setIndex(i); setZoomed(false); }}
                className={cn("block aspect-square w-full packaging-stage overflow-hidden border transition", i === index ? "border-primary ring-1 ring-primary" : "opacity-70 hover:opacity-100")}
              >
                <img src={image.src} alt="" loading="lazy" className={cn("h-full w-full", image.kind === "illustrative" ? "object-cover" : "object-contain p-1.5")} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="premium-surface max-w-4xl p-4 sm:p-6">
          <DialogTitle className="pr-8 text-base">{title}</DialogTitle>
          <DialogDescription>{kindLabel[active.kind]}</DialogDescription>
          <img src={active.src} alt={active.alt} className="max-h-[75vh] w-full object-contain" />
        </DialogContent>
      </Dialog>
    </div>
  );
}
