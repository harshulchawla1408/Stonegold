import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import logo from "@/assets/brand/Stonegold SG Logo.png";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "header" | "footer";
  scrolled?: boolean;
}

/** Official SG Stonegold logo with an animated hanging header badge in the navbar. */
export function Logo({ className, variant = "footer", scrolled = false }: LogoProps) {
  if (variant === "header") {
    return (
      <Link
        to="/"
        aria-label="SG Stonegold home"
        className={cn("group relative z-20 flex items-start gap-2.5 sm:gap-3.5", className)}
      >
        <motion.span
          initial={{ y: -22, opacity: 0.9, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          whileHover={{ y: 3, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className={cn(
            "relative block shrink-0 overflow-hidden bg-brand-red ring-1 ring-white/20 shadow-[0_14px_30px_-6px_rgba(0,0,0,0.48)] transition-[width,height] duration-500 ease-out",
            scrolled
              ? "h-[4.75rem] w-[4.75rem] sm:h-[5.25rem] sm:w-[5.25rem] lg:h-[5.5rem] lg:w-[5.5rem]"
              : "h-[5.25rem] w-[5.25rem] sm:h-[6.25rem] sm:w-[6.25rem] lg:h-[6.75rem] lg:w-[6.75rem]",
          )}
        >
          <img
            src={logo}
            alt="SG Stonegold"
            width={1254}
            height={1254}
            className="size-full object-cover"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-white/30 transition-colors duration-300 group-hover:bg-white/60"
          />
        </motion.span>
        <span className="flex h-18 flex-col justify-center font-display text-[11px] font-bold uppercase leading-tight tracking-[0.12em] sm:text-sm sm:tracking-[0.18em]">
          SG Stonegold
          <span className="block text-[9px] font-medium tracking-[0.22em] opacity-65 sm:text-[10px]">
            Stonegold Electricals
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      to="/"
      aria-label="SG Stonegold home"
      className={cn("flex items-center gap-3", className)}
    >
      <img
        src={logo}
        alt="SG Stonegold"
        width={1254}
        height={1254}
        className="size-14 shrink-0 object-contain shadow-sm"
      />
      <span className="block font-display text-sm font-bold uppercase leading-tight tracking-[0.18em]">
        SG Stonegold
        <span className="block text-[10px] font-medium tracking-[0.24em] opacity-60">
          Stonegold Electricals
        </span>
      </span>
    </Link>
  );
}
