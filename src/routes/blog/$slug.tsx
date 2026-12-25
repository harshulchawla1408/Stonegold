import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldAlert } from "lucide-react";
import { MotionConfig } from "motion/react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { getArticle, relatedArticles } from "@/data/articles";
import { articleJsonLd, breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article, related: relatedArticles(article.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article not found | SG Stonegold" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const { article } = loaderData;
    const path = `/blog/${article.slug}`;
    return pageHead(`${article.title} | SG Stonegold`, article.summary, {
      path,
      type: "article",
      image: article.image,
      jsonLd: [
        articleJsonLd({
          headline: article.title,
          description: article.summary,
          path,
          publishedAt: article.publishedAt,
          image: article.image,
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path },
        ]),
      ],
    });
  },
  component: BlogArticlePage,
  notFoundComponent: () => (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold">Article not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary">
        Back to all guides
      </Link>
    </Container>
  ),
});

function BlogArticlePage() {
  const { article, related } = Route.useLoaderData();

  return (
    <MotionConfig reducedMotion="user">
      <article>
        <section className="grid-texture bg-carbon text-primary-foreground">
          <Container className="py-16 sm:py-24">
            <Breadcrumbs
              tone="dark"
              items={[
                { label: "Home", to: "/" },
                { label: "Blog", to: "/blog" },
                { label: article.title },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              <span>{article.categoryLabel}</span>
              <span className="text-silver/50">·</span>
              <span className="text-silver">{article.publishedLabel}</span>
              <span className="text-silver/50">·</span>
              <span className="text-silver">{article.readTime}</span>
            </div>
            <h1 className="display-heading mt-5 max-w-4xl text-4xl font-extrabold sm:text-6xl">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
              {article.summary}
            </p>
          </Container>
        </section>

        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="aspect-[16/9] overflow-hidden border bg-carbon">
              <img
                src={article.image}
                alt={article.imageAlt}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold sm:text-3xl">{section.heading}</h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 border-l-4 border-primary bg-offwhite p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <ShieldAlert className="size-4" /> Electrical Safety Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{article.safetyNote}</p>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-6 border bg-carbon p-7 text-primary-foreground sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                  Related SG Stonegold Product
                </p>
                <p className="mt-1 text-xl font-bold">{article.relatedProductName}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="brand" size="sm">
                  <Link to="/products/$slug" params={{ slug: article.relatedProductSlug }}>
                    View Product <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="inverseOutline" size="sm">
                  <Link
                    to="/categories/$categoryId"
                    params={{ categoryId: article.relatedCategoryId }}
                  >
                    Browse Category
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="size-4" /> Back to all guides
              </Link>
            </div>
          </div>
        </Container>

        {related.length > 0 && (
          <section className="border-t bg-offwhite py-14 sm:py-20">
            <Container>
              <h2 className="text-2xl font-bold sm:text-3xl">Related articles</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to="/blog/$slug"
                    params={{ slug: item.slug }}
                    className="group flex flex-col border bg-card p-6 transition hover:border-primary/50 hover:shadow-card"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-2 text-lg font-bold group-hover:text-primary">{item.title}</h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                      Read guide <ArrowRight className="size-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}
      </article>
    </MotionConfig>
  );
}
