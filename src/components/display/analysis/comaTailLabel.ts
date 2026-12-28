import type { ComaTailDirection } from "../../../optics/analysis.js";
import { msg } from "../../../i18n/viewerMsg.js";

const TAIL_LABEL: Record<ComaTailDirection, string> = {
  "toward-edge": msg("coma.tail.edge"),
  "toward-center": msg("coma.tail.center"),
  balanced: msg("coma.tail.balanced"),
};

/** Say which way a coma spot's tail points. */
export function comaTailLabel(direction: ComaTailDirection | null | undefined): string {
  return direction ? TAIL_LABEL[direction] : msg("charts.notAvailable");
}
