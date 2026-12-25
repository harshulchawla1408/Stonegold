import { Check } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ProductPoster } from "@/components/common/ProductPoster";
import { Reveal } from "@/components/common/Reveal";
import type { ProductStory as Story } from "@/data/products";

/** Editorial split-screen showcase featuring each product's third construction/detail poster. */
export function ProductStory({ story }: { story: Story }) {
  return (
    <section className="overflow-hidden bg-carbon py-20 text-primary-foreground sm:py-28">
      <Container>
        <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="mx-auto aspect-[4/5] max-w-lg overflow-hidden">
              <ProductPoster poster={story.poster} alt={story.alt} variant="display" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow text-silver">{story.eyebrow}</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.06] sm:text-5xl">
              {story.title}
            </h2>
            <div className="copper-line mt-6 w-20" />
            <p className="mt-6 text-base leading-relaxed text-silver sm:text-lg">{story.intro}</p>
            <ul className="mt-8 space-y-3">
              {story.highlights.map((item) => (
                <li
                  key={item}
                  className="hairline-dark flex items-start gap-3 border-t py-3 text-sm text-silver last:border-b"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
