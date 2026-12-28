/** MTF capability checks are per optical state, not per-lens rollout flags. */
import { isAxialImagePlane } from "../../prescription/interactions.js";
import { imageFormatMetadata } from "../../../utils/catalog/lensTaxonomy.js";
import type {
  MtfGlassGap,
  MtfMethod,
  MtfNote,
  MtfOptions,
  MtfRequestOptions,
  MtfSpectralLine,
  MtfSpectrum,
  MtfSupport,
  MtfUnavailableReason,
  MtfUnsupportedPathReason,
} from "../../../types/mtf.js";
import type { RefractiveIndexReferenceLine } from "../../../types/optics.js";
import { MTF_MIN_WAVELENGTH_NM, MTF_MAX_WAVELENGTH_NM } from "../../../types/mtf.js";
import type { AnalysisRequest } from "../request.js";
import { measuredLineAbbe } from "../../chromatic/materialResolver.js";
import { LINE_NM } from "../../chromatic/spectralLines.js";
import type { PreparedGeometry } from "../../types.js";
import { mtfFiniteConjugate, mtfFiniteObjectPoint } from "./mtfConjugates.js";
import { isFiniteOnlyFocus } from "../../state/focusDistance.js";
import {
  MTF_DEFAULT_GRID_CAP,
  MTF_ESTIMATED_DISPERSION_MAX_VD,
  MTF_FIELDS,
  MTF_FOCUS_MODES,
  MTF_FREQUENCIES,
  MTF_GRID_CAPS,
  MTF_MAX_FIELDS,
  MTF_MAX_FREQUENCIES,
  MTF_MAX_FREQUENCY_LPMM,
} from "./mtfConstants.js";

export { MTF_FIELDS, MTF_FREQUENCIES } from "./mtfConstants.js";

/** Equal-weight C/d/F estimate; the reference d line comes first and anchors lateral color. */
export const MTF_CDF_LINES: readonly MtfSpectralLine[] = Object.freeze([
  { wavelengthNm: LINE_NM.d, weight: 1 / 3 },
  { wavelengthNm: LINE_NM.C, weight: 1 / 3 },
  { wavelengthNm: LINE_NM.F, weight: 1 / 3 },
]);

/**
 * Nine-point Gauss-Legendre quadrature of CIE 1924 V(λ) on an equal-energy source,
 * 470-650 nm: λ = 560 + 90x, weight = 90w V(λ), for abscissa x and weight w on [-1, 1].
 * V(λ) is linearly interpolated from the 5 nm table (DOI 10.25039/CIE.DS.dktna2s3).
 * Weights use unrounded nodes; wavelengths round to 0.01 nm and weights to five significant figures.
 * The centre comes first to anchor lateral color and field launch at 560 nm.
 */
export const MTF_PHOTOPIC_LINES: readonly MtfSpectralLine[] = Object.freeze([
  { wavelengthNm: 560, weight: 29.573 },
  { wavelengthNm: 530.82, weight: 24.475 },
  { wavelengthNm: 589.18, weight: 21.553 },
  { wavelengthNm: 504.8, weight: 9.4728 },
  { wavelengthNm: 615.2, weight: 10.291 },
  { wavelengthNm: 484.76, weight: 2.7286 },
  { wavelengthNm: 635.24, weight: 3.4949 },
  { wavelengthNm: 472.87, weight: 0.75613 },
  { wavelengthNm: 647.13, weight: 0.91347 },
]);

/** Prescription focal length may differ from the marketed value by this share before results are qualified. */
const SCALE_NOTE_FRACTION = 0.1;

/** Prescription and marketed focal lengths when they differ enough to qualify lp/mm values. */
export interface MtfScaleDifference {
  designMm: number;
  marketingMm: number;
  /** |design / marketing − 1|. */
  fraction: number;
}

