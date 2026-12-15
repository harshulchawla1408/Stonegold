import { useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import copperMacro from "@/assets/home/copper-macro.jpg";
import frPackaging from "@/assets/products/fr-wire-cutout.png";
import greenPackaging from "@/assets/products/green-fr-lsh-wire.jpg";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { Button } from "@/components/ui/button";
import { showcaseMedia } from "@/data/homeMedia";
import { useCompactLayout, useScrollScenes } from "@/hooks/use-enhanced-motion";

const features = [
  { label: "Protection", value: "Triple layer" },
  { label: "Insulation", value: "Flame retardant PVC" },
  { label: "Conductor", value: "Multistrand copper" },
  { label: "Voltage grade", value: "1100 V" },
  { label: "Certification", value: "ISI marked · IS 694" },
];

const headline = "Copper at the core. Protection in every layer.";
const intro = "Our flagship FR wire wraps a multistrand copper conductor in flame retardant PVC insulation, made for the wiring that sits behind every wall.";

function ExploreButton() {
  return (
    <Magnetic>
      <Button asChild variant="brand" size="lg">
        <Link to="/products/$slug" params={{ slug: "fr-multistrand-wire" }}>Explore FR Wire <ArrowUpRight /></Link>
      </Button>
    </Magnetic>
  );
}

/** One beat of the pinned sequence: fades and rises as the scroll passes its range, and can leave again. */
function StoryStep({ progress, from, to, leave, className, children }: { progress: MotionValue<number>; from: number; to: number; leave?: [number, number]; className?: string; children: ReactNode }) {
  const stops = leave ? [from, to, leave[0], leave[1]] : [from, to];
  const opacity = useTransform(progress, stops, leave ? [0, 1, 1, 0] : [0, 1]);
  const y = useTransform(progress, stops, leave ? [30, 0, 0, -30] : [30, 0]);
  return <motion.div style={{ opacity, y }} className={className}>{children}</motion.div>;
}

/** A pinned sequence driven by the scroll position. Phones get the same scene in two beats so it fits one screen. */
function ScrollStory({ compact }: { compact: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const media = showcaseMedia["fr-multistrand-wire"];
  const onStage = useInView(stage, { amount: 0.6 });
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.22], ["inset(15% 13% 15% 13%)", "inset(0% 0% 0% 0%)"]);
  // Phones open the frame with a transform instead of a clip: the same move, without repainting the video.
  const frame = useTransform(scrollYProgress, [0, 0.22], [0.78, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
  const shade = useTransform(scrollYProgress, [0.18, 0.4], [0, 1]);
  const statementOpacity = useTransform(scrollYProgress, [0.12, 0.24], [1, 0]);
  const statementY = useTransform(scrollYProgress, [0, 0.24], [0, -70]);
  // The first beat leaves on phones to make room for the feature list.
  const leave: [number, number] | undefined = compact ? [0.5, 0.58] : undefined;
  const rows = compact ? { start: 0.6, step: 0.045 } : { start: 0.44, step: 0.07 };

  return (
    <div ref={track} data-testid="wire-story-track" className="relative h-[300svh] lg:h-[280vh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={compact ? { scale: frame } : { clipPath }} className="absolute inset-0 overflow-hidden will-change-transform">
          <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
            {media && <CinematicVideo media={media} active={onStage} className="object-[72%_50%] lg:object-center" />}
          </motion.div>
          <motion.div style={{ opacity: shade }} className="story-shade absolute inset-0" />
        </motion.div>

        <motion.p aria-hidden="true" style={{ opacity: statementOpacity, y: statementY }} className="story-statement pointer-events-none absolute inset-x-0 bottom-[14%] px-6 text-center font-display font-extrabold lg:bottom-[9%] lg:px-8">
          Copper at the core.
        </motion.p>

        <Container className="relative flex h-full items-end lg:items-center">
          <div className="grid min-w-0 w-full grid-cols-[minmax(0,1fr)] pb-10 lg:block lg:w-[min(31rem,44%)] lg:pb-0 lg:pt-16">
            <div className="min-w-0 col-start-1 row-start-1 self-end">
              <StoryStep progress={scrollYProgress} from={0.24} to={0.32} {...(leave ? { leave } : {})}><p className="eyebrow text-silver">Flagship · FR Series</p></StoryStep>
              <StoryStep progress={scrollYProgress} from={0.27} to={0.37} {...(leave ? { leave } : {})}><h2 className="wire-story-title display-heading mt-6 text-5xl font-extrabold xl:text-6xl">{headline}</h2></StoryStep>
              <StoryStep progress={scrollYProgress} from={0.33} to={0.43} {...(leave ? { leave } : {})}><p className="mt-5 text-base leading-relaxed text-silver">{intro}</p></StoryStep>
            </div>
            <div className="min-w-0 col-start-1 row-start-1 self-end">
              <dl className="lg:mt-7">
                {features.map((feature, i) => (
                  <StoryStep key={feature.label} progress={scrollYProgress} from={rows.start + i * rows.step} to={rows.start + 0.08 + i * rows.step} className="hairline-dark grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-baseline gap-3 border-t py-3 lg:flex lg:justify-between lg:gap-6">
                    <dt className="text-xs uppercase tracking-[0.16em] text-silver">{feature.label}</dt>
                    <dd className="min-w-0 text-right font-display text-sm font-semibold sm:text-base">{feature.value}</dd>
                  </StoryStep>
                ))}
              </dl>
              <StoryStep progress={scrollYProgress} from={0.84} to={0.92} className="mt-7 lg:mt-8"><ExploreButton /></StoryStep>
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="absolute right-3 top-1/2 h-28 w-px -translate-y-1/2 bg-primary-foreground/15 lg:right-8 lg:h-44">
          <motion.span style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-primary" />
        </div>
      </div>
    </div>
  );
}

/** Reduced motion and very short screens: the same story as a still editorial layout. */
function StillStory() {
  return (
    <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10">
      <Reveal variant="mask" className="lg:col-span-7">
        <img src={copperMacro} alt="Macro view of multistrand copper conductor" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
        <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-silver">FR Multistrand Wire</p>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5">
        <p className="eyebrow text-silver">Flagship · FR Series</p>
        <h2 className="display-heading mt-6 text-4xl font-extrabold sm:text-5xl"><RevealText text={headline} /></h2>
        <p className="mt-5 text-base leading-relaxed text-silver">{intro}</p>
        <dl className="mt-8">
          {features.map((feature) => (
            <div key={feature.label} className="hairline-dark flex items-baseline justify-between gap-6 border-t py-3.5 last:border-b">
              <dt className="text-xs uppercase tracking-[0.16em] text-silver">{feature.label}</dt>
              <dd className="text-right font-display text-sm font-semibold sm:text-base">{feature.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-9"><ExploreButton /></div>
      </Reveal>
    </Container>
  );
}

const packs = [
  { slug: "fr-multistrand-wire", series: "FR Series", accent: "text-primary", title: "The original red pack.", text: "FR multistrand copper wire, 1100 V PVC insulated and ISI marked.", cta: "Explore FR Wire", image: frPackaging, alt: "Original Stonegold FR Multistrand Wire packaging with red wire coil" },
  { slug: "green-fr-lsh-wire", series: "Green+ Series", accent: "text-green-plus", title: "The same copper. Lower smoke.", text: "FR-LSH insulation is flame retardant with low smoke and reduced halogen, rated 1100 V.", cta: "Discover Green+", image: greenPackaging, alt: "Original Stonegold Green+ Series FR-LSH wire packaging" },
];

export function FlagshipStory() {
  const scenes = useScrollScenes();
  const compact = useCompactLayout();
  return (
    <section className="bg-carbon text-primary-foreground">
      {scenes ? <ScrollStory key={compact ? "compact" : "wide"} compact={compact} /> : <StillStory />}

      <div className="strand-texture hairline-dark border-t">
        <Container className="py-16 sm:py-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <p className="eyebrow text-silver">On the shelf</p>
            <p className="max-w-sm text-sm leading-relaxed text-silver">The packs to look for at your dealer, shown exactly as they are sold.</p>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
            {packs.map((pack, i) => (
              <Reveal key={pack.slug} variant="wipe" delay={i * 0.12}>
                <Link to="/products/$slug" params={{ slug: pack.slug }} className="group grid grid-cols-1 min-[400px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-6 sm:gap-8">
                  <span className="block aspect-square max-w-64 overflow-hidden bg-background min-[400px]:max-w-none">
                    <img src={pack.image} alt={pack.alt} loading="lazy" width={1024} height={1024} className="size-full object-contain p-3 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[11px] font-semibold uppercase tracking-[0.22em] ${pack.accent}`}>{pack.series}</span>
                    <span className="mt-2 block font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{pack.title}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-silver">{pack.text}</span>
                    <span className="mt-5 inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-semibold">
                      {pack.cta} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
