import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const fades = {
  up: { initial: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0 } },
  left: { initial: { opacity: 0, x: -36 }, shown: { opacity: 1, x: 0 } },
};

const masks = {
  mask: { initial: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } },
  wipe: { initial: { clipPath: "inset(0% 100% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } },
};

type Variant = keyof typeof fades | keyof typeof masks;

/** Scroll reveal used across marketing sections. Each section picks the variant that suits it. */
export function Reveal({ children, className, delay = 0, variant = "up" }: { children: ReactNode; className?: string; delay?: number; variant?: Variant }) {
  // A fully clipped element is not reliably seen as "in view", so masks watch an unclipped wrapper.
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { once: true, margin: "-60px" });

  if (variant === "mask" || variant === "wipe") {
    const chosen = masks[variant];
    return (
      <div ref={frame} className={cn("grid", className)}>
        <motion.div initial={chosen.initial} animate={inView ? chosen.shown : chosen.initial} transition={{ duration: 1, delay, ease }}>
          {children}
        </motion.div>
      </div>
    );
  }

  const chosen = fades[variant];
  return (
    <motion.div
      className={className}
      initial={chosen.initial}
      whileInView={chosen.shown}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