/**
 * Compare the prescription's focal length with the marketed one at the charted zoom position.
 * Arrays list wide/tele endpoints or one value per evenly spaced authored station.
 * Between listed positions, use the nearer endpoint/station, with ties going wider:
 * no marketed focal length is authored between them, so it must not be interpolated.
 *
 * @param source - lens data carrying `focalLengthDesign` and `focalLengthMarketing`
 * @param zoomT - normalized zoom position, 0 = wide and 1 = tele; scalars are unchanged
 * @returns the two lengths and their relative difference, or null when either is missing
 */
export function mtfPrescriptionScale(
  source: {
    focalLengthDesign?: number | readonly number[];
    focalLengthMarketing?: number | readonly number[];
  },
  zoomT: number,
): MtfScaleDifference | null {
  const nearest = (value: number | readonly number[] | undefined): number | undefined => {
    if (typeof value === "number" || value === undefined) return value;
    const index = Math.max(0, Math.min(value.length - 1, Math.ceil(zoomT * (value.length - 1) - 0.5)));
    return value[index];
  };
  const designMm = nearest(source.focalLengthDesign);
  const marketingMm = nearest(source.focalLengthMarketing);
  if (!designMm || !marketingMm) return null;
  return { designMm, marketingMm, fraction: Math.abs(designMm / marketingMm - 1) };
}

/**
 * Whether a scale difference is large enough to qualify reported lp/mm.
 *
 * @param scale - result of `mtfPrescriptionScale`
 * @returns true above the 10 % note threshold
 */
export function mtfScaleNeedsNote(scale: MtfScaleDifference | null): scale is MtfScaleDifference {
  return scale !== null && scale.fraction > SCALE_NOTE_FRACTION;
}

/** Spectrum actually used for a request, and a note when it differs from the preferred one or estimates dispersion. */
export interface MtfSpectrumChoice {
  spectrum: MtfSpectrum;
  note: MtfNote | null;
}

/** Whether the glasses can support C/d/F or photopic sampling, and how many use estimated dispersion. */
export interface MtfSpectralData {
  /** Why a spectrum cannot be sampled, or null when it can. */
  blocker: MtfGlassGap | null;
  /** Glasses using any normal-line estimate, including missing g in a measured table. */
  estimatedGlasses: number;
  /** Ids of the elements those glasses belong to, in surface order. */
  estimatedElementIds: number[];
  /** Elements with measured red/blue indices but an estimated g index. */
  partialLineElementIds: number[];
  partialLineGlasses: number;
}

/** One element that cannot supply spectral MTF indices, in first-surface order. */
export interface MtfSpectralBlocker {
  elementId: number;
  gap: MtfGlassGap;
  /** Indices of glass-bearing surfaces, including hidden rear plates and embedded stops. */
  surfaceIndices: number[];
}

/**
 * Collect every blocking element using the spectral gate's per-glass precedence.
 * Counts refer to surfaces whose following medium is glass, rather than both faces of each element.
 *
 * @param state - prepared optical state, including generated rear plates
 * @returns all blocking elements in surface order, each with its glass-bearing surface indices
 */
export function collectMtfSpectralBlockers(state: PreparedGeometry): MtfSpectralBlocker[] {
  const { lens } = state;
  const blockers = new Map<number, MtfSpectralBlocker>();
  for (const [i, dispersion] of lens.dispersion.entries()) {
    if (dispersion.quality === "air" || dispersion.quality === "sellmeier") continue;
    const surface = state.surfaces[i];
    const element = lens.elements.find((e) => e.id === surface.elemId)?.source;
    let gap: MtfGlassGap;
    if (dispersion.quality === "constant") gap = { class: "no-abbe" };
    else if (element?.indexReference === "e") gap = { class: "e-line-no-catalog" };
    else {
      const missingG = dispersion.quality === "lineIndices" && element?.ng === undefined;
      if (dispersion.quality !== "abbe" && !missingG) continue;
      const vd = missingG
        ? measuredLineAbbe(surface.nd, dispersion.indexAt("R"), dispersion.indexAt("B"))
        : (element?.vd ?? lens.indices.vdByIdx[i] ?? 0);
      if (!Number.isFinite(vd) || vd <= 0) gap = { class: "unusable-measured-span" };
      else if (vd > MTF_ESTIMATED_DISPERSION_MAX_VD && element?.dPgF === undefined)
        gap = { class: "high-vd-no-partial", reference: element?.indexReference ?? "d", vd };
      else continue;
    }
    const elementId = surface.elemId ?? -1 - i;
    const existing = blockers.get(elementId);
    if (existing) existing.surfaceIndices.push(i);
    else blockers.set(elementId, { elementId, gap, surfaceIndices: [i] });
  }
  return [...blockers.values()];
}

