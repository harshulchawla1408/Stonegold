import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import type { ProductStory as Story } from "@/data/products";
import { cn } from "@/lib/utils";

/** Cinematic dark storytelling section for flagship wire products. */
export function ProductStory({ story }: { story: Story }) {
  return (
    <section className="overflow-hidden bg-carbon py-20 text-primary-foreground sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-silver">{story.eyebrow}</p>
          <h2 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{story.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-silver sm:text-lg">{story.intro}</p>
        </Reveal>
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {story.chapters.map((chapter, i) => (
            <li key={chapter.title}>
              <Reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  loading="lazy"
                  className={cn("aspect-[16/10] w-full object-cover lg:col-span-7", i % 2 === 1 && "lg:order-2")}
                />
                <div className="lg:col-span-5">
                  <p className="font-display text-sm font-semibold tabular-nums text-copper">0{i + 1}</p>
                  <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{chapter.title}</h3>
                  <div className="copper-line mt-5 w-16" />
                  <p className="mt-5 text-base leading-relaxed text-silver">{chapter.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
