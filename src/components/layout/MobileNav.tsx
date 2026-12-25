import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/config/site";
import { categories } from "@/data/products";
import { trackRequestQuoteClick } from "@/lib/analytics";

/** Full-screen navigation for phones and tablets. */
export function MobileNav({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="grid-texture flex w-full flex-col gap-0 overflow-hidden border-0 bg-carbon p-0 text-primary-foreground h-dvh max-h-dvh sm:max-w-none [&>button]:right-5 [&>button]:top-5 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center [&>button]:p-2 [&>button]:text-primary-foreground [&>button]:opacity-100 [&>button]:data-[state=open]:bg-transparent [&>button_svg]:size-6">
        <SheetHeader className="hairline-dark shrink-0 border-b px-6 pb-6 pt-[max(1.75rem,env(safe-area-inset-top))] text-left">
          <SheetTitle className="eyebrow text-silver">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-6 pb-6 pt-6">
          <p className="scene-support text-[11px] font-semibold uppercase tracking-[0.22em] text-copper" style={{ animationDelay: "60ms" }}>Products</p>
          <div className="mt-3 grid gap-x-6 sm:grid-cols-2">
            <Link to="/products" onClick={close} className="scene-support hairline-dark flex items-center justify-between min-h-12 gap-4 border-t py-3 font-display text-lg font-bold" style={{ animationDelay: "100ms" }}>
              All products <ArrowUpRight className="size-4 shrink-0 text-primary" />
            </Link>
            {categories.map((category, i) => (
              <Link key={category.id} to="/categories/$categoryId" params={{ categoryId: category.id }} onClick={close} className="scene-support hairline-dark flex items-center justify-between min-h-12 gap-4 border-t py-3 text-base text-silver" style={{ animationDelay: `${140 + i * 40}ms` }}>
                {category.name} <ArrowUpRight className="size-4 shrink-0 text-primary" />
              </Link>
            ))}
          </div>
          <div className="mt-8">
            {mainNav.map((item, i) => (
              <Link key={item.to} to={item.to} onClick={close} className="scene-support hairline-dark flex items-baseline gap-4 border-t py-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight aria-[current=page]:text-primary" style={{ animationDelay: `${360 + i * 55}ms` }}>
                <span className="text-[11px] font-semibold tracking-normal text-copper">0{i + 1}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="hairline-dark shrink-0 border-t bg-carbon px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button asChild variant="brand" size="lg" className="w-full">
            <Link
              to="/contact"
              onClick={() => {
                trackRequestQuoteClick("mobile_nav_footer");
                close();
              }}
            >
              Request a Quote <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
