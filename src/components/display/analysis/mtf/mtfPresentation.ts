/** Shared chart/table/export policy: numerical estimates require an explicit diagnostic view. */
import { formatFNumber } from "../../../../optics/optics.js";
import type { MtfFrequencyField, MtfPixelPitch } from "../../../../utils/state/mtfPreferences.js";
import type {
  MtfAxialVignetting,
  MtfFieldResult,
  MtfFocusMode,
  MtfResult,
  MtfSweepSample,
  MtfTargetPlane,
  MtfTilt,
} from "../../../../types/mtf.js";
import { msg, PAGE_WORDS, type Words } from "../../../../i18n/viewerMsg.js";
import { formatDistanceM } from "../../../../optics/optics.js";

/** The same target identification appears above the chart and in its image export. */
export function mtfTiltLabel(tilt: MtfTilt): string {
  return msg("mtf.target.header", {
    tilt: `${tilt.tiltDeg < 0 ? "−" : "+"}${Math.abs(tilt.tiltDeg)}`,
    target: msg(tilt.mode === "scheimpflug" ? "mtf.target.scheimpflug" : "mtf.target.parallel"),
  });
}

export function mtfTargetLabel(target: MtfTargetPlane): string {
  if (target.kind === "infinity") return msg("mtf.conjugate.atInfinity");
  if (target.kind === "unavailable") return msg("mtf.target.undefined");
  // A sensor-parallel subject has no hinge. Its distance is the camera's own depth.
  if (target.hingeDistanceMm === undefined)
    return msg("mtf.target.facing", { distance: formatDistanceM(target.distanceMm / 1000) });
  const hinge = formatDistanceM(target.hingeDistanceMm / 1000);
  return target.parallelToAxis
    ? msg("mtf.target.alongAxis", { hinge })
    : msg("mtf.target.inclined", { angle: Math.abs(target.angleDeg).toFixed(1), hinge });
}

/** Numerical status of a field, or of one point of a sweep. */
export const MTF_STATUS_LABEL = {
  converged: msg("mtf.status.converged"),
  unconverged: msg("mtf.status.unconverged"),
  unavailable: msg("mtf.status.unavailable"),
  pending: msg("mtf.status.pending"),
  withheld: msg("mtf.status.withheld"),
  error: msg("mtf.status.error"),
};

/** Image plane requested or applied. */
export const MTF_PLANE_LABEL: Record<MtfFocusMode | "held", string> = {
  auto: msg("mtf.focus.modeAuto"),
  design: msg("mtf.focus.modeDesign"),
  "best-axial": msg("mtf.focus.modeBest"),
  held: msg("mtf.focus.modeHeld"),
};

/**
 * Name the numerical status without implying physical accuracy.
 * @param field - sampled field, including its unavailable reason
 * @returns status label shared by detailed field readouts
 */
export function mtfFieldStatusLabel(field: MtfFieldResult): string {
  if (field.partialConvergence) return msg("mtf.target.partial");
  return field.reason === "outside-modeled-field" ? msg("mtf.status.outsideModel") : MTF_STATUS_LABEL[field.status];
}

/**
 * Label the frequency band whose sampled grid changes meet the convergence tolerance.
 * @param field - sampled field with its reported stable band
 * @returns frequency in lp/mm, or an explicit absent-band label
 */
export function mtfStableThroughLabel(field: MtfFieldResult): string {
  return field.convergedThroughLpMm === null ? msg("mtf.notEstablished") : `${field.convergedThroughLpMm} lp/mm`;
}

/** Show the verified band of a converged field, including when higher frequencies fail the phase check. */
export function mtfValueVisible(field: MtfFieldResult, frequency: number, diagnostic = false): boolean {
  if (field.status !== "converged" && field.status !== "unconverged") return false;
  if (diagnostic) return true;
  return (
    (field.status === "converged" || field.partialConvergence === true) &&
    field.convergedThroughLpMm !== null &&
    frequency <= field.convergedThroughLpMm
  );
}

export const MTF_DIFFRACTION_LIMIT_LABEL = msg("mtf.limitLabel");
export const MTF_NYQUIST_NOTE = msg("mtf.nyquistNote");

