import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CinematicVideo } from "@/components/common/CinematicVideo";

const viewport = vi.hoisted(() => ({ visible: true }));
vi.mock("motion/react", () => ({ useInView: () => viewport.visible }));
const media = { still: "/poster.jpg", video: "/existing.mp4", alt: "Existing product" };
const play = vi.fn<() => Promise<void>>();
const pause = vi.fn<() => void>();

function getVideo(container: HTMLElement) {
  const video = container.querySelector("video");
  if (!video) throw new Error("Missing background video");
  return video;
}

describe("Cinematic video playback", () => {
  beforeEach(() => {
    viewport.visible = true;
    play.mockReset().mockResolvedValue();
    pause.mockReset();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it("does not load inactive clips until preparation is requested", () => {
    const view = render(<CinematicVideo media={media} active={false} />);
    expect(getVideo(view.container).getAttribute("src")).toBeNull();
    view.rerender(<CinematicVideo media={media} active={false} prepare />);
    expect(getVideo(view.container).getAttribute("src")).toBe("/existing.mp4");
    expect(play).not.toHaveBeenCalled();
  });

  it("plays the active clip only in the viewport and pauses it on exit", () => {
    const view = render(<CinematicVideo media={media} active />);
    const video = getVideo(view.container);
    fireEvent.canPlay(video);
    expect(play).toHaveBeenCalledTimes(1);
    viewport.visible = false;
    view.rerender(<CinematicVideo media={media} active />);
    expect(pause).toHaveBeenCalled();
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("pauses other clips when one starts playing", () => {
    const view = render(<><CinematicVideo media={media} active /><CinematicVideo media={media} active={false} /></>);
    const videos = view.container.querySelectorAll("video");
    const other = videos.item(1);
    const otherPause = vi.spyOn(other, "pause").mockClear();
    fireEvent.playing(getVideo(view.container));
    expect(otherPause).toHaveBeenCalledTimes(1);
  });
});