import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { MotionConfig } from "motion/react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { articles } from "@/data/articles";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "Electrical Products & Lighting Guides | SG Stonegold",
      "Technical guides and educational articles from SG Stonegold on FR and FR-LSH wires, copper conductors, digital voltage stabilizers, and IP66 LED lighting.",
      {
        path: "/blog",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ],
      },
    ),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <MotionConfig reducedMotion="user">
      <PageHero
        eyebrow="Resources & Guides"
        title="Insights & Technical Guides"
        description="Practical electrical knowledge covering FR and FR-LSH wiring, copper conductors, voltage protection, and outdoor LED lighting."
      >
        <Breadcrumbs tone="dark" className="mt-8" items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
      </PageHero>

      <section className="bg-offwhite py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 0.08}>
                <article className="group flex h-full flex-col border bg-card transition duration-300 hover:border-primary/50 hover:shadow-card">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: article.slug }}
                    className="block aspect-[16/10] overflow-hidden bg-carbon"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      className="size-full object-cover transition duration-700 motion-safe:group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                      <span>{article.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Clock className="size-3" /> {article.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold leading-snug">
                      <Link
                        to="/blog/$slug"
                        params={{ slug: article.slug }}
                        className="transition-colors group-hover:text-primary"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {article.summary}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                      <span>{article.publishedLabel}</span>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: article.slug }}
                        className="inline-flex items-center gap-1 font-semibold text-primary"
                      >
                        Read guide <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col justify-between gap-6 border bg-carbon p-8 text-primary-foreground sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-silver">Need product specifications?</p>
              <p className="mt-2 text-xl font-bold">
                Explore verified specs across our five product lines.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Browse Products <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