/**
 * Read a reference value only where its aberrated curve is disclosed.
 * @param field - field carrying the traced-pupil reference
 * @param axis - sagittal or tangential response
 * @param index - frequency index in the result
 * @param frequency - spatial frequency in lp/mm
 * @param diagnostic - include explicitly disclosed numerical estimates
 * @returns reference MTF, or null where withheld or absent
 */
export function mtfLimitValue(
  field: MtfFieldResult,
  axis: "sagittal" | "tangential",
  index: number,
  frequency: number,
  diagnostic = false,
): number | null {
  return mtfValueVisible(field, frequency, diagnostic) ? (field.diffractionLimit?.[axis][index] ?? null) : null;
}

/**
 * Resolve a stored field against the current result without changing the reader's saved choice.
 * @param result - current computed fields, if available
 * @param choice - stored fraction of reference height or overview
 * @returns matching fraction, or overview when absent
 */
export function resolveMtfFrequencyField(result: MtfResult | null, choice: MtfFrequencyField): MtfFrequencyField {
  return typeof choice === "number" && result?.fields.some((field) => field.fieldFraction === choice)
    ? choice
    : "overview";
}

/** Keep the overview's center, half-height and outermost fields in fixed series slots. */
export function mtfFrequencyFields(
  fields: readonly MtfFieldResult[],
  choice: MtfFrequencyField,
): readonly (MtfFieldResult | undefined)[] {
  if (typeof choice === "number") return [fields.find((field) => field.fieldFraction === choice)];
  const available = fields.filter((field) => field.status === "converged" || field.status === "unconverged");
  if (fields.some((field) => field.sensorHeightMm !== undefined))
    return [-1, 0, 1].map((f) => available.find((field) => field.fieldFraction === f));
  const outermost = available.reduce<MtfFieldResult | undefined>(
    (outer, field) => (!outer || field.fieldFraction > outer.fieldFraction ? field : outer),
    undefined,
  );
  return [
    available.find((field) => field.fieldFraction === 0),
    available.find((field) => Math.abs(field.fieldFraction - 0.5) < 1e-9),
    outermost && outermost.fieldFraction > 0.5 ? outermost : undefined,
  ];
}

export function mtfFrequencyFieldLabel(fraction: number, overview: boolean): string {
  if (overview && fraction === 0) return msg("charts.center");
  if (overview && fraction === 1) return msg("mtf.edge");
  return `${(fraction * 100).toFixed(0)} %`;
}

/**
 * Match the frequency view's overview at the charted aperture, keeping its fields fixed during a sweep.
 * @param result - charted result used to identify the outermost available field
 * @param choice - selected reference-height fraction or overview
 * @returns selected fractions in increasing order
 */
export function mtfSweepFields(result: MtfResult | null, choice: MtfFrequencyField): number[] {
  const selected = resolveMtfFrequencyField(result, choice);
  if (typeof selected === "number") return [selected];
  if (result?.support.shiftedSensor) return [-1, 0, 1];
  const edge = mtfFrequencyFields(result?.fields ?? [], selected)[2];
  return [0, 0.5, ...(edge ? [edge.fieldFraction] : [])];
}

/**
 * Count numerical points (one S/T pair), including frequencies outside a field's stable band.
 * @param sample - computed or reserved aperture
 * @param fraction - fixed reference-height field
 * @param frequency - charted spatial frequency in lp/mm
 * @returns numerical availability, independent of diagnostic disclosure
 */
export function mtfSweepPointStatus(
  sample: MtfSweepSample,
  fraction: number,
  frequency: number,
): keyof typeof MTF_STATUS_LABEL {
  if (sample.error) return "error";
  if (sample.blocked) return "withheld";
  if (!sample.result) return "pending";
  const field = mtfSweepField(sample, fraction);
  if (!field)
    return sample.edgeOverview && fraction === 1 && sample.result.fields.length
      ? "unavailable"
      : sample.result.support.available
        ? "pending"
        : "unavailable";
  if (field.status === "converged" || field.partialConvergence)
    return mtfValueVisible(field, frequency) ? "converged" : "unconverged";
  return field.status;
}

/**
 * Label the pixel-grid Nyquist frequency (one cycle per two pixel pitches).
 * @param pitch - pixel pitch in µm
 * @returns sampling reference label in lp/mm
 */
export function mtfNyquistLabel(pitch: MtfPixelPitch): string {
  const frequency = 500 / pitch;
  return msg("mtf.nyquist", { pitch, frequency: Number.isInteger(frequency) ? frequency : frequency.toFixed(1) });
}

