import { describe, expect, it } from "vitest";
import { chooseClipQuality } from "@/lib/clip-quality";

describe("Background clip quality", () => {
  it("gives desktops on a good connection the full clip", () => {
    expect(chooseClipQuality({ narrow: false, saveData: false, effectiveType: "4g" })).toBe("full");
    expect(chooseClipQuality({ narrow: false, saveData: false })).toBe("full");
  });
  it("gives phones and 3g connections the lighter clip", () => {
    expect(chooseClipQuality({ narrow: true, saveData: false, effectiveType: "4g" })).toBe("lite");
    expect(chooseClipQuality({ narrow: false, saveData: false, effectiveType: "3g" })).toBe("lite");
  });
  it("keeps the poster for data saver and very slow connections", () => {
    expect(chooseClipQuality({ narrow: true, saveData: true, effectiveType: "4g" })).toBe("still");
    expect(chooseClipQuality({ narrow: false, saveData: false, effectiveType: "2g" })).toBe("still");
  });
});
