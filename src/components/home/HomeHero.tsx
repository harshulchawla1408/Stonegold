import { useEffect, useRef, useState, type TouchEvent } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/common/Container";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Magnetic } from "@/components/common/Magnetic";
import { Button } from "@/components/ui/button";
import { showcaseMedia } from "@/data/homeMedia";
import { cn } from "@/lib/utils";

const SLIDE_SECONDS = 10;

type SceneLayout = "center" | "low" | "top" | "wide";

interface Scene {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  note: string;
  lines: string[];
  description: string;
  cta: string;
  /** Each product gets its own composition on large screens. */
  layout: SceneLayout;
  accent: string;
  ghost: string;
}

const slides: Scene[] = [
  { slug: "fr-multistrand-wire", name: "FR Multistrand Wire", shortName: "FR Wire", eyebrow: "Stonegold Electricals · Wires & Cables", note: "Flame retardant · 1100 V", lines: ["Powering", "Tomorrow.", "Today."], description: "Wires and cables at the heart of every connection. Discover our flagship FR multistrand copper wire.", cta: "Explore FR Wire", layout: "center", accent: "accent-red", ghost: "FR" },
  { slug: "green-fr-lsh-wire", name: "Green+ FR-LSH Wire", shortName: "Green+", eyebrow: "Green+ Series · FR-LSH", note: "Low smoke halogen", lines: ["Copper.", "Protection.", "Green+."], description: "The Green+ Series. Multistrand copper meets flame retardant, low smoke halogen insulation.", cta: "Discover Green+", layout: "low", accent: "accent-green", ghost: "LSH" },
  { slug: "digital-voltage-stabilizer", name: "Digital Voltage Stabilizer", shortName: "Stabilizer", eyebrow: "Power Protection", note: "For inverter & regular AC", lines: ["Power.", "Protected."], description: "Digital voltage stabilization, specially designed for inverter and regular air conditioners.", cta: "Explore Stabilizer", layout: "top", accent: "accent-silver", ghost: "AC" },
  { slug: "glanz-flood-light-50w", name: "GLANZ Flood Light", shortName: "GLANZ", eyebrow: "GLANZ · Outdoor Lighting", note: "IP66 proof · 50 W", lines: ["Brilliance.", "Beyond", "Boundaries."], description: "Meet the GLANZ 50W LED Flood Light. A focused expression of Stonegold outdoor lighting.", cta: "Explore GLANZ", layout: "wide", accent: "accent-white", ghost: "50W" },
];

const copyLayout: Record<SceneLayout, string> = {
  center: "lg:justify-center",
  low: "lg:justify-end",
  top: "lg:justify-start lg:pt-20",
  wide: "lg:justify-end",
};