/**
 * Resolve a shared field slot; zoom overview's edge belongs to each station's own modeled field.
 * @param sample - aperture or zoom result
 * @param fraction - reference fraction, with 1 naming the zoom overview edge
 * @returns field in this sample, or undefined while pending/unsupported
 */
export function mtfSweepField(sample: MtfSweepSample, fraction: number): MtfFieldResult | undefined {
  if (sample.blocked || sample.error) return undefined;
  if (sample.edgeOverview && fraction === 1) {
    return sample.result?.fields.find((f) => f.fieldFraction === sample.edge?.fieldFraction);
  }
  return sample.result?.fields.find((f) => f.fieldFraction === fraction);
}

/**
 * Identify the physical height behind a sweep series at one station.
 * @param sample - aperture or zoom station, including its selected overview edge
 * @param fraction - fixed fraction, or the overview edge slot
 * @returns actual fraction and image height, with the edge named explicitly
 */
export function mtfSweepFieldLabel(sample: MtfSweepSample, fraction: number): string {
  const field = mtfSweepField(sample, fraction);
  if (!field) return "";
  const height = field.sensorHeightMm ?? field.imageHeightMm ?? field.targetImageHeightMm;
  const position = `${(field.fieldFraction * 100).toFixed(0)} %${height !== null ? ` · ${height.toFixed(3)} mm` : ""}`;
  return sample.edgeOverview && fraction === 1 ? msg("mtf.edgeAt", { position }) : position;
}

/**
 * Share the axis coordinate across chart, table and export.
 * @param sample - aperture or zoom station
 * @returns marked f-number or design focal length in mm
 */
export function mtfSweepX(sample: MtfSweepSample): number {
  return sample.focalLengthMm ?? sample.fNumber;
}

/**
 * Label a sample without implying its design focal length is its computed EFL.
 * @param sample - aperture or zoom station
 * @returns axis value with units
 */
export function mtfSweepLabel(sample: MtfSweepSample): string {
  return sample.focalLengthMm === undefined ? `f/${formatFNumber(sample.fNumber)}` : `${sample.focalLengthMm} mm`;
}

/** What a sweep holds fixed and what it finds again at each station. */
export type MtfSweepPolicy =
  | { view: "zoom"; focus: MtfFocusMode; ownField: boolean }
  /** `held` keeps the charted aperture's image plane at every aperture. */
  | { view: "aperture"; held: boolean };

/**
 * Describe a sweep for its chart, table and exported files.
 * @param policy - image plane and field reference of the sweep
 * @param words - language to word it in
 * @returns one or more whole sentences
 */
export function mtfSweepCaption(policy: MtfSweepPolicy, { msg, sentences }: Words = PAGE_WORDS): string {
  if (policy.view === "aperture")
    return msg(policy.held ? "mtf.caption.apertureHeld" : "mtf.caption.apertureRefocused");
  return sentences([
    msg("mtf.caption.zoom"),
    msg(
      policy.focus === "best-axial"
        ? "mtf.caption.zoomBest"
        : policy.focus === "design"
          ? "mtf.caption.zoomDesign"
          : "mtf.caption.zoomAuto",
    ),
    msg(policy.ownField ? "mtf.caption.zoomOwnField" : "mtf.caption.zoomSharedField"),
    msg("mtf.caption.zoomEdge"),
  ]);
}

/**
 * Qualify an f-number when a clear aperture vignettes the chart's axial marginal ray.
 * Callers pass null for a superseded result.
 *
 * @param aperture - f-number, with any image plane already named
 * @param vignetting - the result's axial vignetting record
 * @returns the text, naming the surface that vignettes the ray
 */
export function mtfVignettedLabel(aperture: string, vignetting: MtfAxialVignetting | null): string {
  if (!vignetting) return aperture;
  return msg(vignetting.beforeStop ? "mtf.header.vignettedBeforeStop" : "mtf.header.vignetted", {
    aperture,
    surface: vignetting.surfaceLabel,
  });
}

/** Shift of an image plane in mm, with its sign. */
export function mtfShiftLabel(mm: number, digits = 3): string {
  return `${mm >= 0 ? "+" : "−"}${Math.abs(mm).toFixed(digits)} mm`;
}
