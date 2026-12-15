import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/quality-safety")({
  head: () => pageHead("Quality & Safety", "ISI marked, flame retardant and tested for every installation."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Standards" title="Quality & Safety" description="ISI marked, flame retardant and tested for every installation." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
