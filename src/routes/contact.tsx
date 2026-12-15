import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact & Quotes", "Request a quote or speak with our team about your project."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact & Quotes" description="Request a quote or speak with our team about your project." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
