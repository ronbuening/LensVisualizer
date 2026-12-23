/** Shared exit-pupil coverage text for the drawer and the comparison overlay. */
import type { BothPupilAberrationProfiles } from "../../../optics/analysis.js";
import { sentences } from "../../../i18n/lists.js";
import { msg } from "../../../i18n/viewerMsg.js";

type ExitPupilSamples = BothPupilAberrationProfiles["xp"]["samples"];

export function exitPupilCoverageNote(samples: ExitPupilSamples): string | null {
  const firstMissing = samples.find((sample) => sample.xpShiftMm === null);
  if (!firstMissing) return null;
  const lastMeasured = samples.findLast((sample) => sample.xpShiftMm !== null);
  const missing = {
    field: msg("vignetting.pupils.gapField", {
      angle: firstMissing.fieldDeg.toFixed(2),
      share: Number((firstMissing.fieldFrac * 100).toFixed(2)),
    }),
  };
  const firstGap =
    firstMissing.reason === "incomplete-annulus-pair"
      ? msg("vignetting.pupils.gapPair", missing)
      : msg("vignetting.pupils.gapUndefined", missing);
  if (!lastMeasured) return sentences([msg("vignetting.pupils.noExit"), firstGap]);
  if (lastMeasured.fieldFrac === 1) return firstGap;
  const end = msg("vignetting.pupils.exitEnds", {
    angle: lastMeasured.fieldDeg.toFixed(2),
    share: Number((lastMeasured.fieldFrac * 100).toFixed(2)),
  });
  return sentences([end, firstGap]);
}
