import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { CableLine } from "@/components/common/CableLine";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { legalNav, mainNav, siteConfig } from "@/config/site";
import { categories } from "@/data/products";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/enquiry";

const linkClass = "link-underline w-fit hover:text-primary-foreground";
const socialClass = "inline-flex size-10 items-center justify-center border border-silver/30 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-carbon text-silver">
      <div className="hairline-dark border-b">
        <Container className="flex flex-col justify-between gap-8 py-14 sm:py-20 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-silver">Get in touch</p>
            <p className="display-heading mt-5 max-w-2xl font-display text-4xl font-extrabold text-primary-foreground sm:text-6xl">Let's power your next project.</p>
          </div>
          <Magnetic className="w-fit">
            <Button asChild variant="brand" size="lg"><Link to="/contact">Request a Quote <ArrowUpRight /></Link></Button>
          </Magnetic>
        </Container>
      </div>

      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="text-primary-foreground" />
          <p className="mt-5 max-w-xs text-sm">{siteConfig.tagline}</p>
          <div className="mt-5 flex gap-2">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialClass}><Instagram className="size-4" /></a>
            <a href={whatsappLink("Hello Stonegold Electricals, I would like to make an enquiry.")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={socialClass}><MessageCircle className="size-4" /></a>
          </div>
        </div>
        <FooterCol title="Products">
          {categories.map((c) => (
            <Link key={c.id} to="/categories/$categoryId" params={{ categoryId: c.id }} className={linkClass}>{c.name}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Company">
          {mainNav.map((i) => (
            <Link key={i.to} to={i.to} className={linkClass}>{i.label}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Get in touch">
          <p>For product enquiries and dealer partnerships.</p>
          {siteConfig.contact.phone && <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2"><Phone className="size-4 shrink-0 text-copper" />{siteConfig.contact.phone}</a>}
          {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 break-all"><Mail className="size-4 shrink-0 text-copper" />{siteConfig.contact.email}</a>}
          {siteConfig.contact.address && <span className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-copper" />{siteConfig.contact.address}</span>}
          <Link to="/contact" className={linkClass}>Request a Quote</Link>
        </FooterCol>
      </Container>

      <CableLine className="opacity-70" />
      <motion.p
        aria-hidden="true"
        initial={{ y: "35%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="wordmark select-none whitespace-nowrap text-center font-display font-extrabold"
      >
        STONEGOLD
      </motion.p>

      <div className="hairline-dark border-t">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {legalNav.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>{l.label}</Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-5 font-display text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground">{title}</p>
      <div className="flex flex-col gap-3 text-sm">{children}</div>
    </div>
  );
}
