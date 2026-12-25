import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { CategoryId } from "@/data/products";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  to?: "/" | "/products" | "/categories" | "/blog";
  categoryId?: CategoryId;
}

/** Breadcrumb trail; the last item is the current page. */
export function Breadcrumbs({ items, tone = "light", className }: { items: Crumb[]; tone?: "light" | "dark"; className?: string }) {
  const linkClass = cn("transition-colors", tone === "dark" ? "text-silver hover:text-primary-foreground" : "text-muted-foreground hover:text-primary");
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && <li aria-hidden="true"><ChevronRight className={cn("size-3.5", tone === "dark" ? "text-silver/60" : "text-muted-foreground/60")} /></li>}
            <li>
              {item.categoryId ? (
                <Link to="/categories/$categoryId" params={{ categoryId: item.categoryId }} className={linkClass}>{item.label}</Link>
              ) : item.to ? (
                <Link to={item.to} className={linkClass}>{item.label}</Link>
              ) : (
                <span aria-current="page" className={tone === "dark" ? "text-primary-foreground" : "text-foreground"}>{item.label}</span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
