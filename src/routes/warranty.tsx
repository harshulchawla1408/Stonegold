import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/warranty")({
  head: () =>
    pageHead(
      "Warranty Policy | SG Stonegold",
      "Official warranty verification guidance for SG Stonegold (Stonegold Electricals) wires, stabilizers, and LED lighting.",
      {
        path: "/warranty",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Warranty Policy", path: "/warranty" },
          ]),
        ],
      },
    ),
  component: WarrantyPage,
});

function WarrantyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Warranty Policy"
        description="Product-specific warranty verification and support guidance for Stonegold Electricals."
      >
        <Breadcrumbs
          tone="dark"
          className="mt-8"
          items={[{ label: "Home", to: "/" }, { label: "Warranty Policy" }]}
        />
      </PageHero>

      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <div className="border-l-4 border-primary bg-offwhite p-5 text-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Pending Business Owner Approval
            </p>
            <p className="mt-2 text-sm">
              Product-specific warranty durations, claim procedures, and replacement terms vary by
              product category and are subject to formal approval and publication by{" "}
              {siteConfig.name}. We do not publish unconfirmed warranty durations on this page.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              1. How Warranty Terms Are Confirmed
            </h2>
            <p className="mt-3">
              Warranty eligibility and coverage for Stonegold wires &amp; cables, digital voltage
              stabilizers, GLANZ flood lights, and ultra slim downlights are governed strictly by
              the official warranty terms printed on the applicable product documentation or stated
              on your authorized dealer invoice / Stonegold quotation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              2. Retaining Proof of Purchase
            </h2>
            <p className="mt-3">
              Customers and trade buyers should retain their purchase invoice, product model number,
              and original packaging identification when requesting support or warranty
              verification.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">3. Verify Coverage Directly</h2>
            <p className="mt-3">
              To confirm the applicable warranty terms for a specific Stonegold product or batch,
              please contact our team in {siteConfig.contact.address}:
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium text-foreground">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 border px-4 py-2.5 hover:border-primary hover:text-primary"
              >
                <Phone className="size-4 text-primary" /> {siteConfig.contact.phone}
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex items-center gap-2 border px-4 py-2.5 hover:border-primary hover:text-primary"
              >
                <Mail className="size-4 text-primary" /> {siteConfig.contact.email}
              </a>
            </div>
            <div className="mt-6">
              <Button asChild variant="brand" size="lg">
                <Link to="/contact" search={{ type: "General enquiry" }}>
                  Contact Stonegold Support <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
