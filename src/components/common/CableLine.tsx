import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Decorative cable motif that draws itself as it scrolls into view. */
export function CableLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" className={cn("block h-10 w-full text-primary", className)}>
      <motion.path
        d="M0 30 C 200 30, 260 8, 420 8 S 640 52, 800 52 S 1040 30, 1200 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />
    </svg>
  );
}
