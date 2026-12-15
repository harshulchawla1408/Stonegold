import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { cn } from "@/lib/utils";

interface Audience {
  name: string;
  headline: string;
  text: string;
  cta: string;
  to: "/products" | "/categories" | "/quality-safety" | "/contact" | "/become-a-dealer";
}

const audiences: Audience[] = [
  { name: "Homeowners", headline: "Peace of mind behind every wall.", text: "Flame retardant wiring, stabilizers that protect your AC and lighting made for the outdoors.", cta: "Explore products", to: "/products" },
  { name: "Electricians", headline: "Wire you can trust on every job.", text: "ISI marked FR multistrand copper wire, 1100 V rated, with clear markings on every pack.", cta: "Browse categories", to: "/categories" },
  { name: "Architects", headline: "Specify safety from the start.", text: "Low smoke FR-LSH wiring and clean, efficient lighting for considered spaces.", cta: "Quality & safety", to: "/quality-safety" },
  { name: "Contractors", headline: "One brand across the project.", text: "Wiring, power protection and site lighting from a single, consistent range.", cta: "Request a quote", to: "/contact" },
  { name: "Retailers", headline: "A range your customers ask for.", text: "Everyday electrical essentials in clear, shelf-ready packaging.", cta: "Become a dealer", to: "/become-a-dealer" },
  { name: "Distributors", headline: "Grow with a focused brand.", text: "Partner with Stonegold across wires, stabilizers and LED lighting.", cta: "Partner with us", to: "/become-a-dealer" },
];

export function Solutions() {
  const [active, setActive] = useState(0);
  const current = audiences[active] ?? audiences[0];

  return (
    <section className="grid-texture bg-carbon py-20 text-primary-foreground sm:py-32">
      <Container>
        <Reveal>
          <p className="eyebrow text-silver">Solutions</p>
          <h2 className="display-heading mt-6 max-w-4xl text-4xl font-extrabold sm:text-6xl lg:text-7xl"><RevealText text="Made for the people who power spaces." /></h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-14 grid gap-10 lg:grid-cols-12">
          <div role="tablist" aria-label="Who Stonegold is for" className="grid grid-cols-2 gap-x-4 lg:block lg:col-span-6">
            {audiences.map((audience, i) => (
              <button
                key={audience.name}
                type="button"
                role="tab"
                id={`audience-tab-${i}`}
                aria-selected={i === active}
                aria-controls="audience-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "hairline-dark group flex w-full cursor-pointer items-baseline min-h-14 gap-2 border-t py-4 lg:gap-5 text-left transition-colors duration-300 last:border-b sm:py-5",
                  i === active ? "text-primary-foreground" : "text-primary-foreground/40 hover:text-primary-foreground",
                )}
              >
                <span className={cn("font-display text-xs font-semibold", i === active ? "text-primary" : "text-silver/60")}>0{i + 1}</span>
                <span className={cn("min-w-0 font-display text-lg font-extrabold tracking-tight transition-transform duration-500 sm:text-2xl lg:text-5xl", i === active && "lg:translate-x-3")}>{audience.name}</span>
                <span className={cn("ml-auto block h-px self-center bg-primary transition-all duration-500", i === active ? "w-4 lg:w-10" : "w-0")} />
              </button>
            ))}
          </div>
          <div id="audience-panel" role="tabpanel" aria-labelledby={`audience-tab-${active}`} className="hairline-dark flex min-h-72 flex-col border bg-carbon p-6 sm:p-10 lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8 lg:self-start">
            {current && (
              <AnimatePresence mode="wait">
                <motion.div key={current.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="flex flex-1 flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">For {current.name.toLowerCase()}</p>
                  <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{current.headline}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-silver">{current.text}</p>
                  <Link to={current.to} className="mt-auto inline-flex w-fit items-center gap-2 border-b border-primary pb-1 pt-8 text-sm font-semibold transition-colors hover:text-primary">
                    {current.cta} <ArrowUpRight className="size-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