/**
 * Classify the glasses for spectral MTF. Catalog Sellmeier and complete measured line indices supply spectral
 * data; native d/D Abbe-only glasses and missing-g line tables use normal-line estimates. The latter derive
 * their Abbe coordinate from the measured span, independently of a printed Abbe value. Native e-line glasses
 * without catalog data remain unsupported. Estimated glasses above `MTF_ESTIMATED_DISPERSION_MAX_VD` without
 * an authored dPgF block spectral sampling. The same test gates
 * C/d/F and photopic sampling.
 *
 * @param state - prepared optical state
 * @returns the first blocker, and the number of estimated glasses
 */
export function assessMtfSpectralData(state: PreparedGeometry): MtfSpectralData {
  const { lens } = state;
  const estimated = new Set<number>();
  const partial = new Set<number>();
  const firstBlocker = collectMtfSpectralBlockers(state)[0];
  if (firstBlocker)
    return {
      blocker: firstBlocker.gap,
      estimatedGlasses: 0,
      estimatedElementIds: [],
      partialLineElementIds: [],
      partialLineGlasses: 0,
    };
  for (const [i, dispersion] of lens.dispersion.entries()) {
    if (dispersion.quality === "air" || dispersion.quality === "sellmeier") continue;
    const surface = state.surfaces[i];
    const element = lens.elements.find((e) => e.id === surface.elemId)?.source;
    const missingG = dispersion.quality === "lineIndices" && element?.ng === undefined;
    if (dispersion.quality !== "abbe" && !missingG) continue;
    if (missingG) partial.add(surface.elemId ?? -1 - i);
    estimated.add(surface.elemId ?? -1 - i);
  }
  return {
    blocker: null,
    estimatedGlasses: estimated.size,
    estimatedElementIds: [...estimated].filter((id) => id >= 0),
    partialLineElementIds: [...partial].filter((id) => id >= 0),
    partialLineGlasses: partial.size,
  };
}

/** Reference lines whose index and Abbe number are all an estimated glass has, in element order. */
export function mtfReferenceLines(state: PreparedGeometry): RefractiveIndexReferenceLine[] {
  const references = [
    ...new Set(
      state.lens.elements
        .filter((e) => state.lens.dispersion.some((d, i) => d.quality === "abbe" && state.surfaces[i].elemId === e.id))
        .map((e) => e.source.indexReference ?? "d"),
    ),
  ];
  return references.length ? references : ["d"];
}

/** Native reference coordinate, including the d-line conversion used for mixed references. */
function nativeReference(state: PreparedGeometry): { referenceWavelengthNm: number; mixed: boolean } {
  const { lens } = state;
  const media = lens.elements
    .map((e) => e.source)
    .filter((e) => state.surfaces.some((s) => s.nd !== 1 && s.elemId === e.id));
  const references = new Set(media.map((e) => e.indexReference ?? "d"));
  const mixed = references.size > 1;
  const referenceWavelengthNm = references.size === 1 ? LINE_NM[media[0]?.indexReference ?? "d"] : LINE_NM.d;
  return { referenceWavelengthNm, mixed };
}

/**
 * Whether a selection is equivalent to a reference run, needing no additional spectral glass gate.
 * @param state - prepared optical state
 * @param spectrum - requested spectrum
 * @param wavelengthNm - required for a single-line selection, in nm
 * @returns true for the reference selection or its exact single-wavelength equivalent
 */
export function mtfUsesReferenceIndices(
  state: PreparedGeometry,
  spectrum: MtfSpectrum,
  wavelengthNm?: number,
): boolean {
  return (
    spectrum === "reference" || (spectrum === "single" && wavelengthNm === nativeReference(state).referenceWavelengthNm)
  );
}

