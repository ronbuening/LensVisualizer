/** Runtime field adapters — resolve controls once before entering prepared-geometry field modules. */

import type { ParaxialTraceResult, RayTraceResult, RuntimeLens } from "../../types/optics.js";
import type { FieldGeometryState, VectorFieldRayLaunch } from "../field/launch.js";
import { focusDistanceAt, isFiniteOnlyFocus, isFixedFocus, isInfinityFocus } from "./focusDistance.js";
import { compiledLensFromRuntime, findCompiledLens } from "../prescription/identity.js";
import { prepareState, prepareStateUncached } from "./preparedGeometry.js";
import { clampStationControl, focusInterpolationSegment, stationSegment, zoomIndexToT } from "./stationTables.js";
import type { CompiledLens, PreparedGeometry } from "../types.js";
import type { PreparedRayTrace } from "../trace/rayAdapters.js";
import type { ChiefRaySolveResult } from "../field/chiefRaySolve.js";
import { solveChiefRay, solveChiefRayBoundingSphere } from "../field/chiefRaySolve.js";
import type { EntrancePupilState } from "../field/geometry.js";
import {
  annularStopZoneForState,
  axialFanSemiDiameter,
  computeFieldGeometry,
  conjugateK,
  entrancePupil,
  closeFocusFieldAngleDeg,
  paraxialFiniteObjectPoint,
  paraxialInFocusVergence,
  paraxialObjectVergence,
  traceParaxialRay,
} from "../field/geometry.js";
import type { ImageHeightInversionResult } from "../field/imageHeight.js";
import {
  chiefRayImageHeight,
  chiefRayImageHeightAccurate,
  computeAnalysisFieldGeometry,
  invertChiefRayImageHeights as preparedInvertChiefRayImageHeights,
  solveFieldAngleForImageHeight,
  solveFieldAngleForImageHeightAccurate,
  solveFieldAnglesForImageHeightsAccurate,
  traceChiefRayAtAngle,
} from "../field/imageHeight.js";
import { annularFieldReference } from "../field/annularFieldReference.js";
import { computeBoundingSphereLaunchRadiusMm, computeBoundingSphereVectorFieldLaunch } from "../field/launch.js";

/**
 * Compute current-state field geometry from paraxial and real stop traces.
 *
 * The returned ratios express how marginal and chief rays reach the stop and are
 * used to seed chief-ray solving for the current focus/zoom/aberration state.
 *
 * @param focusT - normalized focus position, 0 at infinity
 * @param zoomT - normalized zoom position, 0 at wide
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns field half-angle and entrance-pupil ratios for this state
 */
export function computeFieldGeometryAtState(
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): FieldGeometryState {
  return computeFieldGeometry(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
}

/**
 * Bound field geometry by the real chief ray and the declared image format.
 *
 * `computeFieldGeometry` returns a paraxial vignetting estimate checked against a ray aimed at the paraxial
 * entrance pupil. Pupil aberration and distortion move real chief rays away from both, in either direction, so the
 * analysis field follows the chief ray solved through the stop centre instead: it reaches the format corner unless
 * a clear aperture clips that chief ray first. Declared-coverage projections and folded paths keep the raw field,
 * capped to the format. A missing format is treated as full-frame.
 *
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns field geometry whose half-field ends at the format corner or at the real chief ray's clipping field
 */
export function computeAnalysisFieldGeometryAtState(
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): FieldGeometryState {
  return computeAnalysisFieldGeometry(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
}

/**
 * Trace the chief ray for a meridional field angle using current-state geometry.
 *
 * @param fieldAngleDeg - signed field angle in degrees
 * @param zPos - current surface vertex positions in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns runtime ray trace result for the chief ray
 */
export function traceChiefRayAtAngleForRuntimeLens(
  fieldAngleDeg: number,
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
  prepared?: PreparedRayTrace,
): RayTraceResult {
  return traceChiefRayAtAngle(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    fieldAngleDeg,
    zPos,
    geometry,
    prepared,
  });
}

/**
 * Trace a paraxial reference ray through the current prepared state.
 *
 * @param y0 - launch height in mm
 * @param u0 - paraxial launch slope
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @returns paraxial image-side height and slope before final transfer
 */
export function traceParaxialRayForRuntimeLens(
  y0: number,
  u0: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
): Pick<ParaxialTraceResult, "y" | "u"> {
  return traceParaxialRay(prepareState(compiledLensFromRuntime(L), focusT, zoomT, 0), { y0, u0 });
}

/**
 * Compute chief-ray image height with the scalar slope-launch solver.
 *
 * @param fieldAngleDeg - signed field angle in degrees
 * @param zPos - current surface vertex positions in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns signed image height in mm, or NaN when tracing fails
 */
export function chiefRayImageHeightForRuntimeLens(
  fieldAngleDeg: number,
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
  prepared?: PreparedRayTrace,
): number {
  return chiefRayImageHeight(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    fieldAngleDeg,
    zPos,
    geometry,
    prepared,
  });
}

