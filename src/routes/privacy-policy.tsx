import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy | SG Stonegold",
      "How SG Stonegold (Stonegold Electricals) handles website enquiries, analytics configuration, third-party font requests, and visitor contact information.",
      {
        path: "/privacy-policy",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ],
      },
    ),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Transparent summary of how information is handled on stonegold.in."
      >
        <Breadcrumbs
          tone="dark"
          className="mt-8"
          items={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}
        />
      </PageHero>

      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <div className="border-l-4 border-primary bg-offwhite p-5 text-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Policy Review Notice
            </p>
            <p className="mt-2 text-sm">
              This page describes the website's actual technical behaviour as deployed. Formal legal
              retention schedules and regulatory disclosures remain subject to final review by the
              business owner.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-foreground">1. Who We Are</h2>
            <p className="mt-3">
              This website ({siteConfig.url}) is operated for{" "}
              <strong className="text-foreground">{siteConfig.name}</strong>, located in{" "}
              {siteConfig.contact.address}. For privacy questions, reach us at{" "}
              <a href={siteConfig.contact.emailHref} className="text-primary underline">
                {siteConfig.contact.email}
              </a>{" "}
              or{" "}
              <a href={siteConfig.contact.phoneHref} className="text-primary underline">
                {siteConfig.contact.phone}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">2. Enquiry &amp; Form Information</h2>
            <p className="mt-3">
              When you fill out the Contact or Become a Dealer forms, you voluntarily provide details
              such as your name, business name, city/state, mobile number, email address, product
              interests, and message. On the current static website deployment, submitting a form
              prepares your message for direct delivery via WhatsApp ({siteConfig.contact.phone}) or
              your own email client ({siteConfig.contact.email}) rather than storing entries in an
              on-site database.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              3. Cookies, Analytics &amp; Third-Party Services
            </h2>
            <p className="mt-3">
              When configured with an active Google Tag Manager or Google Analytics 4 container,
              this website records aggregate interaction and navigation events (such as page views,
              product catalogue browsing, and button clicks) without transmitting visitor names,
              phone numbers, email addresses, or message contents. Standard web server logs (such
              as IP address, browser type, and requested URLs) may be recorded by our hosting server
              for security and reliability, and web fonts are loaded from Google Fonts. If you choose
              to click external links to WhatsApp or Instagram, their respective privacy policies
              apply.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">4. Data Retention &amp; Contact</h2>
            <p className="mt-3">
              Enquiries sent by email or WhatsApp are kept only as long as required to respond to
              your quotation, technical, or dealership request (specific retention timelines are to
              be confirmed by the business owner). To request updates or deletion of correspondence
              you have sent us, email{" "}
              <a href={siteConfig.contact.emailHref} className="text-primary underline">
                {siteConfig.contact.email}
              </a>{" "}
              or visit our{" "}
              <Link to="/contact" className="text-primary underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
