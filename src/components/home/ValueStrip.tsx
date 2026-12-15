import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";

const values = [
  { title: "Quality", text: "ISI marked FR wire, made to IS 694." },
  { title: "Safety", text: "Flame retardant and low-smoke insulation." },
  { title: "Performance", text: "Multistrand copper conductors, rated 1100 V." },
  { title: "Innovation", text: "Microcontrolled stabilizers and efficient LED lighting." },
];

/** Continues the dark hero so the opening reads as one scene. */
export function ValueStrip() {
  return (
    <section aria-label="Brand values" className="hairline-dark border-t bg-carbon text-primary-foreground">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {values.map((value, i) => (
          <Reveal key={value.title} variant="left" delay={i * 0.1} className="hairline-dark group relative py-9 pr-6 lg:border-l lg:py-14 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
            <span className="absolute left-0 top-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
            <p className="font-display text-xs font-semibold text-copper">0{i + 1}</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{value.title}</h2>
            <p className="mt-2 max-w-[22ch] text-sm leading-relaxed text-silver">{value.text}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
