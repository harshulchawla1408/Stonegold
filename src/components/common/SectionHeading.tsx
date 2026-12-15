import { RevealText } from "@/components/common/RevealText";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-5 text-muted-foreground", align === "center" && "justify-center")}>{eyebrow}</p>}
      <h2 className="display-heading text-4xl font-extrabold sm:text-6xl"><RevealText text={title} /></h2>
      {description && <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  );
}
