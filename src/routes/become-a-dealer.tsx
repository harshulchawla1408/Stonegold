import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/become-a-dealer")({
  head: () => pageHead("Become a Dealer", "Grow your business with a premium electrical brand."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Partnership" title="Become a Dealer" description="Grow your business with a premium electrical brand." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