/**
 * Solve the launch height that makes a chief ray pass through the stop center.
 *
 * Results are cached per prepared geometry because distortion, vignetting, and
 * off-axis analyses repeatedly ask for the same field solves.
 *
 * @param fieldAngleDeg - signed field angle in degrees
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns chief-ray solve result including fallback status and launch surface
 */
export function solveChiefRayForRuntimeLens(
  fieldAngleDeg: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): ChiefRaySolveResult {
  return solveChiefRay(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    fieldAngleDeg,
    geometry,
  });
}

/**
 * Solve a chief ray by sliding a vector launch across the entrance-pupil tangent.
 *
 * This handles fisheye/past-cap fields where a scalar object-plane slope would hit
 * tan(theta)'s singularity before the physical field edge.
 *
 * @param fieldAngleDeg - signed meridional field angle in degrees
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional current-state field geometry
 * @param aberrationT - normalized aberration control position
 * @returns vector chief-ray solve result with projected yLaunch for legacy callers
 */
export function solveChiefRayBoundingSphereForRuntimeLens(
  fieldAngleDeg: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry: FieldGeometryState | undefined,
  aberrationT: number,
): ChiefRaySolveResult {
  return solveChiefRayBoundingSphere(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    fieldAngleDeg,
    geometry,
  });
}

/**
 * Compute chief-ray image height using scalar or vector launch as required.
 *
 * @param fieldAngleDeg - signed field angle in degrees
 * @param zPos - current surface vertex positions in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns signed image height in mm, or NaN when the trace clips
 */
export function chiefRayImageHeightAccurateForRuntimeLens(
  fieldAngleDeg: number,
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): number {
  return chiefRayImageHeightAccurate(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    fieldAngleDeg,
    zPos,
    geometry,
  });
}

/**
 * Invert traced image height to field angle using the accurate chief-ray path.
 *
 * @param targetImageHeight - unsigned or signed image height in mm
 * @param zPos - current surface vertex positions in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns field angle in degrees, or null when no monotonic bracket is found
 */
export function solveFieldAngleForImageHeightAccurateForRuntimeLens(
  targetImageHeight: number,
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): number | null {
  if (!Number.isFinite(targetImageHeight) || Math.abs(targetImageHeight) < 1e-12) return 0;
  return solveFieldAngleForImageHeightAccurate(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    targetImageHeight,
    zPos,
    geometry,
  });
}

/**
 * Invert several traced image heights against one shared accurate chief-ray field table.
 *
 * This preserves the `solveFieldAngleForImageHeightAccurate` bisection path
 * but avoids rebuilding the same bracket scan for every target height.
 */
export function solveFieldAnglesForImageHeightsAccurateForRuntimeLens(
  targetImageHeights: readonly number[],
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): Array<number | null> {
  return solveFieldAnglesForImageHeightsAccurate(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    targetImageHeights,
    zPos,
    geometry,
  });
}

/** Preserve the original inversion path, then check its own ray against the existing height tolerance. */
export function invertChiefRayImageHeights(
  targetImageHeights: readonly number[],
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): ImageHeightInversionResult[] {
  return preparedInvertChiefRayImageHeights(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    targetImageHeights,
    zPos,
    geometry,
  });
}

/**
 * Invert image height to field angle using the scalar chief-ray approximation.
 *
 * @param targetImageHeight - unsigned or signed image height in mm
 * @param zPos - current surface vertex positions in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @returns field angle in degrees, or null when the target is outside the field
 */
export function solveFieldAngleForImageHeightForRuntimeLens(
  targetImageHeight: number,
  zPos: number[],
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
): number | null {
  if (!Number.isFinite(targetImageHeight) || Math.abs(targetImageHeight) < 1e-12) return 0;
  return solveFieldAngleForImageHeight(prepareState(compiledLensFromRuntime(L), focusT, zoomT, 0), {
    targetImageHeight,
    zPos,
    geometry,
  });
}

/**
 * Compute entrance-pupil diameter and ratios for the current state.
 *
 * @param stopSD - current physical stop semi-diameter in mm
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param geometry - optional precomputed field geometry
 * @param aberrationT - normalized aberration control position
 * @returns entrance-pupil state used by UI readouts and analysis
 */
