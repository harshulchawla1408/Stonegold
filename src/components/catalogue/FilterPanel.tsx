import { categories, type CategoryId } from "@/data/products";
import { sortOptions, type SortId } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

interface Props {
  category: CategoryId | "all";
  sort: SortId;
  counts: Record<string, number>;
  total: number;
  onCategory: (id: CategoryId | "all") => void;
  onSort: (id: SortId) => void;
}

const rowClass = "flex w-full items-center justify-between gap-3 border-l-2 px-3 py-2.5 text-left text-sm transition-colors";
const activeClass = "border-primary font-semibold text-primary";
const idleClass = "border-transparent text-foreground/80 hover:border-silver hover:text-foreground";

/** Category filter and sort controls, shared by the desktop sidebar and the mobile drawer. */
export function FilterPanel({ category, sort, counts, total, onCategory, onSort }: Props) {
  return (
    <div className="space-y-10">
      <fieldset>
        <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Category</legend>
        <ul>
          <li>
            <button type="button" aria-pressed={category === "all"} onClick={() => onCategory("all")} className={cn(rowClass, category === "all" ? activeClass : idleClass)}>
              All products <span className="text-xs tabular-nums text-muted-foreground">{total}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button type="button" aria-pressed={category === c.id} onClick={() => onCategory(c.id)} className={cn(rowClass, category === c.id ? activeClass : idleClass)}>
                {c.name} <span className="text-xs tabular-nums text-muted-foreground">{counts[c.id] ?? 0}</span>
              </button>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Sort by</legend>
        <ul>
          {sortOptions.map((option) => (
            <li key={option.id}>
              <button type="button" aria-pressed={sort === option.id} onClick={() => onSort(option.id)} className={cn(rowClass, sort === option.id ? activeClass : idleClass)}>
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}
