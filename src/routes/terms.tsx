import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms & Conditions", "The terms that govern use of the Stonegold website."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="The terms that govern use of the Stonegold website." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
