import { useEffect, useState } from "react";
import { chooseClipQuality, readDeviceHints, type ClipQuality } from "@/lib/clip-quality";

/** Null until the page has finished loading, so clips never compete with the first paint. */
export function useClipQuality() {
  const [quality, setQuality] = useState<ClipQuality | null>(null);
  useEffect(() => {
    const decide = () => setQuality(chooseClipQuality(readDeviceHints()));
    if (document.readyState === "complete") {
      decide();
      return;
    }
    window.addEventListener("load", decide, { once: true });
    return () => window.removeEventListener("load", decide);
  }, []);
  return quality;
}
