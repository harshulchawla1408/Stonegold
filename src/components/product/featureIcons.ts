import { BadgeCheck, Cable, Cpu, Droplets, Flame, Gauge, House, Layers, Leaf, Lightbulb, Minimize2, Shield, ShieldAlert, Sun, Wind, Zap, type LucideIcon } from "lucide-react";
import type { FeatureIcon } from "@/data/products";

/** Maps the icon keys stored in product data to icons. */
export const featureIcons: Record<FeatureIcon, LucideIcon> = {
  flame: Flame,
  layers: Layers,
  "badge-check": BadgeCheck,
  leaf: Leaf,
  home: House,
  shield: Shield,
  "shield-alert": ShieldAlert,
  zap: Zap,
  cpu: Cpu,
  gauge: Gauge,
  droplets: Droplets,
  sun: Sun,
  lightbulb: Lightbulb,
  wind: Wind,
  cable: Cable,
  minimize: Minimize2,
};
