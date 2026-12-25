import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { CableLine } from "@/components/common/CableLine";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { legalNav, siteConfig } from "@/config/site";
import type { CategoryId } from "@/data/products";
import { Button } from "@/components/ui/button";
import {
  trackContactAction,
  trackDealerEnquiryClick,
  trackNxtquikCreditClick,
  trackRequestQuoteClick,
} from "@/lib/analytics";
import { whatsappLink } from "@/lib/enquiry";

const linkClass = "link-underline w-fit hover:text-primary-foreground";
const iconActionClass =
  "inline-flex size-10 items-center justify-center text-silver/80 transition-all duration-300 ease-out hover:text-primary focus-visible:text-primary focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary motion-safe:hover:-translate-y-0.5";

const footerCategories: { id: CategoryId; label: string }[] = [
  { id: "fr-wires-cables", label: "FR Wires & Cables" },
  { id: "green-plus-fr-lsh", label: "Green+ FR-LSH" },
  { id: "voltage-stabilizers", label: "Digital Voltage Stabilizers" },
  { id: "led-flood-lights", label: "GLANZ Flood Lights" },
  { id: "ultra-slim-downlights", label: "Ultra Slim Downlights" },
];

const footerCompany = [
  { label: "About Us", to: "/about" },
  { label: "Quality & Safety", to: "/quality-safety" },
  { label: "Become a Dealer", to: "/become-a-dealer" },
  { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function Footer() {
  return (
    <footer className="overflow-hidden bg-carbon text-silver">
      <div className="hairline-dark border-b">
        <Container className="flex flex-col justify-between gap-8 py-14 sm:py-20 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-silver">Get in touch</p>
            <p className="display-heading mt-5 max-w-2xl font-display text-4xl font-extrabold text-primary-foreground sm:text-6xl">
              Let's power your next project.
            </p>
          </div>
          <Magnetic className="w-fit">
            <Button asChild variant="brand" size="lg">
              <Link to="/contact" onClick={() => trackRequestQuoteClick("footer_banner")}>
                Request a Quote <ArrowUpRight />
              </Link>
            </Button>
          </Magnetic>
        </Container>
      </div>

      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="footer" className="text-primary-foreground" />
          <p className="mt-5 max-w-xs text-sm">{siteConfig.tagline}</p>
          <div className="mt-5 flex items-center gap-1.5">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SG Stonegold on Instagram"
              title="Instagram — @stonegold_electricals"
              onClick={() => trackContactAction("instagram", "footer_icons")}
              className={iconActionClass}
            >
              <Instagram className="size-[18px]" />
            </a>
            <a
              href={whatsappLink("Hello SG Stonegold, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with SG Stonegold on WhatsApp"
              title={`WhatsApp — ${siteConfig.contact.phone}`}
              onClick={() => trackContactAction("whatsapp", "footer_icons")}
              className={iconActionClass}
            >
              <MessageCircle className="size-[18px]" />
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              aria-label={`Call SG Stonegold at ${siteConfig.contact.phone}`}
              title={`Call ${siteConfig.contact.phone}`}
              onClick={() => trackContactAction("phone", "footer_icons")}
              className={iconActionClass}
            >
              <Phone className="size-[18px]" />
            </a>
            <a
              href={siteConfig.contact.emailHref}
              aria-label={`Email SG Stonegold at ${siteConfig.contact.email}`}
              title={`Email ${siteConfig.contact.email}`}
              onClick={() => trackContactAction("email", "footer_icons")}
              className={iconActionClass}
            >
              <Mail className="size-[18px]" />
            </a>
          </div>
        </div>
        <FooterCol title="Products">
          {footerCategories.map((c) => (
            <Link
              key={c.id}
              to="/categories/$categoryId"
              params={{ categoryId: c.id }}
              className={linkClass}
            >
              {c.label}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Company">
          {footerCompany.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              onClick={() => {
                if (i.to === "/become-a-dealer") trackDealerEnquiryClick("footer_company");
              }}
              className={linkClass}
            >
              {i.label}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Get in touch">
          <p>For product enquiries and dealer partnerships.</p>
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackContactAction("phone", "footer_details")}
            className="flex items-center gap-2 transition-colors hover:text-primary-foreground"
          >
            <Phone className="size-4 shrink-0 text-copper" />
            {siteConfig.contact.phone}
          </a>
          <a
            href={siteConfig.contact.emailHref}
            onClick={() => trackContactAction("email", "footer_details")}
            className="flex items-center gap-2 break-all transition-colors hover:text-primary-foreground"
          >
            <Mail className="size-4 shrink-0 text-copper" />
            {siteConfig.contact.email}
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-copper" />
            {siteConfig.contact.address}
          </span>
          <Link
            to="/contact"
            onClick={() => trackRequestQuoteClick("footer_details")}
            className={linkClass}
          >
            Request a Quote
          </Link>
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
        <Container className="flex flex-col items-center gap-4 py-6 text-center text-xs lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:text-left">
          <p className="order-3 text-silver/80 lg:order-1 lg:justify-self-start">
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>

          <a
            href="https://nxtquik.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackNxtquikCreditClick}
            aria-label="Website crafted by NXTQUIK (opens in a new tab)"
            className="group order-2 inline-flex items-center gap-1.5 text-[14px] tracking-[0.04em] text-silver/75 transition-colors duration-300 focus-visible:outline-hidden sm:text-[15px] lg:justify-self-center"
          >
            <span className="transition-colors duration-300 group-hover:text-silver">Crafted by</span>
            <span className="relative font-display font-bold tracking-[0.14em] text-primary-foreground transition-colors duration-300 group-hover:text-primary group-focus-visible:text-primary after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100">
              NXTQUIK
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 text-primary-foreground/85 transition-all duration-300 ease-out group-hover:text-primary group-focus-visible:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>

          <nav
            aria-label="Legal"
            className="order-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:order-3 lg:justify-end lg:justify-self-end"
          >
            {legalNav.map((l, idx) => (
              <span key={l.to} className="inline-flex items-center gap-4">
                {idx > 0 && <span aria-hidden="true" className="text-silver/30">|</span>}
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </span>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-5 font-display text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground">
        {title}
      </p>
      <div className="flex flex-col gap-3 text-sm">{children}</div>
    </div>
  );
}
