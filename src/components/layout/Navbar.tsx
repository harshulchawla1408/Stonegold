import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/config/site";
import { trackRequestQuoteClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

const linkClass = "nav-link cursor-pointer text-sm font-medium opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-hidden aria-[current=page]:opacity-100";

export function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The homepage hero runs edge to edge, so the bar floats over it until the page scrolls.
  const overHero = useLocation({ select: (location) => location.pathname === "/" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setMegaOpen(false); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const solid = !overHero || scrolled || megaOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,color,box-shadow] duration-500",
        overHero && "-mb-18",
        solid ? "bg-background text-foreground lg:bg-background/90 lg:backdrop-blur-xl" : "border-transparent bg-carbon text-primary-foreground lg:bg-transparent",
        solid && (scrolled ? "shadow-sm" : "border-transparent"),
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <Container className="flex h-18 items-center justify-between gap-2 sm:gap-6">
        <Logo variant="header" scrolled={scrolled || megaOpen} className="min-w-0 self-start" />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <button
            type="button"
            className={cn(linkClass, "flex items-center gap-1")}
            aria-expanded={megaOpen}
            aria-controls="products-mega-menu"
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen(true)}
            onKeyDown={(event) => { if (event.key === "Escape") setMegaOpen(false); }}
          >
            Products <ChevronDown className={cn("size-4 transition-transform duration-300", megaOpen && "rotate-180")} />
          </button>
          {mainNav.map((item) => (
            <Link key={item.to} to={item.to} className={linkClass} onMouseEnter={() => setMegaOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" aria-label="Request a Quote" onClick={() => trackRequestQuoteClick("navbar_mobile")} className="inline-flex min-h-11 items-center border border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground sm:hidden">Quote <span className="sr-only">request</span></Link>
          <Magnetic className="hidden sm:inline-flex">
            <Button asChild variant="brand">
              <Link to="/contact" onClick={() => trackRequestQuoteClick("navbar_desktop")}>Request a Quote</Link>
            </Button>
          </Magnetic>
          <button type="button" className="grid size-11 cursor-pointer place-items-center lg:hidden" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
            <Menu className="size-6" />
          </button>
        </div>
      </Container>
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="products-mega-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b bg-background text-foreground shadow-product lg:block"
          >
            <Container>
              <MegaMenu onNavigate={() => setMegaOpen(false)} />
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}
