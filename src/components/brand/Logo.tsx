import { Link } from "@tanstack/react-router";
import logo from "@/assets/brand/stonegold-logo-clear.png";
import { cn } from "@/lib/utils";

/** Original packaging lettering with a clean brand-red background and white text. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="Stonegold Electricals home" className={cn("flex items-center gap-2 sm:gap-3", className)}>
      <img src={logo} alt="SG Stonegold" width={121} height={161} className="h-12 w-auto shrink-0" />
      <span className="font-display text-[11px] sm:text-sm font-bold uppercase leading-tight tracking-[0.12em] sm:tracking-[0.18em] block">
        Stonegold
        <span className="block text-[10px] font-medium tracking-[0.3em] opacity-60">Electricals</span>
      </span>
    </Link>
  );
}
