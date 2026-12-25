import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import warehouse from "@/assets/home/cable-drums.jpg";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useScrollScenes } from "@/hooks/use-enhanced-motion";
import {
  trackContactAction,
  trackDealerEnquiryClick,
  trackRequestQuoteClick,
} from "@/lib/analytics";
import { whatsappLink } from "@/lib/enquiry";

const rowClass = "group relative flex items-center justify-between gap-6 border-t py-6 transition-[color,padding] duration-500 last:border-b hover:text-primary lg:hover:pl-4";

function EnquiryRow({ title, text }: { title: string; text: string }) {
  return (
    <>
      <span className="absolute left-0 top-0 -mt-px h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
      <span className="min-w-0">
        <span className="block font-display text-xl font-extrabold tracking-tight sm:text-3xl">{title}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
      </span>
      <ArrowUpRight className="size-6 shrink-0 text-primary transition group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} />
    </>
  );
}

export function PartnerContact() {
  const section = useRef<HTMLElement>(null);
  const enhanced = useScrollScenes();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <>
      <section ref={section} className="relative isolate overflow-hidden bg-carbon text-primary-foreground">
        <motion.img src={warehouse} alt="" loading="lazy" width={1600} height={900} style={enhanced ? { y: drift } : {}} className="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full object-cover will-change-transform" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-carbon via-carbon/80 to-carbon/40" />
        <Container className="py-24 sm:py-40">
          <div className="max-w-3xl">
            <p className="eyebrow text-silver">Dealer partnership</p>
            <h2 className="display-heading mt-6 text-5xl font-extrabold sm:text-7xl lg:text-8xl"><RevealText text="Bring SG Stonegold to your counter." /></h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-silver">Stock a focused range of wires, stabilizers and LED lighting from a brand built around safety.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Magnetic><Button asChild variant="brand" size="lg"><Link to="/become-a-dealer" onClick={() => trackDealerEnquiryClick("home_partner_banner")}>Become a Dealer <ArrowUpRight /></Link></Button></Magnetic>
                <Magnetic><Button asChild variant="inverseOutline" size="lg"><Link to="/about">About SG Stonegold</Link></Button></Magnetic>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="brand-panel py-20 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">Enquiries</p>
            <h2 className="display-heading mt-6 text-4xl font-extrabold sm:text-6xl"><RevealText text="Let's make the right connection." /></h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">Tell us about your project, your order or your store. Choose where to start.</p>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <Link to="/contact" onClick={() => trackRequestQuoteClick("home_enquiry_panel")} className={rowClass}><EnquiryRow title="Request a quote" text="Pricing for projects and bulk orders." /></Link>
            <Link to="/products" className={rowClass}><EnquiryRow title="Product enquiry" text="Find the right wire, stabilizer or light." /></Link>
            <a href={whatsappLink("Hello SG Stonegold, I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer" onClick={() => trackContactAction("whatsapp", "home_enquiry_panel")} className={rowClass}><EnquiryRow title="Chat on WhatsApp" text="Message our team directly." /></a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" onClick={() => trackContactAction("instagram", "home_enquiry_panel")} className={rowClass}><EnquiryRow title="Follow on Instagram" text="Latest products and updates from SG Stonegold." /></a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