export function entrancePupilAtState(
  stopSD: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  geometry?: FieldGeometryState,
  aberrationT = 0,
): EntrancePupilState {
  return entrancePupil(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), { stopSD, geometry });
}

/** Share of the half-field at which an obstructed stop's exit-pupil baseline is back-projected. */
const ANNULAR_EXIT_PUPIL_BASELINE_FIELD_FRACTION = 0.01;

/**
 * Back-project an obstructed stop's exit pupil along the bisector through the two rays' crossing.
 * Averaging ray heights and slopes would misplace the pupil by the square of the pair's convergence angle.
 *
 * @param state - prepared geometry for the current controls
 * @param geometry - optional field geometry whose half-field the samples span
 * @returns the stop zone, near-axis baseline and per-field pair completeness and projection, or null for a clear
 *   stop. A projection requires both rays and gives the position relative to their reporting plane (the image
 *   plane for a folded path).
 */
export function prepareAnnularExitPupil(state: PreparedGeometry, geometry?: FieldGeometryState) {
  const zone = annularStopZoneForState(state);
  if (!zone) return null;
  const fieldGeometry = geometry ?? computeAnalysisFieldGeometry(state);
  const evaluate = (fieldAngleDeg: number) => {
    const reference = annularFieldReference(state, { fieldAngleDeg, geometry: fieldGeometry });
    if (!reference?.whole) return { whole: false, sample: null };
    const [upper, lower] = reference.rays;
    // eslint-disable-next-line no-restricted-syntax -- slope of the bisector of two traced rays, not a field launch
    const bisectorSlope = Math.tan((Math.atan(upper.uy) + Math.atan(lower.uy)) / 2);
    if (!(Math.abs(upper.uy - lower.uy) > 1e-12) || !(Math.abs(bisectorSlope) > 1e-9)) {
      return { whole: true, sample: null };
    }
    const crossing = (lower.y - upper.y) / (upper.uy - lower.uy);
    const position = crossing - (upper.y + upper.uy * crossing) / bisectorSlope;
    return { whole: true, sample: Number.isFinite(position) ? { position, rays: reference.rays } : null };
  };
  const at = (fieldAngleDeg: number) => evaluate(fieldAngleDeg).sample;
  return { zone, baseline: at(fieldGeometry.halfFieldDeg * ANNULAR_EXIT_PUPIL_BASELINE_FIELD_FRACTION), at, evaluate };
}

/**
 * Place a folded lens's exit-pupil marker from the wide-open annulus pair at 1% of the analysis half-field.
 * Add the bisector's image-relative offset to the image vertex once. The offset follows global z because the
 * slopes are dy/dz, including on a returning leg. The radius is the annulus pair's half-separation at the
 * bisector pupil plane, scaled by r_s/ρ (stop radius / reference height). The marker implies the working
 * f-number only when the pair crosses on the image plane and represents the marginal ray cone. Defocus
 * or aberration can make the two values differ, by about 3% on the Vivitar Series 1 450 mm.
 * An obstructed stop has no paraxial ray from which to form a paraxial image of the stop.
 *
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns global axial position and marker radius in mm, or null when the annular pupil is unavailable
 */
export function annularExitPupilAtState(
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): { zMm: number; radiusMm: number } | null {
  if (!L.isFoldedOptics) return null;
  const state = prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT);
  const pupil = prepareAnnularExitPupil(state);
  if (!pupil?.baseline) return null;

  const {
    position,
    rays: [upper, lower],
  } = pupil.baseline;
  const zMm = state.imgZ + position;
  // Extend the two final legs to the pupil plane, in the same global coordinates as their terminal points.
  const upperY = upper.y + upper.uy * (zMm - upper.terminalPoint[2]);
  const lowerY = lower.y + lower.uy * (zMm - lower.terminalPoint[2]);
  const { stopSemiDiameterMm, referenceHeightMm } = pupil.zone;
  const radiusMm = (Math.abs(upperY - lowerY) / 2) * (stopSemiDiameterMm / referenceHeightMm);
  return Number.isFinite(zMm) && Number.isFinite(radiusMm) ? { zMm, radiusMm } : null;
}

/**
 * First-vertex semi-height of a centered diagram fan launched with slope `slopePerHeight` × height, so its rays leave
 * one axial point and its paraxial ray meets the stop rim (`axialFanSemiDiameter`).
 *
 * @param stopSD - current physical stop semi-diameter in mm
 * @param slopePerHeight - launch slope per mm of launch height, in 1/mm (the Tracks Focus `conjugateK`)
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns semi-height in mm; null for folded paths and a fan whose paraxial ray crosses the stop on axis
 */
