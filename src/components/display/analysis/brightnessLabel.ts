import type { BokehBrightnessCharacter } from "../../../optics/analysis.js";
import { msg } from "../../../i18n/viewerMsg.js";

/** Say where a blur disk is brightest: "edge-bright", "center-bright" or "neutral". */
export const BRIGHTNESS_LABEL: Record<BokehBrightnessCharacter, string> = {
  "edge-bright": msg("charts.edgeBright"),
  "center-bright": msg("charts.centerBright"),
  neutral: msg("charts.neutral"),
};
