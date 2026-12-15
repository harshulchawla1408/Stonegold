export type ClipQuality = "full" | "lite" | "still";

export interface DeviceHints {
  /** Phone or tablet sized screen. */
  narrow: boolean;
  /** The visitor switched on their browser's data saver. */
  saveData: boolean;
  /** Network Information effective type, when the browser reports one. */
  effectiveType?: string;
}

/** Which version of a background clip a device gets. Posters always show first. */
export function chooseClipQuality({ narrow, saveData, effectiveType }: DeviceHints): ClipQuality {
  if (saveData || effectiveType === "slow-2g" || effectiveType === "2g") return "still";
  if (narrow || effectiveType === "3g") return "lite";
  return "full";
}

/** Reads the hints from the browser. Call only after mount. */
export function readDeviceHints(): DeviceHints {
  const narrow = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 1023px)").matches;
  const hints: DeviceHints = { narrow, saveData: false };
  if (!("connection" in navigator)) return hints;
  const connection: unknown = navigator.connection;
  if (typeof connection !== "object" || connection === null) return hints;
  if ("saveData" in connection && connection.saveData === true) hints.saveData = true;
  if ("effectiveType" in connection && typeof connection.effectiveType === "string") hints.effectiveType = connection.effectiveType;
  return hints;
}