const ghostLayout: Record<SceneLayout, string> = {
  center: "top-[13%] lg:top-auto lg:bottom-[20%] -left-[1vw]",
  low: "top-[13%] lg:top-[14%] -left-[1vw]",
  top: "top-[13%] lg:top-auto lg:bottom-[16%] -left-[1vw]",
  wide: "top-[13%] lg:top-[16%] -left-[1vw]",
};

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });
  const [visible, setVisible] = useState(true);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motionQuery.matches);
    const visibility = () => setVisible(!document.hidden);
    update();
    motionQuery.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      motionQuery.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || !visible) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [playing, index, inView, visible]);

  // Phones: swipe sideways across the showcase to change product.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    setIndex((i) => (i + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
  };

  const current = slides[index] ?? slides[0];
  if (!current) return null;
  const wide = current.layout === "wide";

  return (
    <section ref={section} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-label="Stonegold product showcase" className={cn("cinematic-hero relative isolate flex flex-col overflow-hidden bg-carbon pt-18 text-primary-foreground", current.accent)}>
      <div className="absolute inset-0 -z-10">
        {slides.map((slide, i) => {
          const media = showcaseMedia[slide.slug];
          if (!media) return null;
          const active = i === index;
          return (
            <motion.div
              key={slide.slug}
              aria-hidden={!active}
              data-active={active}
              className="hero-slide absolute inset-0"
              initial={{ scale: 1.02 }}
              animate={{ scale: active ? 1.09 : 1.02 }}
              transition={active ? { duration: 12, ease: "linear" } : { duration: 0, delay: 1.4 }}
            >
              <CinematicVideo media={media} active={active && playing} prepare={playing && i === (index + 1) % slides.length && inView} priority={i === 0} className="object-[80%_50%] lg:object-center" />
            </motion.div>
          );
        })}
        <div className="scene-glow absolute inset-0 transition-opacity duration-1000" />
        <div className="cinematic-shade absolute inset-0" />
        <div className="grid-texture fade-right absolute inset-0 hidden lg:block" />
        <p key={current.ghost} aria-hidden="true" className={cn("ghost-word scene-support pointer-events-none absolute select-none font-display font-extrabold", ghostLayout[current.layout])}>{current.ghost}</p>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-silver [writing-mode:vertical-rl]">Scroll</span>
        <span className="scroll-cue block h-16 w-px bg-primary-foreground/20" />
      </div>

      <Container className="flex flex-1 flex-col">
        <div key={index} className={cn("flex flex-1 flex-col justify-end pb-6 pt-[clamp(5rem,16svh,10rem)] sm:pb-8 sm:pt-56 lg:pb-12 lg:pt-10", copyLayout[current.layout])}>
          <p className="eyebrow scene-support text-silver">{current.eyebrow}</p>
          <h1 data-layout={current.layout} className={cn("cinematic-title mt-5 font-extrabold", wide && "lg:flex lg:flex-wrap lg:gap-x-[0.24em]")}>
            {current.lines.map((line, i) => (
              <span key={line} className="scene-mask">
                <span className={cn("scene-line block", i === current.lines.length - 1 && "scene-accent-text")} style={{ animationDelay: `${i * 110}ms` }}>{line}</span>
              </span>
            ))}
          </h1>
          <div className={cn("mt-6", wide && "lg:flex lg:items-end lg:justify-between lg:gap-12")}>
            <p className="scene-support max-w-[27rem] text-sm leading-relaxed text-silver sm:text-base">{current.description}</p>
            <div className={cn("scene-support hero-actions mt-6 grid gap-3 sm:mt-7 sm:flex sm:flex-wrap", wide && "lg:mt-0 lg:shrink-0")}>
              <Magnetic><Button asChild variant="brand" size="lg"><Link to="/products/$slug" params={{ slug: current.slug }}>{current.cta} <ArrowUpRight /></Link></Button></Magnetic>
              <Magnetic><Button asChild variant="inverseOutline" size="lg"><Link to="/become-a-dealer">Become a Dealer <ArrowRight /></Link></Button></Magnetic>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pb-5">
          <Link to="/products/$slug" params={{ slug: current.slug }} className="group inline-flex min-w-0 items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-silver transition-colors hover:text-primary-foreground">
            <span className="whitespace-nowrap text-copper">0{index + 1} / 0{slides.length}</span>
            <span className="hidden truncate sm:inline">{current.note}</span>
            <span className="whitespace-nowrap sm:hidden">View product</span>
            <ArrowUpRight className="size-4 shrink-0 text-primary transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/products" className="link-underline hidden text-xs font-semibold text-silver hover:text-primary-foreground sm:inline-flex">Explore Products <ArrowUpRight className="ml-2 size-4" /></Link>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="hairline-dark inline-flex shrink-0 cursor-pointer items-center gap-2 min-h-11 border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-silver transition-colors hover:border-primary-foreground hover:text-primary-foreground"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              <span>{playing ? "Pause" : "Play"}<span className="sr-only sm:not-sr-only"> showcase</span></span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-x-3 md:gap-x-6">
          {slides.map((slide, i) => (
            <button
              key={slide.slug}
              type="button"
              aria-current={i === index}
              aria-label={slide.name}
              onClick={() => { setIndex(i); }}
              className={cn("group relative min-h-14 cursor-pointer pb-4 pt-3 text-left transition-colors duration-300 md:pb-7", i === index ? "text-primary-foreground" : "text-primary-foreground/45 hover:text-primary-foreground")}
            >
              <span className="absolute inset-x-0 top-0 h-0.5 bg-primary-foreground/20" />
              {i === index && (
                <span
                  key={`${index}-${playing ? "on" : "off"}`}
                  className={cn("absolute inset-x-0 top-0 h-0.5 bg-primary", playing && "hero-progress")}
                  style={playing ? { animationDuration: `${SLIDE_SECONDS}s`, animationPlayState: inView && visible ? "running" : "paused" } : undefined}
                />
              )}
              <span className="block font-display text-[11px] font-semibold text-copper">0{i + 1}</span>
              <span className="mt-1 block font-display text-[10px] font-semibold sm:hidden">{slide.shortName}</span>
              <span className="mt-1 hidden font-display text-sm font-bold sm:block lg:text-base">{slide.name}</span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
