import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEnhancedMotion } from "@/hooks/use-enhanced-motion";
import { cn } from "@/lib/utils";

const spring = { stiffness: 220, damping: 18, mass: 0.4 };

/** Desktop-only magnetic pull for primary buttons. Never changes click, focus or touch behaviour. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const enabled = useEnhancedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * 0.2);
    y.set((event.clientY - (box.top + box.height / 2)) * 0.3);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.span className={cn("inline-flex", className)} style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}
