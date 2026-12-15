import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Stonegold", "Engineering safer wiring for Indian homes, offices and industry."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Our story" title="About Stonegold" description="Engineering safer wiring for Indian homes, offices and industry." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
