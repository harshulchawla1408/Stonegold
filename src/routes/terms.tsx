import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions | SG Stonegold",
      "Terms governing the use of the SG Stonegold (Stonegold Electricals) product catalogue and enquiry website.",
      {
        path: "/terms",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms" },
          ]),
        ],
      },
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Terms governing the use of the Stonegold Electricals catalogue and enquiry platform."
      >
        <Breadcrumbs
          tone="dark"
          className="mt-8"
          items={[{ label: "Home", to: "/" }, { label: "Terms & Conditions" }]}
        />
      </PageHero>

      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <div className="border-l-4 border-primary bg-offwhite p-5 text-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Owner Review Notice
            </p>
            <p className="mt-2 text-sm">
              These general website terms reflect the current catalogue and enquiry operation of{" "}
              {siteConfig.url}. Specific commercial supply, return, or trade terms are governed by
              approved quotations and invoices issued by {siteConfig.name}.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-foreground">1. Catalogue &amp; Enquiry Purpose</h2>
            <p className="mt-3">
              {siteConfig.url} operates as an informational product catalogue and enquiry platform
              for {siteConfig.name}. Displaying a product on this website does not constitute a
              binding online sale, stock guarantee, or commercial offer. This website does not
              process online orders or payments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">2. Product Information</h2>
            <p className="mt-3">
              Published technical specifications are based on supplied product packaging. Pricing,
              stock availability, packaging variants, and delivery schedules are confirmed directly
              through official quotations from our team.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">3. Electrical Installation Safety</h2>
            <p className="mt-3">
              Educational resources on this site are provided for general reference only. Electrical
              wiring, stabilizer connections, and outdoor lighting installations must be carried out
              by qualified, licensed electricians in accordance with applicable safety regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">4. Intellectual Property</h2>
            <p className="mt-3">
              The SG Stonegold trademark, packaging artwork, product photography, and website copy
              are the property of {siteConfig.name} and may not be reproduced for commercial
              misrepresentation without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">5. Contact</h2>
            <p className="mt-3">
              Questions regarding these terms may be sent to{" "}
              <a href={siteConfig.contact.emailHref} className="text-primary underline">
                {siteConfig.contact.email}
              </a>{" "}
              or submitted via our{" "}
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
