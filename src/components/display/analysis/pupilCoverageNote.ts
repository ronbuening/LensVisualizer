/** Shared exit-pupil coverage text for the drawer and the comparison overlay. */
import type { BothPupilAberrationProfiles } from "../../../optics/analysis.js";

type ExitPupilSamples = BothPupilAberrationProfiles["xp"]["samples"];

export function exitPupilCoverageNote(samples: ExitPupilSamples): string | null {
  const firstMissing = samples.find((sample) => sample.xpShiftMm === null);
  if (!firstMissing) return null;
  const lastMeasured = samples.findLast((sample) => sample.xpShiftMm !== null);
  const field = (sample: ExitPupilSamples[number]) =>
    `${sample.fieldDeg.toFixed(2)}° (${Number((sample.fieldFrac * 100).toFixed(2))}%`;
  const reason =
    firstMissing.reason === "incomplete-annulus-pair"
      ? "the annulus ray pair is incomplete"
      : "the annulus rays do not define a finite pupil shift";
  const firstGap = `The first missing sample is at ${field(firstMissing)}), where ${reason}.`;
  if (!lastMeasured) return `Exit-pupil shift is unavailable. ${firstGap}`;
  if (lastMeasured.fieldFrac === 1) return firstGap;
  return `Exit-pupil profile ends at ${field(lastMeasured)} of the half-field). ${firstGap}`;
}
