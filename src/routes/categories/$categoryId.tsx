import { useEffect, useRef } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { MotionConfig, useInView } from "motion/react";
import copperMacro from "@/assets/home/copper-macro.jpg";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CinematicVideo } from "@/components/common/CinematicVideo";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { categoryDetails } from "@/data/categoryDetails";
import { showcaseMedia } from "@/data/homeMedia";
import { categories, getCategory, productsInCategory } from "@/data/products";
import { trackContactAction, trackProductEnquiryClick, trackViewItemList } from "@/lib/analytics";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/categories/$categoryId")({
  loader: ({ params }) => {
    const category = getCategory(params.categoryId);
    if (!category) throw notFound();
    return { category, items: productsInCategory(category.id) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Category not found | SG Stonegold" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const { category, items } = loaderData;
    const path = `/categories/${category.id}`;
    const ogImage = items[0] ? `/og/${items[0].slug}.jpg` : "/og-share.jpg";
    return pageHead(`${category.name} | SG Stonegold`, category.description, {
      path,
      image: ogImage,
      imageWidth: 1200,
      imageHeight: 630,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: category.name, path },
        ]),
      ],
    });
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold">Category not found</h1>
      <Link to="/categories" className="mt-4 inline-block text-primary">
        See all categories
      </Link>
    </Container>
  ),
  errorComponent: () => (
    <Container className="py-24 text-center">Something went wrong loading this category.</Container>
  ),
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  const detail = categoryDetails[category.id];
  const others = categories.filter((c) => c.id !== category.id);
  const primaryProduct = items[0];
  const videoMedia = detail.videoSlug ? showcaseMedia[detail.videoSlug] : undefined;
  const mediaRef = useRef<HTMLDivElement>(null);
  const mediaInView = useInView(mediaRef, { amount: 0.3 });

  const isWires = detail.composition === "wires-fr" || detail.composition === "wires-green";
  const isDownlight = detail.composition === "downlight";

  useEffect(() => {
    trackViewItemList(
      `Category — ${category.name}`,
      items.map((item, idx) => ({
        item_id: item.id,
        item_name: item.title,
        item_category: category.name,
        index: idx + 1,
      })),
    );
  }, [category.name, items]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="premium-surface">
        <section className="relative isolate overflow-hidden bg-carbon text-primary-foreground">
          <img
            src={category.heroImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-25"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-carbon via-carbon/90 to-carbon/75" />
          <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs
                tone="dark"
                items={[
                  { label: "Home", to: "/" },
                  { label: "Categories", to: "/categories" },
                  { label: category.name },
                ]}
              />
              <p className="eyebrow mt-10 text-silver">
                {category.flagship ? "Flagship category" : "Category"}
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
                {category.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
                {category.description}
              </p>
              <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
                {category.points.map((point) => (
                  <li
                    key={point}
                    className="hairline-dark border px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild variant="brand" size="lg">
                  <Link
                    to="/contact"
                    search={{
                      ...(primaryProduct ? { product: primaryProduct.slug } : {}),
                      type: "Product enquiry",
                    }}
                    onClick={() => {
                      if (primaryProduct) {
                        trackProductEnquiryClick({
                          item_id: primaryProduct.id,
                          item_name: primaryProduct.title,
                          item_category: category.name,
                          product_slug: primaryProduct.slug,
                          button_location: "category_hero",
                        });
                      }
                    }}
                  >
                    Enquire About Category <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="inverseOutline" size="lg">
                  <a
                    href={siteConfig.contact.phoneHref}
                    onClick={() => trackContactAction("phone", "category_hero")}
                  >
                    <Phone /> Call {siteConfig.contact.phone}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto aspect-[4/5] max-w-sm overflow-hidden">
                <ProductPoster
                  poster={category.coverPoster}
                  alt={category.coverAlt}
                  variant="display"
                  priority
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="border-b border-primary/25 bg-carbon py-16 text-primary-foreground sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className={isDownlight ? "lg:order-2 lg:col-span-6" : "lg:col-span-5"}>
              <p className="eyebrow text-silver">{detail.eyebrow}</p>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] sm:text-4xl">
                {detail.editorialTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-silver">{detail.editorialBody}</p>
              <ul className="mt-8 space-y-4">
                {detail.advantages.map((adv) => (
                  <li key={adv.title} className="hairline-dark border-t pt-4">
                    <p className="font-display text-base font-bold text-primary-foreground">
                      {adv.title}
                    </p>
                    <p className="mt-1 text-sm text-silver">{adv.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div
              ref={mediaRef}
              className={isDownlight ? "lg:order-1 lg:col-span-6" : "lg:col-span-7"}
            >
              {isWires && videoMedia ? (
                <div className="grid gap-4 sm:grid-cols-5">
                  <div className="relative aspect-[4/3] overflow-hidden border border-primary-foreground/15 sm:col-span-3">
                    <CinematicVideo
                      media={videoMedia}
                      active={mediaInView}
                      trackVideoName={`${category.id}_showcase`}
                    />
                  </div>
                  <img
                    src={copperMacro}
                    alt="Macro view of SG Stonegold twisted multistrand copper conductor"
                    loading="lazy"
                    className="aspect-[4/3] size-full border border-primary-foreground/15 object-cover sm:col-span-2"
                  />
                </div>
              ) : videoMedia ? (
                <div className="relative aspect-[16/10] overflow-hidden border border-primary-foreground/15">
                  <CinematicVideo
                    media={videoMedia}
                    active={mediaInView}
                    trackVideoName={`${category.id}_showcase`}
                  />
                </div>
              ) : (
                <div className="mx-auto aspect-[4/5] max-w-md overflow-hidden">
                  <ProductPoster
                    poster={primaryProduct?.story.poster ?? category.coverPoster}
                    alt={primaryProduct?.story.alt ?? category.coverAlt}
                    variant="display"
                  />
                </div>
              )}
            </div>
          </Container>
        </section>

        <Container className="py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
            <h2 className="text-2xl font-bold sm:text-3xl">Products in {category.name}</h2>
            <p className="text-sm text-muted-foreground">
              {items.length} {items.length === 1 ? "product" : "products"}
            </p>
          </div>
          {items.length === 1 ? (
            <div className="mt-8">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} layout="wide" />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </Container>

        {primaryProduct && (
          <section className="border-y border-primary/30 bg-offwhite py-14 sm:py-20">
            <Container className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="text-2xl font-bold sm:text-3xl">Verified technical overview</h2>
                <table className="mt-6 w-full border-collapse bg-background text-sm">
                  <tbody>
                    {primaryProduct.specs.map((spec) => (
                      <tr key={spec.label} className="border">
                        <th
                          scope="row"
                          className="w-2/5 px-4 py-3 text-left font-medium text-muted-foreground"
                        >
                          {spec.label}
                        </th>
                        <td className="px-4 py-3 font-semibold">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-8 lg:col-span-6">
                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">Applications</h2>
                  <ul className="mt-5 space-y-2">
                    {detail.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-center gap-3 border bg-background px-4 py-3 text-sm font-medium"
                      >
                        <Check className="size-4 shrink-0 text-primary" />
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold">Selection guidance</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {detail.selectionNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 bg-primary" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>
        )}

        <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold sm:text-3xl">Category FAQs</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Answers grounded in verified Stonegold specifications.
            </p>
          </div>
          <Accordion type="single" collapsible className="lg:col-span-8">
            {detail.faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left text-base font-semibold hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>

        <section className="border-t border-primary/30 bg-offwhite">
          <Container className="py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-bold sm:text-3xl">Explore other categories</h2>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                View all products <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {others.map((c) => (
                <li key={c.id} className="bg-card">
                  <Link
                    to="/categories/$categoryId"
                    params={{ categoryId: c.id }}
                    className="group flex h-full flex-col p-6 transition-colors hover:bg-background/60"
                  >
                    <span className="font-display text-lg font-bold transition-colors group-hover:text-primary">
                      {c.name}
                    </span>
                    <span className="mt-2 text-sm text-muted-foreground">{c.summary}</span>
                    <ArrowRight className="mt-5 size-4 text-primary transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </div>
    </MotionConfig>
  );
}
