import { useEffect, useState } from "react";

/** False on the server and first render; decided after mount. */
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** Pointer effects (magnetic buttons): large pointer-driven screens whose visitor accepts motion. */
export function useEnhancedMotion() {
  return useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
}

/** Scroll-driven scenes: any screen tall enough to pin a scene, when motion is accepted. */
export function useScrollScenes() {
  return useMediaQuery("(min-height: 600px) and (prefers-reduced-motion: no-preference)");
}

/** Phone and tablet compositions of a scroll scene. */
export function useCompactLayout() {
  return useMediaQuery("(max-width: 1023px)");
}

/** Touch screens with motion accepted: effects that hover triggers on desktop follow the scroll instead. */
export function useTouchMotion() {
  return useMediaQuery("(hover: none) and (prefers-reduced-motion: no-preference)");
}
