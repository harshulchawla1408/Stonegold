import redWire from "@/assets/home/hero-red-wire.jpg";
import greenWire from "@/assets/home/hero-green-wire.jpg";
import stabilizer from "@/assets/home/hero-stabilizer.jpg";
import floodLight from "@/assets/home/hero-flood-light.jpg";
import redWireClip from "@/assets/home/hero-red-wire.mp4";
import greenWireClip from "@/assets/home/hero-green-wire.mp4";
import stabilizerClip from "@/assets/home/hero-stabilizer.mp4";
import floodLightClip from "@/assets/home/hero-flood-light.mp4";
import redWireLite from "@/assets/home/hero-red-wire-lite.mp4";
import greenWireLite from "@/assets/home/hero-green-wire-lite.mp4";
import stabilizerLite from "@/assets/home/hero-stabilizer-lite.mp4";
import floodLightLite from "@/assets/home/hero-flood-light-lite.mp4";
import downlight from "@/assets/home/slim-downlight.jpg";

/** Cinematic stills (and optional looping clips) used on the homepage, keyed by product slug. */
export interface ShowcaseMedia {
  still: string;
  video?: string;
  /** The same clip at a smaller size, for phones and slow connections. */
  videoLite?: string;
  alt: string;
}

export const showcaseMedia: Record<string, ShowcaseMedia> = {
  "fr-multistrand-wire": { still: redWire, video: redWireClip, videoLite: redWireLite, alt: "Coil of red FR wire with exposed copper strands" },
  "green-fr-lsh-wire": { still: greenWire, video: greenWireClip, videoLite: greenWireLite, alt: "Coil of green FR-LSH wire with exposed copper strands" },
  "digital-voltage-stabilizer": { still: stabilizer, video: stabilizerClip, videoLite: stabilizerLite, alt: "Digital voltage stabilizer with glowing voltage display" },
  "glanz-flood-light-50w": { still: floodLight, video: floodLightClip, videoLite: floodLightLite, alt: "LED flood light shining through rain at night" },
};

export const downlightStill = downlight;
