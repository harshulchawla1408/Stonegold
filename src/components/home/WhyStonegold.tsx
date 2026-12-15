import { Cable, CloudOff, Flame, Gauge, ShieldCheck, SunMedium } from "lucide-react";
import { Container } from "@/components/common/Container";
import { CableLine } from "@/components/common/CableLine";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";

const reasons = [
  { icon: Flame, title: "Flame retardant by design", text: "FR and FR-LSH insulation across our wire range." },
  { icon: Cable, title: "Copper where it counts", text: "Multistrand copper conductors, rated 1100 V." },
  { icon: ShieldCheck, title: "ISI marked", text: "FR Series wire carries the ISI mark to IS 694." },
  { icon: CloudOff, title: "Lower smoke, safer homes", text: "Green+ FR-LSH wire for low smoke emission." },
  { icon: Gauge, title: "Power, kept in check", text: "High, low voltage and overload protection in our stabilizers." },
  { icon: SunMedium, title: "Made for the outdoors", text: "IP66 proof, die-cast GLANZ flood lights." },
];

export function WhyStonegold() {
  return (
    <section className="border-b bg-offwhite pb-20 sm:pb-32">
      <CableLine className="mb-16 sm:mb-24" />
      <Container className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-muted-foreground">Why Stonegold</p>
            <h2 className="display-heading mt-6 text-4xl font-extrabold sm:text-6xl"><RevealText text="Safety you don't have to think about." /></h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">The best electrical products disappear into the building. We focus on what makes that possible.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:col-span-8">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08} className="group relative border-t py-8 sm:odd:pr-10 sm:even:border-l sm:even:pl-10">
              <span className="absolute left-0 top-0 -mt-px h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
              <Icon className="size-7 text-primary transition duration-300 group-hover:-translate-y-1" strokeWidth={1.25} />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
