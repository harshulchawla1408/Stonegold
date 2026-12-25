import type { CSSProperties } from "react";
import type { PosterAsset } from "@/data/productPosters";
import { cn } from "@/lib/utils";

type Variant = "thumb" | "card" | "display" | "full";

interface ProductPosterProps {
  poster: PosterAsset;
  alt: string;
  variant?: Variant;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

const sizeMap: Record<Variant, string> = {
  thumb: "(max-width: 640px) 25vw, 120px",
  card: "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px",
  display: "(max-width: 1024px) 94vw, 620px",
  full: "95vw",
};

/**
 * Renders a 4:5 Stonegold portrait poster uncropped with WebP srcSet optimization.
 * Fullscreen views load the original 1122x1402 PNG; smaller slots load right-sized WebPs.
 */
export function ProductPoster({
  poster,
  alt,
  variant = "card",
  priority = false,
  className,
  style,
}: ProductPosterProps) {
  const srcSet = `${poster.w320} 320w, ${poster.w640} 640w, ${poster.w960} 960w`;
  const fallback =
    variant === "thumb" ? poster.w320 : variant === "card" ? poster.w640 : poster.original;

  return (
    <picture className="block size-full">
      {variant !== "full" && <source type="image/webp" srcSet={srcSet} sizes={sizeMap[variant]} />}
      <img
        src={fallback}
        alt={alt}
        width={poster.width}
        height={poster.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        style={style}
        className={cn("size-full object-contain", className)}
      />
    </picture>
  );
}
