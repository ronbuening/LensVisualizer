/**
 * Pupil aberration analysis — entrance and exit pupil position variation across the field.
 *
 * In first-order (paraxial) optics the pupil positions are constant for all field angles.
 * Real lenses deviate: both the apparent entrance pupil (EP) and exit pupil (XP) shift as
 * a function of field angle.  These shifts — pupil aberrations — couple into distortion,
 * vignetting, and off-axis ray geometry.
 *
 * ── Entrance Pupil (EP) Aberration ──────────────────────────────────────────────────────
 *
 * The core quantity is the chief-ray correction ratio:
 *   r(θ) = solvedYChief(θ) / paraxialYChief(θ)
 * where solvedYChief is the iteratively bisected launch height that places the
 * chief ray at the stop center.  r = 1 everywhere means no EP aberration.
 *
 * From r the EP z-shift follows directly:
 *   Δz_EP(θ) = (r − 1) × epRatio   [mm, relative to paraxial EP position]
 *
 * ── Exit Pupil (XP) Aberration ─────────────────────────────────────────────────────────
 *
 * For each field angle, the same iteratively-solved chief ray is traced through the
 * full lens system.  The exit slope u' and height y' at the last surface give the
 * real XP z-position by back-projection:
 *   xpZ_real(θ) = −y'_last / u'_last   [mm, relative to last surface]
 *
 * The XP shift is the deviation from the on-axis paraxial value:
 *   Δz_XP(θ) = xpZ_real(θ) − xpZRelLastSurf_paraxial
 *
 * A centrally obstructed stop blocks that chief ray at every field, and the near-axis rays the paraxial value is
 * built from. There the bisector of the two annulus reference rays stands in for the chief ray, and the baseline is
 * the same back-projection at a field close to the axis (`prepareAnnularExitPupil`).
 */

import type { PreparedGeometry } from "../../types.js";

import { uniformFieldFraction } from "../sampling.js";

