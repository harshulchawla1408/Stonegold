import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import type { ShowcaseMedia } from "@/data/homeMedia";
import { useClipQuality } from "@/hooks/use-clip-quality";
import { trackVideoMilestone } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Poster-first, viewport-aware background media. A playing clip owns playback. */
export function CinematicVideo({
  media,
  active,
  prepare = false,
  priority = false,
  trackVideoName,
  className,
}: {
  media: ShowcaseMedia;
  active: boolean;
  prepare?: boolean;
  priority?: boolean;
  /** Only set for intentional product/category showcases; keep unset for auto-looping hero slides. */
  trackVideoName?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const trackedStart = useRef(false);
  const trackedMilestones = useRef<Set<number>>(new Set());
  const trackedComplete = useRef(false);
  const prevTime = useRef(0);

  const quality = useClipQuality();
  const clip = quality === "full" ? media.video : quality === "lite" ? media.videoLite ?? media.video : undefined;

  useEffect(() => {
    trackedStart.current = false;
    trackedMilestones.current.clear();
    trackedComplete.current = false;
    prevTime.current = 0;
  }, [trackVideoName]);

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
      <img
        src={media.still}
        alt={media.alt}
        width={1600}
        height={900}
        fetchPriority={priority ? "high" : "low"}
        loading={priority ? "eager" : "lazy"}
        className={cn("absolute inset-0 size-full object-cover", className)}
      />
      <video
        ref={ref}
        src={clip && (active || prepare || ready) ? clip : undefined}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload={active ? "auto" : prepare ? "metadata" : "none"}
        disablePictureInPicture
        onCanPlay={() => setReady(true)}
        onError={() => setFailed(true)}
        onTimeUpdate={(event) => {
          if (!trackVideoName) return;
          const video = event.currentTarget;
          if (!video.duration || Number.isNaN(video.duration)) return;
          const pct = Math.round((video.currentTime / video.duration) * 100);
          for (const threshold of [25, 50, 75]) {
            if (pct >= threshold && !trackedMilestones.current.has(threshold)) {
              trackedMilestones.current.add(threshold);
              trackVideoMilestone("video_progress", trackVideoName, threshold);
            }
          }
          if ((pct >= 95 || video.currentTime < prevTime.current) && !trackedComplete.current && prevTime.current > 0) {
            trackedComplete.current = true;
            trackVideoMilestone("video_complete", trackVideoName, 100);
          }
          prevTime.current = video.currentTime;
        }}
        onPlaying={(event) => {
          const current = event.currentTarget;
          document.querySelectorAll("video").forEach((video) => {
            if (video !== current) video.pause();
          });
          if (trackVideoName && !trackedStart.current) {
            trackedStart.current = true;
            trackVideoMilestone("video_start", trackVideoName);
          }
        }}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-700",
          ready && !failed ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </>
  );
}
