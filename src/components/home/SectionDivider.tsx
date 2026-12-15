import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const words = ["Wires & Cables", "Green+ FR-LSH", "Voltage Stabilizers", "LED Lighting"];

/** Red editorial band between the dark story and the light catalogue. Its type travels with the scroll. */
export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-28%"]);

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden bg-primary py-6 text-primary-foreground sm:py-9">
      <motion.p style={{ x }} className="flex w-max items-center gap-8 whitespace-nowrap font-display text-5xl font-extrabold leading-none tracking-tighter sm:gap-12 sm:text-7xl lg:text-8xl">
        {[...words, ...words].map((word, i) => (
          <span key={`${word}-${i < words.length ? "a" : "b"}`} className="flex items-center gap-8 sm:gap-12">
            {word}
            <span className="block size-3 bg-carbon sm:size-4" />
          </span>
        ))}
      </motion.p>
    </div>
  );
}
