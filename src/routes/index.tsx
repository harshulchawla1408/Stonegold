import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FlagshipStory } from "@/components/home/FlagshipStory";
import { HomeHero } from "@/components/home/HomeHero";
import { PartnerContact } from "@/components/home/PartnerContact";
import { RangeBento } from "@/components/home/RangeBento";
import { SectionDivider } from "@/components/home/SectionDivider";
import { Solutions } from "@/components/home/Solutions";
import { ValueStrip } from "@/components/home/ValueStrip";
import { WhyStonegold } from "@/components/home/WhyStonegold";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Powering Tomorrow. Today.", "Stonegold Electricals: flame retardant FR and FR-LSH wires and cables, digital voltage stabilizers and LED lighting."),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <HomeHero />
      <ValueStrip />
      <FlagshipStory />
      <SectionDivider />
      <RangeBento />
      <FeaturedProducts />
      <WhyStonegold />
      <Solutions />
      <PartnerContact />
    </MotionConfig>
  );
}