import { prepareRayTrace } from "../../trace/rayAdapters.js";
import {
  computeAnalysisFieldGeometryAtState,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../state/fieldAdapters.js";
import type { FieldGeometryState } from "../../field/launch.js";
import { isFiniteOnlyFocus, isInfinityFocus } from "../../state/focusDistance.js";
import { paraxialPupilGeometry } from "../../first-order/pupils.js";
import { traceParaxialSurfaces } from "../../math/paraxial.js";
import { epZRelStopAtZoom, xpZRelLastSurfAtZoom } from "../../state/stationTables.js";
import { compiledLensFromRuntime } from "../../prescription/identity.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { prepareState } from "../../state/preparedGeometry.js";
import { layoutFromPrepared } from "../../state/layout.js";
import { directionFromMeridionalSlope } from "../../math/vector.js";
import { traceGeometryToStop } from "../../trace/stopTrace.js";
import type { TraceGeometry, TraceOptions } from "../../trace/types.js";
import type { Ray3 } from "../../types.js";
import { projectionLaunchSlopeForField } from "../../field/projection.js";
import { traceAnnularReferenceRays } from "../../field/annularReference.js";
import { annularStopZoneForState } from "../../field/geometry.js";

import type { AnalysisRequest } from "../request.js";

// ─── Types ───────────────────────────────────────────────────────────────────

/** One field-angle sample in an entrance-pupil aberration profile. */
export interface PupilAberrationSample {
  /** Normalized field position: 0 = on-axis, 1 = vignetting-limited half-field. */
  fieldFrac: number;
  /** Field angle in degrees. */
  fieldDeg: number;
  /**
   * Ratio of iteratively solved chief-ray launch height to the paraxial prediction:
   *   chiefRayCorrection = solvedYChief / paraxialYChief
   *
   * 1.0 → no pupil aberration at this angle.
   * > 1  → apparent EP has shifted away from the object (toward the lens).
   * < 1  → apparent EP has shifted toward the object.
   *
   * Only the on-axis sample reports exactly 1.0; every other field is solved
   * through the stop.
   */
  chiefRayCorrection: number;
  /**
   * Change in entrance-pupil z-position from the on-axis paraxial value (mm).
   *
   * Derivation:
   *   paraxialYChief = epRatio × tan(θ)         [mm, launch height]
   *   EP z from 1st surface (paraxial) = epRatio [mm]
   *   EP z from 1st surface (real)    = solvedYChief / tan(θ)
   *                                    = chiefRayCorrection × epRatio
   *   Δz_EP = (chiefRayCorrection − 1) × epRatio
   *
   * Positive → EP moved away from object (toward lens / image side).
   */
  epShiftMm: number;
}

/** Entrance-pupil aberration profile sampled across the full field. */
export interface PupilAberrationProfile {
  /** One sample per field angle, from 0° to the vignetting-limited half-field. */
  samples: PupilAberrationSample[];
  /**
   * On-axis paraxial entrance-pupil z-position relative to the stop (mm).
   * Zoom-interpolated for zoom lenses.  Negative = EP is in front of the stop
   * (toward the object), which is the typical case for rear-stop designs.
   */
  paraxialEpZRelStop: number;
  /** Maximum |epShiftMm| across all field samples (mm). */
  maxAbsShiftMm: number;
  /** Vignetting-limited half-field angle used for sampling (degrees). */
  halfFieldDeg: number;
}

/** One field-angle sample in an exit-pupil aberration profile. */
export interface ExitPupilAberrationSample {
  /** Normalized field position: 0 = on-axis, 1 = vignetting-limited half-field. */
  fieldFrac: number;
  /** Field angle in degrees. */
  fieldDeg: number;
  /**
   * Real exit-pupil z-position relative to the last surface at this field angle (mm).
   *
   * Derived by tracing the iteratively solved chief ray through the full system,
   * then back-projecting: xpZRelLastSurf = −y'_last / u'_last.
   *
   * At θ = 0 the chief ray degenerates to the axis; this sample uses the on-axis
   * paraxial value so xpShiftMm = 0.
   */
  xpZRelLastSurf: number;
  /**
   * Change in exit-pupil z-position from the on-axis paraxial value (mm).
   *
   * Δz_XP = xpZRelLastSurf(θ) − xpZRelLastSurf_paraxial
   *
   * Positive → XP moved away from lens (toward image / sensor side).
   * Negative → XP moved into the lens.
   */
  xpShiftMm: number;
}

/** Exit-pupil aberration profile sampled across the full field. */
export interface ExitPupilAberrationProfile {
  /** One sample per field angle, from 0° to the vignetting-limited half-field. */
  samples: ExitPupilAberrationSample[];
  /**
   * On-axis paraxial exit-pupil z-position relative to the last surface (mm).
   * Zoom-interpolated for zoom lenses.
   */
  paraxialXpZRelLastSurf: number;
  /** Maximum |xpShiftMm| across all field samples (mm). */
  maxAbsShiftMm: number;
  /** Vignetting-limited half-field angle used for sampling (degrees). */
  halfFieldDeg: number;
}

// ─── Constants ───────────────────────────────────────────────────────────────

/** Default number of field samples (0° through halfField). */
export const PUPIL_ABERRATION_SAMPLE_COUNT = 17;

/** Share of the half-field at which an obstructed stop's exit-pupil baseline is back-projected. */
const ANNULAR_EXIT_PUPIL_BASELINE_FIELD_FRACTION = 0.01;

/**
 * Exit-pupil back-projection for a centrally obstructed stop.
 *
 * The two annulus reference rays of a field meet at a point in image space, and the line through that point that
 * bisects their directions stands in for the blocked chief ray: it is the chief ray exactly wherever the pair is
 * symmetric about it. Averaging the two rays' heights and slopes instead would misplace the pupil by the square of
 * their convergence angle. Both rays must reach the image; a field where one is lost has no position.
 *
 * @param state - prepared geometry for the current controls
 * @param geometry - field geometry whose half-field the samples span
 * @returns the baseline near the axis and a per-field position, in mm from the last surface (from the image plane
 *   on a folded path, where a ray is reported); null when the stop's centre is clear
 */
function prepareAnnularExitPupil(
  state: PreparedGeometry,
  geometry: FieldGeometryState,
): { baseline: number | null; at: (fieldAngleDeg: number) => number | null } | null {
  if (!annularStopZoneForState(state)) return null;
  const at = (fieldAngleDeg: number): number | null => {
    const rays = traceAnnularReferenceRays(state, { fieldAngleDeg, geometry });
    if (!rays || !rays[0].trace || !rays[1].trace) return null;
    const [upper, lower] = [rays[0].trace, rays[1].trace];
    // eslint-disable-next-line no-restricted-syntax -- slope of the bisector of two traced rays, not a field launch
    const bisectorSlope = Math.tan((Math.atan(upper.u) + Math.atan(lower.u)) / 2);
    if (!(Math.abs(upper.u - lower.u) > 1e-12) || !(Math.abs(bisectorSlope) > 1e-9)) return null;
    const crossing = (lower.y - upper.y) / (upper.u - lower.u);
    const position = crossing - (upper.y + upper.u * crossing) / bisectorSlope;
    return Number.isFinite(position) ? position : null;
  };
  return { baseline: at(geometry.halfFieldDeg * ANNULAR_EXIT_PUPIL_BASELINE_FIELD_FRACTION), at };
}

function computeStatePupilBaselines(
  state: PreparedGeometry,
  geometry: FieldGeometryState,
): { paraxialEpZRelStop: number; paraxialXpZRelLastSurf: number } {
  const L = runtimeView(state.lens);
  const focusT = state.focusT;
  const zoomT = state.zoomT;
  const aberrationT = state.aberrationT;

  if (isInfinityFocus(state.lens, focusT) && aberrationT === 0) {
    return {
      paraxialEpZRelStop: epZRelStopAtZoom(zoomT, L),
      paraxialXpZRelLastSurf: xpZRelLastSurfAtZoom(zoomT, L),
    };
  }

  const traceGeometry = prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT).traceGeometry;
  const layout = layoutFromPrepared(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
  const delta = 1e-4;
  const marginalStop = traceStateSurfacesReal(traceGeometry, delta, 0, { stopAt: L.stopIdx });
  const chiefStop = traceStateSurfacesReal(traceGeometry, 0, delta, { stopAt: L.stopIdx });
  const realYRatio = isFinite(marginalStop.y) ? marginalStop.y / delta : geometry.yRatio;
  const realB = isFinite(chiefStop.y) ? chiefStop.y / delta : geometry.b;
  const paraxialEpZRelStop =
    Math.abs(realYRatio) > 1e-9 ? realB / realYRatio - layout.z[L.stopIdx] : epZRelStopAtZoom(zoomT, L);

  const marginalFull = traceStateSurfacesReal(traceGeometry, delta, 0, { skipLastTransfer: true });
  const chiefFull = traceStateSurfacesReal(traceGeometry, 0, delta, { skipLastTransfer: true });
  let paraxialXpZRelLastSurf = xpZRelLastSurfAtZoom(zoomT, L);
  if (isFinite(marginalFull.y) && isFinite(chiefFull.y)) {
    const mY = marginalFull.y / delta;
    const mU = marginalFull.u / delta;
    const cY = chiefFull.y / delta;
    const cU = chiefFull.u / delta;
    const xpY = realYRatio * cY - realB * mY;
    const xpU = realYRatio * cU - realB * mU;
    paraxialXpZRelLastSurf = Math.abs(xpU) > 1e-9 ? -xpY / xpU : Infinity;
  }

  return { paraxialEpZRelStop, paraxialXpZRelLastSurf };
}

function finiteFocusPupils(request: AnalysisRequest): BothPupilAberrationProfiles {
  const state = request.preparedGeometry;
  const { yRatio, b, epRatio } = paraxialPupilGeometry(state);
  const paraxialEpZRelStop = state.z[0] + epRatio - state.z[state.lens.stop.surfaceIndex];
  const marginal = traceParaxialSurfaces(state.surfaces, 1, 0, { skipLastTransfer: true });
  const chief = traceParaxialSurfaces(state.surfaces, 0, 1, { skipLastTransfer: true });
  // This linear combination crosses the stop center. Its exit intercept locates the stop's paraxial image.
  const xpY = yRatio * chief.y - b * marginal.y;
  const xpU = yRatio * chief.u - b * marginal.u;
  const paraxialXpZRelLastSurf = Math.abs(xpU) > 1e-9 ? -xpY / xpU : Infinity;
  const halfFieldDeg = request.fieldGeometry?.halfFieldDeg ?? 0;
  return {
    ep: { paraxialEpZRelStop, halfFieldDeg, samples: [], maxAbsShiftMm: 0 },
    xp: { paraxialXpZRelLastSurf, halfFieldDeg, samples: [], maxAbsShiftMm: 0 },
    halfFieldDeg,
    maxAbsEpShiftMm: 0,
    maxAbsXpShiftMm: 0,
  };
}

// ─── Entrance Pupil Aberration ────────────────────────────────────────────────

/**
 * Compute the entrance-pupil aberration profile across the field.
 *
 * Samples fieldAngle from 0 to halfField at evenly-spaced intervals.  For each
 * sample, calls solveChiefRay to find the exact chief-ray launch
 * height, compares it to the paraxial prediction, and computes the resulting
 * EP z-shift in mm.
 *
 * All values are state-aware: focus and zoom shifts are accounted for.
 *
 * @param request - prepared focus/zoom/aberration controls, optional field geometry and field sample count
 * @returns field-ordered pupil positions and shifts in mm
 */
export function computePupilAberrationProfile(request: AnalysisRequest): PupilAberrationProfile {
  if (isFiniteOnlyFocus(request.preparedGeometry.lens)) return finiteFocusPupils(request).ep;
  const { focusT, zoomT, aberrationT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  const sampleCount = request.sampling.pupilAberrationSampleCount ?? PUPIL_ABERRATION_SAMPLE_COUNT;
  const geometry = request.fieldGeometry ?? undefined;
  const geom = geometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const { halfFieldDeg, epRatio } = geom;
  const { paraxialEpZRelStop } = computeStatePupilBaselines(request.preparedGeometry, geom);

  const n = Math.max(sampleCount, 2);
  const samples: PupilAberrationSample[] = [];

  for (let i = 0; i < n; i++) {
    const fieldFrac = uniformFieldFraction(i, n);
    const fieldDeg = fieldFrac * halfFieldDeg;
    const launch = projectionLaunchSlopeForField(L, fieldDeg);
    const solve = solveChiefRay(fieldDeg, focusT, zoomT, L, geom, aberrationT);
    if (launch.status === "out-of-domain") {
      samples.push({ fieldFrac, fieldDeg, chiefRayCorrection: 1, epShiftMm: 0 });
      continue;
    }

    let chiefRayCorrection = 1;
    let epShiftMm = 0;

    // paraxialYChief = −epRatio × uField (mm).  Zero at fieldDeg = 0.
    const paraxialYChief = -epRatio * launch.uField;
    if (Math.abs(paraxialYChief) > 1e-12) {
      const solvedYChief = solve.yLaunch;
      chiefRayCorrection = isFinite(solvedYChief) ? solvedYChief / paraxialYChief : 1;
      epShiftMm = (chiefRayCorrection - 1) * epRatio;
    }

    samples.push({ fieldFrac, fieldDeg, chiefRayCorrection, epShiftMm });
  }

  const maxAbsShiftMm = Math.max(...samples.map((s) => Math.abs(s.epShiftMm)));

  return { samples, paraxialEpZRelStop, maxAbsShiftMm, halfFieldDeg };
}

// ─── Exit Pupil Aberration ────────────────────────────────────────────────────

/**
 * Compute the exit-pupil aberration profile across the field.
 *
 * For each field angle, traces the iteratively-solved chief ray through the full
 * lens system and back-projects its exit slope to find the real XP z-position.
 * The deviation from the on-axis paraxial XP is the XP aberration.
 *
 * The on-axis sample (θ = 0) always reports xpShiftMm = 0 because the chief ray
 * degenerates to the optical axis at that angle — the paraxial XP value is used
 * directly.
 *
 * All values are state-aware: focus and zoom shifts are accounted for.
 *
 * @param request - prepared focus/zoom/aberration controls, optional field geometry and field sample count
 * @returns field-ordered pupil positions and shifts in mm
 */
export function computeExitPupilAberrationProfile(request: AnalysisRequest): ExitPupilAberrationProfile {
  if (isFiniteOnlyFocus(request.preparedGeometry.lens)) return finiteFocusPupils(request).xp;
  const { focusT, zoomT, aberrationT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  const sampleCount = request.sampling.pupilAberrationSampleCount ?? PUPIL_ABERRATION_SAMPLE_COUNT;
  const geometry = request.fieldGeometry ?? undefined;
  const geom = geometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const { halfFieldDeg } = geom;
  const annular = prepareAnnularExitPupil(request.preparedGeometry, geom);
  const paraxialXpZRelLastSurf =
    annular?.baseline ?? computeStatePupilBaselines(request.preparedGeometry, geom).paraxialXpZRelLastSurf;

  const n = Math.max(sampleCount, 2);

  // Guard: telecentric exit (XP at infinity) — shifts are undefined, return zero-shift profile.
  if (!isFinite(paraxialXpZRelLastSurf)) {
    const samples: ExitPupilAberrationSample[] = Array.from({ length: n }, (_, i) => ({
      fieldFrac: uniformFieldFraction(i, n),
      fieldDeg: uniformFieldFraction(i, n) * halfFieldDeg,
      xpZRelLastSurf: Infinity,
      xpShiftMm: 0,
    }));
    return { samples, paraxialXpZRelLastSurf: Infinity, maxAbsShiftMm: 0, halfFieldDeg };
  }

  // zPos is required by traceRay for building visualization paths; compute once.
  const { z: zPos } = layoutFromPrepared(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
  const prepared = prepareRayTrace(L, { zPos, focusT, zoomT, ghost: true, aberrationT });

  const samples: ExitPupilAberrationSample[] = [];

  for (let i = 0; i < n; i++) {
    const fieldFrac = uniformFieldFraction(i, n);
    const fieldDeg = fieldFrac * halfFieldDeg;
    const launch = projectionLaunchSlopeForField(L, fieldDeg);
    const solve = solveChiefRay(fieldDeg, focusT, zoomT, L, geom, aberrationT);
    if (launch.status === "out-of-domain" && !solve.vectorLaunch) {
      samples.push({ fieldFrac, fieldDeg, xpZRelLastSurf: paraxialXpZRelLastSurf, xpShiftMm: 0 });
      continue;
    }
    const uField = launch.uField;

    let xpZRelLastSurf = paraxialXpZRelLastSurf;
    let xpShiftMm = 0;

    // At θ = 0, uField = 0 and the chief ray is the optical axis — no useful
    // back-projection is possible.  Use the paraxial baseline directly.
    if (annular) {
      const position = Math.abs(fieldDeg) > 1e-9 ? annular.at(fieldDeg) : null;
      if (position !== null && annular.baseline !== null) {
        xpZRelLastSurf = position;
        xpShiftMm = position - paraxialXpZRelLastSurf;
      }
    } else if (Math.abs(fieldDeg) > 1e-9) {
      const yChief = solve.yLaunch;
      const result = solve.vectorLaunch
        ? prepareRayTrace(L, {
            zPos,
            focusT,
            zoomT,
            ghost: true,
            aberrationT,
            launchBoundT: solve.vectorLaunch.launchBoundT,
          }).vector(solve.vectorLaunch)
        : prepared.ray(yChief, uField);

      // Back-project: XP z = −y_last / u_last (relative to last surface).
      // Guard against near-zero exit slope (XP at infinity).
      if (isFinite(result.y) && isFinite(result.u) && Math.abs(result.u) > 1e-9) {
        xpZRelLastSurf = -result.y / result.u;
        xpShiftMm = xpZRelLastSurf - paraxialXpZRelLastSurf;
      }
    }

    samples.push({ fieldFrac, fieldDeg, xpZRelLastSurf, xpShiftMm });
  }

  const maxAbsShiftMm = Math.max(...samples.map((s) => Math.abs(s.xpShiftMm)));

  return { samples, paraxialXpZRelLastSurf, maxAbsShiftMm, halfFieldDeg };
}

// ─── Combined Profile ─────────────────────────────────────────────────────────

/** EP and XP aberration profiles computed together, sharing the per-angle chief-ray bisection. */
export interface BothPupilAberrationProfiles {
  ep: PupilAberrationProfile;
  xp: ExitPupilAberrationProfile;
  /** Vignetting-limited half-field angle (degrees). Mirrors ep.halfFieldDeg. */
  halfFieldDeg: number;
  /** Maximum |epShiftMm| across all field samples (mm). Mirrors ep.maxAbsShiftMm. */
  maxAbsEpShiftMm: number;
  /** Maximum |xpShiftMm| across all field samples (mm). Mirrors xp.maxAbsShiftMm. */
  maxAbsXpShiftMm: number;
}

/**
 * Compute both entrance- and exit-pupil aberration profiles in a single pass.
 *
 * Equivalent to calling computePupilAberrationProfile and computeExitPupilAberrationProfile
 * separately, but shares the per-angle solveChiefRay bisection call and the
 * doLayout call, halving the bisection work when both profiles are needed.
 *
 * @param request - prepared focus/zoom/aberration controls, optional field geometry and field sample count
 * @returns field-ordered pupil positions and shifts in mm
 */
export function computeBothPupilAberrationProfiles(request: AnalysisRequest): BothPupilAberrationProfiles {
  if (isFiniteOnlyFocus(request.preparedGeometry.lens)) return finiteFocusPupils(request);
  const { focusT, zoomT, aberrationT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  const sampleCount = request.sampling.pupilAberrationSampleCount ?? PUPIL_ABERRATION_SAMPLE_COUNT;
  const geometry = request.fieldGeometry ?? undefined;
  const geom = geometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const { halfFieldDeg, epRatio } = geom;
  const baselines = computeStatePupilBaselines(request.preparedGeometry, geom);
  const { paraxialEpZRelStop } = baselines;
  const annular = prepareAnnularExitPupil(request.preparedGeometry, geom);
  const paraxialXpZRelLastSurf = annular?.baseline ?? baselines.paraxialXpZRelLastSurf;

  const n = Math.max(sampleCount, 2);

  // Telecentric exit (XP at infinity) — compute EP normally, return zero-shift XP profile.
  if (!isFinite(paraxialXpZRelLastSurf)) {
    const epOnlyLoop = (): PupilAberrationProfile => {
      const samples: PupilAberrationSample[] = [];
      for (let i = 0; i < n; i++) {
        const fieldFrac = uniformFieldFraction(i, n);
        const fieldDeg = fieldFrac * halfFieldDeg;
        const launch = projectionLaunchSlopeForField(L, fieldDeg);
        if (launch.status === "out-of-domain") {
          samples.push({ fieldFrac, fieldDeg, chiefRayCorrection: 1, epShiftMm: 0 });
          continue;
        }
        const paraxialYChief = -epRatio * launch.uField;
        let chiefRayCorrection = 1;
        let epShiftMm = 0;
        if (Math.abs(paraxialYChief) > 1e-12) {
          const solvedYChief = solveChiefRay(fieldDeg, focusT, zoomT, L, geom, aberrationT).yLaunch;
          chiefRayCorrection = isFinite(solvedYChief) ? solvedYChief / paraxialYChief : 1;
          epShiftMm = (chiefRayCorrection - 1) * epRatio;
        }
        samples.push({ fieldFrac, fieldDeg, chiefRayCorrection, epShiftMm });
      }
      const maxAbsShiftMm = Math.max(...samples.map((s) => Math.abs(s.epShiftMm)));
      return { samples, paraxialEpZRelStop, maxAbsShiftMm, halfFieldDeg };
    };

    const ep = epOnlyLoop();
    const xpSamples: ExitPupilAberrationSample[] = Array.from({ length: n }, (_, i) => ({
      fieldFrac: uniformFieldFraction(i, n),
      fieldDeg: uniformFieldFraction(i, n) * halfFieldDeg,
      xpZRelLastSurf: Infinity,
      xpShiftMm: 0,
    }));
    const xp: ExitPupilAberrationProfile = {
      samples: xpSamples,
      paraxialXpZRelLastSurf: Infinity,
      maxAbsShiftMm: 0,
      halfFieldDeg,
    };
    return { ep, xp, halfFieldDeg, maxAbsEpShiftMm: ep.maxAbsShiftMm, maxAbsXpShiftMm: 0 };
  }

  const { z: zPos } = layoutFromPrepared(prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT));
  const prepared = prepareRayTrace(L, { zPos, focusT, zoomT, ghost: true, aberrationT });

  const epSamples: PupilAberrationSample[] = [];
  const xpSamples: ExitPupilAberrationSample[] = [];

  for (let i = 0; i < n; i++) {
    const fieldFrac = uniformFieldFraction(i, n);
    const fieldDeg = fieldFrac * halfFieldDeg;
    const launch = projectionLaunchSlopeForField(L, fieldDeg);
    const solve = solveChiefRay(fieldDeg, focusT, zoomT, L, geom, aberrationT);
    if (launch.status === "out-of-domain" && !solve.vectorLaunch) {
      epSamples.push({ fieldFrac, fieldDeg, chiefRayCorrection: 1, epShiftMm: 0 });
      xpSamples.push({ fieldFrac, fieldDeg, xpZRelLastSurf: paraxialXpZRelLastSurf, xpShiftMm: 0 });
      continue;
    }
    const uField = launch.uField;

    let chiefRayCorrection = 1;
    let epShiftMm = 0;
    let xpZRelLastSurf = paraxialXpZRelLastSurf;
    let xpShiftMm = 0;

    const paraxialYChief = -epRatio * uField;

    if (Math.abs(fieldDeg) > 1e-9) {
      const yChief = solve.yLaunch;

      // EP fields
      if (launch.status !== "out-of-domain" && Math.abs(paraxialYChief) > 1e-12) {
        chiefRayCorrection = isFinite(yChief) ? yChief / paraxialYChief : 1;
        epShiftMm = (chiefRayCorrection - 1) * epRatio;
      }

      if (annular) {
        // XP fields — the stop-centre chief ray is blocked, so back-project the mean annulus reference ray.
        const position = annular.at(fieldDeg);
        if (position !== null && annular.baseline !== null) {
          xpZRelLastSurf = position;
          xpShiftMm = position - paraxialXpZRelLastSurf;
        }
      } else {
        // XP fields — trace the same solved chief ray through the full system
        const result = solve.vectorLaunch
          ? prepareRayTrace(L, {
              zPos,
              focusT,
              zoomT,
              ghost: true,
              aberrationT,
              launchBoundT: solve.vectorLaunch.launchBoundT,
            }).vector(solve.vectorLaunch)
          : prepared.ray(yChief, uField);
        if (isFinite(result.y) && isFinite(result.u) && Math.abs(result.u) > 1e-9) {
          xpZRelLastSurf = -result.y / result.u;
          xpShiftMm = xpZRelLastSurf - paraxialXpZRelLastSurf;
        }
      }
    }

    epSamples.push({ fieldFrac, fieldDeg, chiefRayCorrection, epShiftMm });
    xpSamples.push({ fieldFrac, fieldDeg, xpZRelLastSurf, xpShiftMm });
  }

  const maxAbsEpShiftMm = Math.max(...epSamples.map((s) => Math.abs(s.epShiftMm)));
  const maxAbsXpShiftMm = Math.max(...xpSamples.map((s) => Math.abs(s.xpShiftMm)));

  const ep: PupilAberrationProfile = {
    samples: epSamples,
    paraxialEpZRelStop,
    maxAbsShiftMm: maxAbsEpShiftMm,
    halfFieldDeg,
  };
  const xp: ExitPupilAberrationProfile = {
    samples: xpSamples,
    paraxialXpZRelLastSurf,
    maxAbsShiftMm: maxAbsXpShiftMm,
    halfFieldDeg,
  };

  return { ep, xp, halfFieldDeg, maxAbsEpShiftMm, maxAbsXpShiftMm };
}

function traceStateSurfacesReal(
  geometry: TraceGeometry,
  y0: number,
  u0: number,
  traceOptions: TraceOptions = {},
): { y: number; u: number } {
  /* Preserve the first-vertex basis and the old lead, including tilted first surfaces. */
  const first = geometry.surfaces[0];
  const normal = first.interaction.normal;
  const lead = normal
    ? Math.max(1, (Math.abs(normal[2]) > 1e-12 ? Math.abs((first.sd * normal[1]) / normal[2]) : 2 * first.sd) + 1)
    : Math.max(1, Math.abs(first.profile.sag(first.sd)) + 1);
  const input: Ray3 = {
    origin: [0, y0 - u0 * lead, geometry.z[0] - lead],
    direction: directionFromMeridionalSlope(u0) ?? [NaN, NaN, NaN],
  };
  if (geometry.traversal.kind === "generalized" && traceOptions.stopAt !== undefined) {
    const result = traceGeometryToStop(geometry, input, traceOptions.stopAt, traceOptions);
    return { y: result.found ? result.y : NaN, u: result.found ? result.uy : NaN };
  }

  const traverse = traceOptions.stopAt === undefined ? geometry.traversal.full : geometry.traversal.partial;
  const result = traverse(geometry, input, { ...traceOptions, capture: "terminal" });
  const failed = result.failureReason !== null;
  return { y: failed ? NaN : result.y, u: failed ? NaN : result.uy };
}
