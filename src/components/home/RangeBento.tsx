import { Link } from "@tanstack/react-router";
import { useRef, useState, type PointerEvent } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import type { CategoryId } from "@/data/products";
import { downlightStill, showcaseMedia } from "@/data/homeMedia";
import { useTouchMotion } from "@/hooks/use-enhanced-motion";
import { cn } from "@/lib/utils";

interface Tile {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  span: string;
  large?: boolean;
  videoSlug?: string;
  target: { category: CategoryId } | { product: string };
}

const still = (slug: string) => showcaseMedia[slug]?.still ?? downlightStill;

const tiles: Tile[] = [
  {
    eyebrow: "Core range",
    title: "FR Wires & Cables",
    text: "Flame retardant, 1100 V PVC insulated multistrand copper wire with triple layer protection.",
    image: still("fr-multistrand-wire"),
    alt: "Red FR wire coil with copper strands",
    span: "lg:col-span-7 lg:row-span-2",
    large: true,
    videoSlug: "fr-multistrand-wire",
    target: { category: "fr-wires-cables" },
  },
  {
    eyebrow: "FR-LSH",
    title: "Green+ Series",
    videoSlug: "green-fr-lsh-wire",
    text: "Flame retardant, low smoke halogen wire for safer homes.",
    image: still("green-fr-lsh-wire"),
    alt: "Green FR-LSH wire coil with copper strands",
    span: "lg:col-span-5",
    target: { product: "green-fr-lsh-wire" },
  },
  {
    eyebrow: "Power protection",
    title: "Digital Voltage Stabilizers",
    videoSlug: "digital-voltage-stabilizer",
    text: "Microcontrolled protection for inverter and regular AC.",
    image: still("digital-voltage-stabilizer"),
    alt: "Digital voltage stabilizer",
    span: "lg:col-span-5",
    target: { category: "voltage-stabilizers" },
  },
  {
    eyebrow: "Outdoor lighting",
    title: "GLANZ LED Flood Lights",
    videoSlug: "glanz-flood-light-50w",
    text: "Super bright, IP66 proof die-cast flood lighting.",
    image: still("glanz-flood-light-50w"),
    alt: "LED flood light in the rain",
    span: "lg:col-span-5",
    target: { product: "glanz-flood-light-50w" },
  },
  {
    eyebrow: "Indoor lighting",
    title: "Ultra Slim Downlights",
    text: "Clean, low-profile light for modern ceilings.",
    image: downlightStill,
    alt: "Ultra slim round LED downlight",
    span: "lg:col-span-7",
    target: { category: "ultra-slim-downlights" },
  },
];

const tileClass = "group relative isolate flex h-full min-h-72 flex-col justify-end overflow-hidden bg-carbon p-6 text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-8";

/** Moves the tile's soft light to the pointer. Mouse only, so touch scrolling is untouched. */
function trackLight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

function TileBody({ tile, index, focused }: { tile: Tile; index: number; focused: boolean }) {
  const [hovered, setActive] = useState(false);
  const active = hovered || focused;
  const media = tile.videoSlug ? showcaseMedia[tile.videoSlug] : undefined;
  const start = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) setActive(true);
  };
  return (
    <>
      <div className="absolute inset-0 -z-20" onPointerEnter={start} onPointerLeave={() => setActive(false)}>
        {media ? <CinematicVideo media={media} active={active} className="object-right transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.06] motion-safe:group-data-[active=true]:scale-[1.06]" /> : (
          <img
            src={tile.image}
            alt={tile.alt}
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 size-full object-cover object-right transition duration-1000 ease-out motion-safe:group-hover:scale-[1.06] motion-safe:group-data-[active=true]:scale-[1.06]"
          />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-carbon via-carbon/45 to-transparent" />
      <div className="tile-spot pointer-events-none absolute inset-0 -z-10" />
      <p className="pointer-events-none absolute left-6 top-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-silver sm:left-8 sm:top-8">
        <span className="font-display text-copper">0{index + 1}</span>
        <span className="block h-px w-6 bg-primary-foreground/30" />
        {tile.eyebrow}
      </p>
      <span className="pointer-events-none absolute right-6 top-5 flex size-11 items-center justify-center overflow-hidden border border-primary-foreground/25 transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-data-[active=true]:border-primary group-data-[active=true]:bg-primary sm:right-8 sm:top-7">
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
      <h3 className={cn("display-heading pointer-events-none font-extrabold", tile.large ? "text-4xl sm:text-6xl" : "text-2xl sm:text-4xl")}>{tile.title}</h3>
      <p className="tile-desc pointer-events-none mt-3 max-w-md text-sm leading-relaxed text-silver">{tile.text}</p>
      <span className="mt-5 block h-px w-12 bg-primary transition-all duration-700 group-hover:w-full group-data-[active=true]:w-full" />
    </>
  );
}

function BentoTile({ tile, index }: { tile: Tile; index: number }) {
  // Touch screens have no hover, so the tile crossing the middle of the screen takes the hover state.
  const ref = useRef<HTMLAnchorElement>(null);
  const centred = useInView(ref, { margin: "-50% 0px -50% 0px" });
  const focused = useTouchMotion() && centred;
  if ("category" in tile.target) {
    return (
      <Link ref={ref} data-active={focused} to="/categories/$categoryId" params={{ categoryId: tile.target.category }} className={tileClass} onPointerMove={trackLight}>
        <TileBody tile={tile} index={index} focused={focused} />
      </Link>
    );
  }
  return (
    <Link ref={ref} data-active={focused} to="/products/$slug" params={{ slug: tile.target.product }} className={tileClass} onPointerMove={trackLight}>
      <TileBody tile={tile} index={index} focused={focused} />
    </Link>
  );
}

export function RangeBento() {
  return (
    <section id="range" className="premium-surface grid-texture border-t border-primary/30 py-20 sm:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-muted-foreground">The range</p>
            <h2 className="display-heading mt-6 text-5xl font-extrabold sm:text-7xl lg:text-8xl"><RevealText text="One brand. Every connection." /></h2>
          </div>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:ml-auto">Wires and cables at the core, with power protection and lighting built around them.</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-3 lg:mt-16 lg:auto-rows-[300px] lg:grid-cols-12">
          {tiles.map((tile, i) => (
            <Reveal key={tile.title} variant={i % 2 === 0 ? "mask" : "wipe"} delay={(i % 3) * 0.1} className={cn(tile.span, tile.large && "min-h-[28rem]")}>
              <BentoTile tile={tile} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
