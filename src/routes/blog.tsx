import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => pageHead("Insights & Guides", "Wiring guides, safety tips and product news from Stonegold."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Insights & Guides" description="Wiring guides, safety tips and product news from Stonegold." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
