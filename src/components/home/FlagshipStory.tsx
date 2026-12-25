import { useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { Button } from "@/components/ui/button";
import { showcaseMedia } from "@/data/homeMedia";
import { productPosters } from "@/data/productPosters";
import { useCompactLayout, useScrollScenes } from "@/hooks/use-enhanced-motion";

const features = [
  { label: "Protection", value: "Triple layer" },
  { label: "Insulation", value: "Flame-retardant PVC" },
  { label: "Conductor", value: "Multistrand copper" },
  { label: "Construction", value: "Single core" },
  { label: "Voltage grade", value: "1100 V" },
  { label: "Certification", value: "ISI marked · IS 694" },
];

const headline = "Copper at the core. Protection in every layer.";
const intro =
  "Our flagship FR wire wraps a twisted multistrand copper conductor in flame-retardant PVC insulation, made for the wiring that sits behind every wall.";

function ExploreButton() {
  return (
    <Magnetic>
      <Button asChild variant="brand" size="lg">
        <Link to="/products/$slug" params={{ slug: "fr-multistrand-wire" }}>
          Explore FR Wire <ArrowUpRight />
        </Link>
      </Button>
    </Magnetic>
  );
}

/** One beat of the pinned sequence: fades and rises as the scroll passes its range, and can leave again. */
function StoryStep({
  progress,
  from,
  to,
  leave,
  className,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  leave?: [number, number];
  className?: string;
  children: ReactNode;
}) {
  const stops = leave ? [from, to, leave[0], leave[1]] : [from, to];
  const opacity = useTransform(progress, stops, leave ? [0, 1, 1, 0] : [0, 1]);
  const y = useTransform(progress, stops, leave ? [30, 0, 0, -30] : [30, 0]);
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

/** A pinned sequence driven by the scroll position. Phones get the same scene in two beats so it fits one screen. */
function ScrollStory({ compact }: { compact: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const media = showcaseMedia["fr-multistrand-wire"];
  const onStage = useInView(stage, { amount: 0.6 });
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.22],
    ["inset(15% 13% 15% 13%)", "inset(0% 0% 0% 0%)"],
  );
  const frame = useTransform(scrollYProgress, [0, 0.22], [0.78, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
  const shade = useTransform(scrollYProgress, [0.18, 0.4], [0, 1]);
  const statementOpacity = useTransform(scrollYProgress, [0.12, 0.24], [1, 0]);
  const statementY = useTransform(scrollYProgress, [0, 0.24], [0, -70]);
  const leave: [number, number] | undefined = compact ? [0.5, 0.58] : undefined;
  const rows = compact ? { start: 0.6, step: 0.045 } : { start: 0.44, step: 0.065 };

  return (
    <div ref={track} data-testid="wire-story-track" className="relative h-[300svh] lg:h-[280vh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          style={compact ? { scale: frame } : { clipPath }}
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
            {media && (
              <CinematicVideo
                media={media}
                active={onStage}
                className="object-[72%_50%] lg:object-center"
              />
            )}
          </motion.div>
          <motion.div style={{ opacity: shade }} className="story-shade absolute inset-0" />
        </motion.div>

        <motion.p
          aria-hidden="true"
          style={{ opacity: statementOpacity, y: statementY }}
          className="story-statement pointer-events-none absolute inset-x-0 bottom-[14%] px-6 text-center font-display font-extrabold lg:bottom-[9%] lg:px-8"
        >
          Copper at the core.
        </motion.p>

        <Container className="relative flex h-full items-end lg:items-center">
          <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] pb-10 lg:block lg:w-[min(31rem,44%)] lg:pb-0 lg:pt-16">
            <div className="col-start-1 row-start-1 min-w-0 self-end">
              <StoryStep progress={scrollYProgress} from={0.24} to={0.32} {...(leave ? { leave } : {})}>
                <p className="eyebrow text-silver">Flagship · FR Series</p>
              </StoryStep>
              <StoryStep progress={scrollYProgress} from={0.27} to={0.37} {...(leave ? { leave } : {})}>
                <h2 className="wire-story-title display-heading mt-6 text-5xl font-extrabold xl:text-6xl">
                  {headline}
                </h2>
              </StoryStep>
              <StoryStep progress={scrollYProgress} from={0.33} to={0.43} {...(leave ? { leave } : {})}>
                <p className="mt-5 text-base leading-relaxed text-silver">{intro}</p>
              </StoryStep>
            </div>
            <div className="col-start-1 row-start-1 min-w-0 self-end">
              <dl className="lg:mt-7">
                {features.map((feature, i) => (
                  <StoryStep
                    key={feature.label}
                    progress={scrollYProgress}
                    from={rows.start + i * rows.step}
                    to={rows.start + 0.08 + i * rows.step}
                    className="hairline-dark grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-baseline gap-3 border-t py-2.5 lg:flex lg:justify-between lg:gap-6"
                  >
                    <dt className="text-xs uppercase tracking-[0.16em] text-silver">
                      {feature.label}
                    </dt>
                    <dd className="min-w-0 text-right font-display text-sm font-semibold sm:text-base">
                      {feature.value}
                    </dd>
                  </StoryStep>
                ))}
              </dl>
              <StoryStep progress={scrollYProgress} from={0.84} to={0.92} className="mt-6 lg:mt-8">
                <ExploreButton />
              </StoryStep>
            </div>
          </div>
        </Container>

        <div
          aria-hidden="true"
          className="absolute right-3 top-1/2 h-28 w-px -translate-y-1/2 bg-primary-foreground/15 lg:right-8 lg:h-44"
        >
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-0 origin-top bg-primary"
          />
        </div>
      </div>
    </div>
  );
}

/** Asymmetric construction visual using redwire3.png for reduced motion / short screens, plus editorial anchor. */
function StillStory() {
  return (
    <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-14">
      <Reveal variant="mask" className="lg:col-span-6">
        <div className="mx-auto aspect-[4/5] max-w-lg overflow-hidden bg-carbon">
          <ProductPoster
            poster={productPosters.redwire3}
            alt="Inside the wire — Flame-retardant PVC and twisted copper strands"
            variant="display"
          />
        </div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-6">
        <p className="eyebrow text-silver">Flagship · FR Series</p>
        <h2 className="display-heading mt-6 text-4xl font-extrabold sm:text-5xl">
          <RevealText text={headline} />
        </h2>
        <p className="mt-5 text-base leading-relaxed text-silver">{intro}</p>
        <dl className="mt-8">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="hairline-dark flex items-baseline justify-between gap-6 border-t py-3.5 last:border-b"
            >
              <dt className="text-xs uppercase tracking-[0.16em] text-silver">{feature.label}</dt>
              <dd className="text-right font-display text-sm font-semibold sm:text-base">
                {feature.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-9">
          <ExploreButton />
        </div>
      </Reveal>
    </Container>
  );
}

const wireComparison = [
  {
    slug: "fr-multistrand-wire",
    series: "FR Series",
    accent: "text-primary",
    title: "FR Multistrand Wire",
    text: "Single-core unsheathed twisted copper wire with 1100 V flame-retardant PVC insulation, triple-layer protection, and IS 694 ISI marking.",
    points: ["Flame-retardant PVC", "1100 V grade", "ISI marked · IS 694"],
    cta: "Explore FR Wire",
    poster: productPosters.redwire1,
    alt: "Stonegold FR Multistrand Wire — Flame retardant 1100 V poster",
  },
  {
    slug: "green-fr-lsh-wire",
    series: "Green+ Series",
    accent: "text-green-plus",
    title: "Green+ FR-LSH Wire",
    text: "Multistrand copper conductor upgraded with FR-LSH PVC insulation for flame retardancy, lower smoke emission, and reduced halogen release.",
    points: ["FR-LSH PVC insulation", "Low smoke & reduced halogen", "1100 V grade"],
    cta: "Discover Green+",
    poster: productPosters.greenwire1,
    alt: "Stonegold Green+ FR-LSH Wire — Low smoke 1100 V poster",
  },
];

export function FlagshipStory() {
  const scenes = useScrollScenes();
  const compact = useCompactLayout();
  return (
    <section className="bg-carbon text-primary-foreground">
      {scenes ? <ScrollStory key={compact ? "compact" : "wide"} compact={compact} /> : <StillStory />}

      {scenes && (
        <div className="hairline-dark border-t bg-carbon">
          <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14">
            <Reveal variant="mask" className="lg:col-span-5">
              <div className="mx-auto aspect-[4/5] max-w-md overflow-hidden">
                <ProductPoster
                  poster={productPosters.redwire3}
                  alt="Inside the wire — Flame-retardant PVC and twisted copper strands"
                  variant="display"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow text-silver">Wire Construction</p>
              <h2 className="display-heading mt-5 text-3xl font-extrabold sm:text-5xl">
                Single-core copper wrapped for 1100 V service.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-silver">
                Multiple fine copper strands are twisted together for smooth pulling through
                concealed conduits, then insulated in flame-retardant PVC with verified IS 694
                marking on the FR Series.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {features.slice(0, 4).map((item) => (
                  <li
                    key={item.label}
                    className="hairline-dark flex items-center justify-between border px-4 py-3 text-sm"
                  >
                    <span className="text-silver">{item.label}</span>
                    <span className="font-semibold text-primary-foreground">{item.value}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ExploreButton />
              </div>
            </Reveal>
          </Container>
        </div>
      )}

      <div className="strand-texture hairline-dark border-t">
        <Container className="py-16 sm:py-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-silver">Core wire comparison</p>
              <h2 className="display-heading mt-4 text-3xl font-extrabold sm:text-5xl">
                Two wires. Two distinct applications.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-silver">
              Compare standard Flame-Retardant PVC (FR) and Low-Smoke Reduced-Halogen (FR-LSH)
              wiring for your project.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            {wireComparison.map((wire, i) => (
              <Reveal key={wire.slug} variant="wipe" delay={i * 0.12}>
                <Link
                  to="/products/$slug"
                  params={{ slug: wire.slug }}
                  className="group grid grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:gap-8"
                >
                  <div className="mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1">
                    <ProductPoster poster={wire.poster} alt={wire.alt} variant="card" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-[11px] font-semibold uppercase tracking-[0.22em] ${wire.accent}`}
                    >
                      {wire.series}
                    </span>
                    <span className="mt-2 block font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {wire.title}
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-silver">
                      {wire.text}
                    </span>
                    <ul className="mt-4 space-y-1.5 text-xs text-silver">
                      {wire.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-primary" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-semibold">
                      {wire.cta}{" "}
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