export function axialFanSemiDiameterForRuntimeLens(
  stopSD: number,
  slopePerHeight: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): number | null {
  return axialFanSemiDiameter(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), {
    stopSD,
    slopePerHeight,
  });
}

/**
 * Diagram field angle whose paraxial chief ray lands no farther out than the angle's does at infinity focus.
 *
 * @param fieldAngleDeg - rectilinear field angle in degrees
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns field angle in degrees, never wider; unchanged at infinity focus and for finite-only, fisheye or folded lenses
 */
export function closeFocusFieldAngleDegForRuntimeLens(
  fieldAngleDeg: number,
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): number {
  // Only infinity-inclusive lenses have a reference angle to preserve.
  if (isFiniteOnlyFocus(L) || focusT === 0) return fieldAngleDeg;
  return closeFocusFieldAngleDeg(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT), fieldAngleDeg);
}

/**
 * Estimate focus-dependent conjugate correction from exact real-ray sensitivity.
 *
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns absolute object-point slope per height for finite-only lenses, relative correction otherwise
 */
export function conjugateKForRuntimeLens(focusT: number, zoomT: number, L: RuntimeLens, aberrationT = 0): number {
  if (isInfinityFocus(L, focusT)) return 0;
  return conjugateK(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
}

/**
 * Reciprocal distance from the first vertex to the paraxial object plane imaged onto the current image plane.
 *
 * @param focusT - normalized focus position
 * @param zoomT - normalized zoom position
 * @param L - runtime lens prescription
 * @param aberrationT - normalized aberration control position
 * @returns 1/s in 1/mm, positive for a real object; 0 at infinity focus and for folded paths
 */
export function paraxialObjectVergenceForRuntimeLens(
  focusT: number,
  zoomT: number,
  L: RuntimeLens,
  aberrationT = 0,
): number {
  if (isInfinityFocus(L, focusT)) return 0;
  return paraxialObjectVergence(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
}

/** What the focus labels need to know about one authored zoom station (a prime has one). */
interface StationFocus {
  zoomT: number;
  /** `paraxialInFocusVergence` of the infinity row in 1/mm: its printed image-plane residual; 0 on finite-only lenses. */
  infinityResidual: number;
  /**
   * Whether each focus keyframe has a modeled distance. False for a finite-only row without a real object, and for a
   * row of an infinity-capable lens whose spacings equal its infinity row.
   */
  modeled: boolean[];
}

/** Computed once per compiled lens. */
const STATION_FOCUS = new WeakMap<CompiledLens, StationFocus[]>();

function stationFocus(compiled: CompiledLens): StationFocus[] {
  const cached = STATION_FOCUS.get(compiled);
  if (cached) return cached;
  const count = compiled.flags.isZoom ? (compiled.source.zoom?.stations.length ?? 1) : 1;
  const finiteOnly = isFiniteOnlyFocus(compiled);
  const stations = Array.from({ length: count }, (_, station) => {
    const zoomT = zoomIndexToT(station, count);
    const first = prepareStateUncached(compiled, 0, zoomT, 0);
    const modeled = compiled.variables.focusPositions.map((focusT, keyframe) => {
      if (!finiteOnly && keyframe === 0) return true;
      const state = keyframe === 0 ? first : prepareStateUncached(compiled, focusT, zoomT, 0);
      return finiteOnly
        ? paraxialInFocusVergence(state) > 0
        : state.surfaces.some((surface, index) => surface.d !== first.surfaces[index].d);
    });
    return { zoomT, infinityResidual: finiteOnly ? 0 : paraxialInFocusVergence(first), modeled };
  });
  STATION_FOCUS.set(compiled, stations);
  return stations;
}

/**
 * Object-to-image distance, in metres, the focus labels report: where the lens state at this focus position is
 * paraxially in focus, with the image plane fixed.
 *
 * The gaps move linearly between authored focus rows, and the distance they focus at does not follow any simple rule
 * between those rows, so each position solves its own state. Two corrections keep the label steady:
 *
 * - The infinity row must read infinity, but its printed image plane usually leaves a small residual vergence. Near
 *   infinity a few micrometres of defocus move an in-focus distance by tens of metres, so the raw state would make the
 *   label jump at the infinity cutoff. The residual is subtracted in full at the infinity row and fades linearly to
 *   nothing at the first near row. Every authored row therefore keeps its own distance.
 * - Between zoom stations the interpolated gaps also leave a defocus that has nothing to do with focusing. The label
 *   solves the two bracketing stations instead and interpolates their inverse distances. A station authored without
 *   focus travel has no state to solve and gives its slider-convention distance, so the label blends from one rule to
 *   the other across the segment instead of jumping at the solved station.
 *
 * Object-to-image distance has a minimum around 1:1, so the label turns back up on a lens whose travel passes it.
 *
 * @param focusT - normalized focus position
 * @param L - runtime lens prescription
 * @param zoomT - normalized zoom position
 * @param aberrationT - normalized aberration control position for the real-object check
 * @returns metres; a finite-only state with no real object returns null.
 *   A finite-only lens falls back to the slider convention if no bracketing station has a modeled distance.
 *   An infinity-inclusive lens returns `Infinity` at or beyond infinity, or `null` when no modeled value is available
 */
export function modeledFocusDistanceAt(focusT: number, L: RuntimeLens, zoomT = 0, aberrationT = 0): number | null {
  if (isInfinityFocus(L, focusT)) return Infinity;
  const finiteOnly = isFiniteOnlyFocus(L);
  const fallback = () => (finiteOnly ? focusDistanceAt(focusT, L, zoomT) : null);
  if (L.isFoldedOptics) return fallback();
  const compiled = findCompiledLens(L);
  if (!compiled) return fallback();
  if (finiteOnly && !paraxialFiniteObjectPoint(prepareState(compiled, focusT, zoomT, aberrationT), 0)) return null;
  const stations = stationFocus(compiled);
  const zoom =
    stations.length > 1
      ? stationSegment(clampStationControl(zoomT), stations.length)
      : { fromIndex: 0, toIndex: 0, fraction: 0 };
  const control = isFixedFocus(L) ? 0 : clampStationControl(focusT);
  const focus = focusInterpolationSegment(compiled.variables.focusPositions, control);
  /** Inverse distance one station's state is in focus at, or null where a bracketing row has no modeled distance. */
  const solveStation = ({ zoomT: stationT, infinityResidual, modeled }: StationFocus): number | null => {
    // A bracketing row with zero weight may lack a modeled distance without effect.
    if (focus.fraction < 1 && !modeled[focus.fromIndex]) return null;
    if (focus.fraction > 0 && !modeled[focus.toIndex]) return null;
    const state = prepareStateUncached(compiled, control, stationT, 0);
    const residual = focus.fromIndex === 0 ? infinityResidual * (1 - focus.fraction) : 0;
    const vergence = paraxialInFocusVergence(state) - residual;
    // At or beyond infinity a station adds no inverse distance; a real object adds the inverse of its distance.
    if (vergence > 0) return 1000 / (1 / vergence + state.totalTrack);
    return finiteOnly ? null : 0;
  };
  const bracket = [
    { station: stations[zoom.fromIndex], weight: 1 - zoom.fraction },
    { station: stations[zoom.toIndex], weight: zoom.fraction },
  ]
    .filter(({ weight }) => weight > 0)
    .map(({ station, weight }) => ({ station, weight, solved: solveStation(station) }));
  if (bracket.every(({ solved }) => solved === null)) return fallback();
  let inverse = 0;
  for (const { station, weight, solved } of bracket) {
    const conventionM = solved === null ? focusDistanceAt(control, L, station.zoomT) : null;
    inverse += weight * (solved ?? (conventionM === null ? 0 : 1 / conventionM));
  }
  const distance = inverse > 0 ? 1 / inverse : Infinity;
  return finiteOnly && (!Number.isFinite(distance) || distance <= 0) ? fallback() : distance;
}

export { type ChiefRaySolveResult } from "../field/chiefRaySolve.js";
export { type EntrancePupilState } from "../field/geometry.js";
export { type ImageHeightInversionResult } from "../field/imageHeight.js";
export {
  offsetVectorFieldRay,
  type FieldGeometryState,
  type OffsetVectorFieldRay,
  type VectorFieldRayLaunch,
} from "../field/launch.js";

/** Preserve the baseline prescription envelope for legacy launch callers. */
export function computeBoundingSphereLaunchRadiusMmForRuntimeLens(L: RuntimeLens, chiefB: number): number {
  return computeBoundingSphereLaunchRadiusMm(prepareState(compiledLensFromRuntime(L), 0, 0), chiefB);
}
/** Resolve the prepared owner for legacy vector field launches. */
export function computeBoundingSphereVectorFieldLaunchForRuntimeLens(
  L: RuntimeLens,
  geometry: FieldGeometryState,
  fieldAngleXDeg: number,
  fieldAngleYDeg: number,
  aberrationT = 0,
): VectorFieldRayLaunch | null {
  void aberrationT;
  return computeBoundingSphereVectorFieldLaunch(prepareState(compiledLensFromRuntime(L), 0, 0), {
    geometry,
    fieldAngleXDeg,
    fieldAngleYDeg,
  });
}