/**
 * Resolve a preferred spectrum against the lens's glass data, falling back to the reference line.
 *
 * @param state - prepared optical state
 * @param preferred - requested spectrum
 * @param wavelengthNm - single-line wavelength in nm, when selected
 * @returns spectrum to request, with a note when it differs or estimates dispersion
 */
export function resolveMtfSpectrum(
  state: PreparedGeometry,
  preferred: MtfSpectrum,
  wavelengthNm?: number,
): MtfSpectrumChoice {
  // Invalid wavelengths reach request validation rather than being hidden by a glass fallback.
  if (
    preferred === "single" &&
    (typeof wavelengthNm !== "number" ||
      !Number.isFinite(wavelengthNm) ||
      wavelengthNm < MTF_MIN_WAVELENGTH_NM ||
      wavelengthNm > MTF_MAX_WAVELENGTH_NM)
  )
    return { spectrum: preferred, note: null };
  if (mtfUsesReferenceIndices(state, preferred, wavelengthNm)) return { spectrum: preferred, note: null };
  const { blocker, estimatedGlasses, partialLineGlasses } = assessMtfSpectralData(state);
  if (blocker) return { spectrum: "reference", note: { code: "spectrum-fallback", spectrum: preferred, gap: blocker } };
  return {
    spectrum: preferred,
    note:
      estimatedGlasses > 0
        ? estimatedGlassesNote("dispersion-estimated", state, estimatedGlasses, partialLineGlasses)
        : null,
  };
}

function estimatedGlassesNote(
  code: "dispersion-estimated" | "glasses-estimated",
  state: PreparedGeometry,
  glasses: number,
  partialLine: number,
): MtfNote {
  return { code, glasses, partialLine, references: mtfReferenceLines(state) };
}

/** Snapshot request aperture without changing the kernel options or their validation. */
export function resolveMtfOptions(request: AnalysisRequest, options: MtfRequestOptions): MtfOptions {
  return {
    ...options,
    pupilSemiDiameterMm: request.aperture.entrancePupilSemiDiameterMm,
    stopSemiDiameterMm: request.aperture.stopSemiDiameterMm,
    movementActive: request.pose?.active ?? options.movementActive,
  };
}

/**
 * Whether the sequential refractive pupil and footprint model applies. Shared with vignetting's fast path.
 *
 * @param state - prepared optical state
 * @returns true when `prepareMtfFieldLaunch` and `findMtfFieldFootprint` apply
 */
export function mtfSequentialRefractivePath(state: PreparedGeometry): boolean {
  const { lens } = state;
  return !(
    lens.flags.isFoldedOptics ||
    lens.source.projection?.kind?.startsWith("fisheye") ||
    state.surfaces.some((s) => s.diffractive || (s.innerSd ?? 0) > 0 || s.interaction.type !== "refract")
  );
}

/* One object each, so a repeated check returns an equal value to memoized callers. */
const FOLDED_DIFFRACTION: MtfNote = { code: "folded-diffraction" };
const OBSTRUCTED_DIFFRACTION: MtfNote = { code: "obstructed-diffraction" };

/**
 * Resolve the method for a display request without changing the stored choice.
 *
 * @param state - prepared optical state
 * @param preferred - reader's preferred MTF method
 * @param tilted - a nonzero lens tilt requires geometric MTF
 * @returns the usable method and the reason to disable diffraction, when applicable
 */
export function resolveMtfMethod(
  state: PreparedGeometry,
  preferred: MtfMethod,
  tilted = false,
): {
  method: MtfMethod;
  diffractionUnavailable: MtfNote | null;
} {
  const diffractionUnavailable: MtfNote | null = tilted
    ? { code: "tilt-diffraction" }
    : state.traceGeometry.traversal.kind === "generalized"
      ? FOLDED_DIFFRACTION
      : (state.surfaces[state.lens.stop.surfaceIndex]?.innerSd ?? 0) > 0
        ? OBSTRUCTED_DIFFRACTION
        : null;
  return { method: diffractionUnavailable ? "geometric" : preferred, diffractionUnavailable };
}

