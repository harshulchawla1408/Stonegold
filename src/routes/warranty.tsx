import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/warranty")({
  head: () => pageHead("Warranty Policy", "Warranty coverage for Stonegold products."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Warranty Policy" description="Warranty coverage for Stonegold products." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
