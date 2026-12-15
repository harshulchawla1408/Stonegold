import type { ReactNode } from "react";
import { Container } from "@/components/common/Container";

/** Dark branded page header used by inner pages. */
export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: ReactNode }) {
  return (
    <section className="grid-texture bg-carbon text-primary-foreground">
      <Container className="py-20 sm:py-28">
        <p className="eyebrow text-silver">{eyebrow}</p>
        <h1 className="display-heading mt-5 max-w-4xl text-5xl font-extrabold sm:text-7xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-silver">{description}</p>}
        <div className="copper-line mt-8 w-24" />
        {children}
      </Container>
    </section>
  );
}

/** Placeholder body for pages awaiting their dedicated development phase. */
export function ComingSoon({ note }: { note: string }) {
  return (
    <Container className="py-20">
      <p className="border-t pt-8 text-muted-foreground">{note}</p>
    </Container>
  );
}
