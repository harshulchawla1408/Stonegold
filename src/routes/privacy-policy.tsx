import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, PageHero } from "@/components/layout/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy Policy", "How Stonegold Electricals collects and uses information."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How Stonegold Electricals collects and uses information." />
      <ComingSoon note="This page is being crafted in an upcoming phase." />
    </>
  );
}
