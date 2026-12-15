import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import type { ShowcaseMedia } from "@/data/homeMedia";
import { useClipQuality } from "@/hooks/use-clip-quality";
import { cn } from "@/lib/utils";

/** Poster-first, viewport-aware background media. A playing clip owns playback. */
export function CinematicVideo({ media, active, prepare = false, priority = false, className }: { media: ShowcaseMedia; active: boolean; prepare?: boolean; priority?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  // Decided once the page has loaded: phones and slow connections get the lighter file, data saver keeps the poster.
  const quality = useClipQuality();
  const clip = quality === "full" ? media.video : quality === "lite" ? media.videoLite ?? media.video : undefined;

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active && inView && visible && ready && !failed) {
      video.play().catch(() => setFailed(true));
    } else video.pause();
    return () => video.pause();
  }, [active, inView, visible, ready, failed]);

  return (
    <>
      <img src={media.still} alt={media.alt} width={1600} height={900} fetchPriority={priority ? "high" : "low"} loading={priority ? "eager" : "lazy"} className={cn("absolute inset-0 size-full object-cover", className)} />
      <video
        ref={ref}
        src={clip && (active || prepare || ready) ? clip : undefined}
        aria-hidden="true"
        muted loop playsInline
        preload={active ? "auto" : prepare ? "metadata" : "none"}
        disablePictureInPicture
        onCanPlay={() => setReady(true)}
        onError={() => setFailed(true)}
        onPlaying={(event) => {
          const current = event.currentTarget;
          document.querySelectorAll("video").forEach((video) => { if (video !== current) video.pause(); });
        }}
        className={cn("absolute inset-0 size-full object-cover transition-opacity duration-700", ready && !failed ? "opacity-100" : "opacity-0", className)}
      />
    </>
  );
}