/**
 * Whether the image plane is perpendicular to the optical axis, as image-space direction cosines assume.
 *
 * @param state - prepared optical state
 * @returns true for an axial image plane
 */
export function mtfAxialImagePlane(state: PreparedGeometry): boolean {
  return isAxialImagePlane(state.imagePlane);
}

/**
 * Check the prepared state's path, physical request and spectral prerequisites.
 *
 * @param request - prepared optical state and physical apertures
 * @param settings - requested MTF calculation
 * @param checks - internal axial audit permits fisheyes and validates each object reference itself
 * @returns eligibility and the reference-line data needed by tracing
 */
export function assessMtfSupport(
  request: AnalysisRequest,
  settings: MtfRequestOptions,
  checks: { axialConjugateAudit?: boolean } = {},
): MtfSupport {
  const state = request.preparedGeometry;
  const options = resolveMtfOptions(request, settings);
  const { lens } = state;
  const { referenceWavelengthNm, mixed } = nativeReference(state);
  const support: MtfSupport = {
    available: true,
    reason: null,
    message: [{ code: "authored-simulation" }],
    referenceWavelengthNm,
    useResolvedReference: mixed,
    spectralLines:
      options.spectrum === "cdf"
        ? MTF_CDF_LINES.map((line) => ({ ...line }))
        : options.spectrum === "photopic"
          ? MTF_PHOTOPIC_LINES.map((line) => ({ ...line }))
          : [{ wavelengthNm: options.spectrum === "single" ? options.wavelengthNm : referenceWavelengthNm, weight: 1 }],
    limitations: [{ code: "circular-iris" }, { code: "excluded-effects" }, { code: "convergence-scope" }],
  };
  const shape = lens.imageSurface;
  if (shape !== null) {
    support.limitations.push({
      code: shape.kind === "cylindrical" ? "cylindrical-image" : "curved-image",
      radiusMm: shape.radius,
    });
  }
  const reject = (reason: MtfUnavailableReason, ...message: MtfNote[]): MtfSupport => ({
    ...support,
    available: false,
    reason,
    message,
  });
  if (
    options.spectrum === "single" &&
    (!Number.isFinite(options.wavelengthNm) ||
      options.wavelengthNm < MTF_MIN_WAVELENGTH_NM ||
      options.wavelengthNm > MTF_MAX_WAVELENGTH_NM)
  ) {
    // A rejected request uses no spectral lines; keep nonfinite inputs out of serialized results.
    support.spectralLines = [];
    return reject("invalid-input", { code: "invalid-wavelength" });
  }
  const generalized = state.traceGeometry.traversal.kind === "generalized";
  const rejectPath = (): MtfSupport => {
    const pathReasons: MtfUnsupportedPathReason[] = [];
    if (lens.source.projection?.kind?.startsWith("fisheye")) pathReasons.push("fisheye-projection");
    if (
      (generalized && state.surfaces.some((s) => s.profile.kind === "tilted-plane")) ||
      (!generalized && (lens.flags.isFoldedOptics || state.surfaces.some((s) => s.interaction.type === "reflect")))
    )
      pathReasons.push("folded-path");
    if (!generalized && state.surfaces.some((s, i) => i !== lens.stop.surfaceIndex && (s.innerSd ?? 0) > 0))
      pathReasons.push("annular-aperture");
    if (state.surfaces.some((s) => s.diffractive)) pathReasons.push("diffractive-surface");
    if (
      !generalized &&
      state.surfaces.some((s) => s.interaction.type !== "refract" && s.interaction.type !== "reflect")
    )
      pathReasons.push("blocking-surface");
    const [x, y, z] = state.imagePlane.normal;
    if (Math.abs(x) > 1e-10 || Math.abs(y) > 1e-10) pathReasons.push("tilted-image-plane");
    if (z <= 0) pathReasons.push("non-forward-image-plane");
    return {
      ...reject("unsupported-path", ...pathReasons.map((code) => ({ code }))),
      pathReasons,
    };
  };
  const needsPathCheck =
    lens.source.projection?.kind?.startsWith("fisheye") ||
    (generalized
      ? state.surfaces.some((s) => s.diffractive || s.profile.kind === "tilted-plane")
      : lens.flags.isFoldedOptics ||
        state.surfaces.some(
          (s, i) =>
            s.diffractive || s.interaction.type !== "refract" || (i !== lens.stop.surfaceIndex && (s.innerSd ?? 0) > 0),
        ));
  if (needsPathCheck) {
    const path = rejectPath();
    // Axial conjugacy needs no field projection, but every other prerequisite still applies.
    if (path.pathReasons!.some((reason) => !checks.axialConjugateAudit || reason !== "fisheye-projection")) return path;
  }
  if (options.movementActive || options.fieldMap) {
    const context = request.perspectiveTraceContext;
    if (options.movementActive && !context) return reject("active-movement", { code: "active-movement" });
    const format = imageFormatMetadata(lens.source.catalog.imageFormat);
    const { point, normal } = context?.sensorPlane ?? state.imagePlane;
    if (
      !format ||
      generalized ||
      lens.imageSurface ||
      point[0] !== 0 ||
      point[1] !== 0 ||
      point[2] !== (context?.state.imgZ ?? state.imgZ) ||
      normal[0] !== 0 ||
      normal[1] !== 0 ||
      state.surfaces.some((s) => s.profile.kind === "tilted-plane" || (s.innerSd ?? 0) > 0)
    )
      return reject("unsupported-path", { code: "physical-frame" });
    // Parallel translation leaves relative pupil errors unchanged. The sensor centre moves in lens coordinates.
    const shiftMm = context?.pose.movement.shiftMm ?? 0;
    if (context?.pose.movement.tiltDeg) {
      if (options.fieldMap) return reject("active-movement", { code: "tilt-map" });
      if (options.method === "diffraction") return reject("method-unavailable", { code: "tilt-diffraction" });
      support.tilt = {
        tiltDeg: context.pose.movement.tiltDeg,
        pivotOffsetMm: context.pose.pivotPoint[2] - point[2],
        mode: options.targetMode ?? "sensor-parallel",
      };
    }
    if (options.fieldMap)
      support.fieldMap = {
        widthMm: format.widthMm,
        heightMm: format.heightMm,
        shiftMm,
        ...(options.mapShiftSide === "long" ? { shiftSide: "long" as const } : {}),
      };
    // The movement acts along the frame's longer side, the camera turned so that side is upright.
    else support.shiftedSensor = { shiftMm, halfHeightMm: Math.max(format.widthMm, format.heightMm) / 2 };
  }
  if (!mtfAxialImagePlane(state)) return rejectPath();
  if (options.method === "diffraction") {
    const { diffractionUnavailable } = resolveMtfMethod(state, options.method);
    if (diffractionUnavailable) return reject("method-unavailable", diffractionUnavailable);
  }
  const finiteOnly = isFiniteOnlyFocus(lens);
  if (finiteOnly || state.focusT !== 0) {
    if (generalized) {
      return reject("finite-conjugate-unavailable", { code: "folded-finite-distance" });
    }
    const conjugate = (state.surfaces[lens.stop.surfaceIndex]?.innerSd ?? 0) > 0 ? null : mtfFiniteConjugate(state);
    // The audit validates both distance conventions after these shared eligibility checks.
    if (!conjugate || (!checks.axialConjugateAudit && !mtfFiniteObjectPoint(state, conjugate, 0)))
      return reject("finite-conjugate-unavailable", {
        code: finiteOnly ? "finite-station-required" : "documented-station-required",
      });
    support.conjugate = conjugate;
    support.limitations.push({ code: "isotropic-point" });
  }
  const fields = options.fieldFractions ?? MTF_FIELDS;
  const frequencies = options.frequenciesPerMm ?? MTF_FREQUENCIES;
  // Aperture comparisons can repeat the main scan's boundary and three extra interior points.
  const maxSignedFields =
    2 * MTF_MAX_FIELDS - 1 + (support.tilt?.mode === "scheimpflug" && !options.sampleTargetBoundary ? 4 : 0);
  if (
    !Number.isFinite(options.pupilSemiDiameterMm) ||
    options.pupilSemiDiameterMm <= 0 ||
    !Number.isFinite(options.stopSemiDiameterMm) ||
    options.stopSemiDiameterMm <= 0 ||
    !fields.length ||
    fields.length > (support.shiftedSensor ? maxSignedFields : MTF_MAX_FIELDS) ||
    fields.some((f) => !Number.isFinite(f) || f < (support.shiftedSensor ? -1 : 0) || f > 1) ||
    !frequencies.length ||
    frequencies.length > MTF_MAX_FREQUENCIES ||
    frequencies.some((f) => !Number.isFinite(f) || f < 0 || f > MTF_MAX_FREQUENCY_LPMM) ||
    !MTF_GRID_CAPS.includes(options.maxGridSize ?? MTF_DEFAULT_GRID_CAP)
  )
    return reject("invalid-input", { code: "invalid-request" });
  if (
    options.targetMode !== undefined &&
    options.targetMode !== "sensor-parallel" &&
    options.targetMode !== "scheimpflug"
  )
    return reject("invalid-input", { code: "invalid-request" });
  if (options.mapShiftSide !== undefined && options.mapShiftSide !== "short" && options.mapShiftSide !== "long")
    return reject("invalid-input", { code: "invalid-request" });
  // Untyped callers (audit scripts) must name the image plane. Only the target mode has a default.
  if (!MTF_FOCUS_MODES.includes(options.focus)) return reject("invalid-input", { code: "focus-mode-required" });
  // Untyped callers can still pass a retired method name, which would otherwise compute as geometric.
  if (options.method !== "geometric" && options.method !== "diffraction")
    return reject("invalid-input", { code: "unknown-method" });
  const scale = mtfPrescriptionScale(
    {
      focalLengthDesign: lens.source.catalog.focalLengthMm?.design,
      focalLengthMarketing: lens.source.catalog.focalLengthMm?.marketing,
    },
    state.zoomT,
  );
  if (scale && (scale.designMm / scale.marketingMm < 0.5 || scale.designMm / scale.marketingMm > 2)) {
    return reject("unverified-scale", { code: "unverified-scale" });
  }
  if (mtfScaleNeedsNote(scale)) {
    support.limitations.push({ code: "scale", designMm: scale.designMm, marketingMm: scale.marketingMm });
  }
  if (mixed && lens.dispersion.some((s) => s.quality !== "air" && s.quality !== "sellmeier")) {
    return reject("mixed-reference", { code: "mixed-references" });
  }
  if (mixed) support.limitations.push({ code: "references-converted" });
  if (!mtfUsesReferenceIndices(state, options.spectrum, options.wavelengthNm)) {
    const { blocker, estimatedGlasses, partialLineGlasses } = assessMtfSpectralData(state);
    if (blocker)
      return reject("spectral-data-unavailable", {
        code: "spectrum-unavailable",
        spectrum: options.spectrum,
        gap: blocker,
      });
    support.referenceWavelengthNm = support.spectralLines[0].wavelengthNm;
    support.useResolvedReference = true;
    support.limitations.push(
      options.spectrum === "single"
        ? { code: "single-line-estimate", wavelengthNm: options.wavelengthNm }
        : { code: options.spectrum === "cdf" ? "cdf-estimate" : "photopic-estimate" },
    );
    if (lens.dispersion.some((s) => s.quality === "sellmeier")) support.limitations.push({ code: "catalog-proxies" });
    if (estimatedGlasses > 0)
      support.limitations.push(estimatedGlassesNote("glasses-estimated", state, estimatedGlasses, partialLineGlasses));
  }
  if (generalized) support.limitations.push({ code: "folded-shift-sign" });
  support.limitations.push({ code: options.method === "geometric" ? "geometric-method" : "diffraction-method" });
  return support;
}
