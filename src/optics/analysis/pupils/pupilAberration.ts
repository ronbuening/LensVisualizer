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

import { prepareRayTrace, traceEngineRay } from "../../trace/rayAdapters.js";
import {
  computeAnalysisFieldGeometryAtState,
  prepareAnnularExitPupil,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../state/fieldAdapters.js";
import { prepareFoldedDesignPath } from "../../field/geometry.js";
import { annularFieldReference } from "../../field/annularFieldReference.js";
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
import type { EngineTraceResult, TraceGeometry, TraceOptions } from "../../trace/types.js";
import type { Ray3 } from "../../types.js";
import type { VectorRayTraceInput } from "../../trace/rayAdapters.js";
import { projectionLaunchSlopeForField } from "../../field/projection.js";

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
interface ExitPupilField {
  /** Normalized field position: 0 = on-axis, 1 = vignetting-limited half-field. */
  fieldFrac: number;
  /** Field angle in degrees. */
  fieldDeg: number;
}

interface MeasuredExitPupilSample extends ExitPupilField {
  /**
   * Real exit-pupil z-position relative to the last surface at this field angle (mm).
   *
   * Derived by tracing the iteratively solved chief ray through the full system,
   * then back-projecting: xpZRelLastSurf = −y'_last / u'_last.
   *
   * On coaxial folded paths the reporting plane is the image vertex, with distances
   * signed along the final leg.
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
  reason?: never;
}

/** An obstructed pupil needs a whole reference pair and a finite bisector position. */
export type ExitPupilAberrationSample =
  | MeasuredExitPupilSample
  | (ExitPupilField & {
      xpZRelLastSurf: null;
      xpShiftMm: null;
      reason: "incomplete-annulus-pair" | "annular-pupil-undefined";
    });

/** Exit-pupil aberration profile sampled across the full field. */
export interface ExitPupilAberrationProfile {
  /** One sample per field angle, from 0° to the vignetting-limited half-field. */
  samples: ExitPupilAberrationSample[];
  /**
   * On-axis paraxial exit-pupil z-position relative to the last surface (mm).
   * Coaxial folded baselines are relative to the image vertex; annular pupils use the 1% field pair.
   * Zoom-interpolated for zoom lenses.
   */
  paraxialXpZRelLastSurf: number;
  /** Maximum |xpShiftMm| across the measured field samples (mm), or null if none is defined. */
  maxAbsShiftMm: number | null;
  /** Vignetting-limited half-field angle used for sampling (degrees). */
  halfFieldDeg: number;
  /** Set when an obstructed stop's annulus-pair bisector stands in for the chief ray; absent for a chief-ray profile. */
  reference?: "annulus-pair";
}

// ─── Constants ───────────────────────────────────────────────────────────────

/** Default number of field samples (0° through halfField). */
export const PUPIL_ABERRATION_SAMPLE_COUNT = 17;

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

function clearFoldedExitPupil(state: PreparedGeometry) {
  if (
    !state.lens.flags.isFoldedOptics ||
    Math.abs(state.imagePlane.normal[1]) > 1e-9 ||
    Math.abs(state.imagePlane.point[1]) > 1e-9
  )
    return null;

  const path = prepareFoldedDesignPath(state);
  if (!path) return null;
  const atVertex = (ray: EngineTraceResult<"hits">) => {
    if (path.classify(ray) !== "transmitted") return null;
    const [, y, z] = ray.terminalPoint;
    const [, dy, dz] = ray.terminalDirection;
    if (Math.abs(dz) < 1e-12) return null;
    const u = dy / dz;
    // Propagate the final line to the image vertex's axial coordinate, including on curved film.
    return { y: y + (state.imgZ - z) * u, u, direction: Math.sign(dz) };
  };

  // A smaller near-axis basis keeps cubic ray terms below the pupil's telecentric slope threshold.
  const delta = 1e-5;
  const stopAt = state.lens.stop.surfaceIndex;
  const marginalStop = traceStateSurfacesReal(state.traceGeometry, delta, 0, { stopAt }).y / delta;
  const chiefStop = traceStateSurfacesReal(state.traceGeometry, 0, delta, { stopAt }).y / delta;
  const marginal = atVertex(path.traceSlope(delta, 0));
  const chief = atVertex(path.traceSlope(0, delta));
  if (!marginal || !chief || !Number.isFinite(marginalStop) || !Number.isFinite(chiefStop)) return null;

  // The basis combination crosses the stop centre. Its output intercept images that stop.
  const y = (marginalStop * chief.y - chiefStop * marginal.y) / delta;
  const u = (marginalStop * chief.u - chiefStop * marginal.u) / delta;
  return {
    baseline: Math.abs(u) > 1e-9 ? (-y / u) * chief.direction : Infinity,
    position(yLaunch: number, slope: number, vector: VectorRayTraceInput | undefined) {
      const output = atVertex(
        vector
          ? traceEngineRay(state, vector, {
              capture: "hits",
              checkSemiDiameter: true,
              stopOnClip: true,
              launchBoundT: vector.launchBoundT,
            })
          : path.traceSlope(yLaunch, slope),
      );
      return output && Math.abs(output.u) > 1e-9 ? (-output.y / output.u) * output.direction : null;
    },
  };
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

function computeAnnularExitPupilProfile(
  state: PreparedGeometry,
  geometry: FieldGeometryState,
  annular: NonNullable<ReturnType<typeof prepareAnnularExitPupil>>,
  n: number,
  fallbackBaseline: number,
): ExitPupilAberrationProfile {
  const { halfFieldDeg } = geometry;
  const baseline = annular.baseline;
  // The M1 helper projects along global z. Report positive distances along the emerging ray.
  const direction = baseline && baseline.rays[0].terminalDirection[2] < 0 ? -1 : 1;
  const paraxialXpZRelLastSurf = baseline ? direction * baseline.position : fallbackBaseline;
  const samples: ExitPupilAberrationSample[] = [];
  let maxAbsShiftMm: number | null = null;

  for (let i = 0; i < n; i++) {
    const fieldFrac = uniformFieldFraction(i, n);
    const fieldDeg = fieldFrac * halfFieldDeg;
    const onAxis = Math.abs(fieldDeg) <= 1e-9;
    // On axis only the pair needs checking. Its pupil position comes from the 1% baseline.
    const { sample, whole } = onAxis
      ? { sample: null, whole: annularFieldReference(state, { fieldAngleDeg: fieldDeg, geometry })?.whole === true }
      : annular.evaluate(fieldDeg);
    if (!whole || !baseline || (!sample && !onAxis)) {
      samples.push({
        fieldFrac,
        fieldDeg,
        xpZRelLastSurf: null,
        xpShiftMm: null,
        reason: whole ? "annular-pupil-undefined" : "incomplete-annulus-pair",
      });
      continue;
    }
    const xpZRelLastSurf = sample ? direction * sample.position : paraxialXpZRelLastSurf;
    const xpShiftMm = xpZRelLastSurf - paraxialXpZRelLastSurf;
    maxAbsShiftMm = Math.max(maxAbsShiftMm ?? 0, Math.abs(xpShiftMm));
    samples.push({ fieldFrac, fieldDeg, xpZRelLastSurf, xpShiftMm });
  }
  return { samples, paraxialXpZRelLastSurf, maxAbsShiftMm, halfFieldDeg, reference: "annulus-pair" };
}

/**
 * Compute the exit-pupil aberration profile across the field.
 *
 * For each field angle, traces the iteratively-solved chief ray through the full
 * lens system and back-projects its exit slope to find the real XP z-position.
 * The deviation from the on-axis paraxial XP is the XP aberration.
 *
 * At θ = 0 the chief ray degenerates to the optical axis, so the sample uses the
 * baseline directly. An obstructed stop still requires a whole pair at that field.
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
  const folded = annular ? null : clearFoldedExitPupil(request.preparedGeometry);
  const paraxialXpZRelLastSurf =
    annular?.baseline?.position ??
    folded?.baseline ??
    computeStatePupilBaselines(request.preparedGeometry, geom).paraxialXpZRelLastSurf;
  const n = Math.max(sampleCount, 2);
  if (annular) {
    return computeAnnularExitPupilProfile(request.preparedGeometry, geom, annular, n, paraxialXpZRelLastSurf);
  }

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
  const prepared = folded ? null : prepareRayTrace(L, { zPos, focusT, zoomT, ghost: true, aberrationT });

  const samples: MeasuredExitPupilSample[] = [];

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
    if (Math.abs(fieldDeg) > 1e-9) {
      const yChief = solve.yLaunch;
      if (folded) {
        const position = folded.position(yChief, uField, solve.vectorLaunch);
        if (position !== null) {
          xpZRelLastSurf = position;
          xpShiftMm = position - paraxialXpZRelLastSurf;
        }
      } else if (prepared) {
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
  /** Maximum measured |xpShiftMm| (mm), or null. Mirrors xp.maxAbsShiftMm. */
  maxAbsXpShiftMm: number | null;
}

/**
 * Compute both pupil aberration profiles, sharing the chief solve for clear stops.
 *
 * Equivalent to calling computePupilAberrationProfile and computeExitPupilAberrationProfile
 * separately, but shares the per-angle solveChiefRay bisection call and the
 * doLayout call for clear stops. Obstructed exit pupils use a separate annulus-pair pass.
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
  const folded = annular ? null : clearFoldedExitPupil(request.preparedGeometry);
  const paraxialXpZRelLastSurf = folded?.baseline ?? baselines.paraxialXpZRelLastSurf;
  const n = Math.max(sampleCount, 2);

  // Keep the EP solve at an infinite exit baseline independent of whether the annulus pair defines a shift.
  if (!isFinite(annular?.baseline?.position ?? paraxialXpZRelLastSurf)) {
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
    if (annular) {
      const xp = computeAnnularExitPupilProfile(request.preparedGeometry, geom, annular, n, paraxialXpZRelLastSurf);
      return { ep, xp, halfFieldDeg, maxAbsEpShiftMm: ep.maxAbsShiftMm, maxAbsXpShiftMm: xp.maxAbsShiftMm };
    }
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
  const prepared = annular || folded ? null : prepareRayTrace(L, { zPos, focusT, zoomT, ghost: true, aberrationT });

  const epSamples: PupilAberrationSample[] = [];
  const xpSamples: MeasuredExitPupilSample[] = [];

  for (let i = 0; i < n; i++) {
    const fieldFrac = uniformFieldFraction(i, n);
    const fieldDeg = fieldFrac * halfFieldDeg;
    const launch = projectionLaunchSlopeForField(L, fieldDeg);
    const solve = solveChiefRay(fieldDeg, focusT, zoomT, L, geom, aberrationT);
    if (launch.status === "out-of-domain" && !solve.vectorLaunch) {
      epSamples.push({ fieldFrac, fieldDeg, chiefRayCorrection: 1, epShiftMm: 0 });
      if (!annular) xpSamples.push({ fieldFrac, fieldDeg, xpZRelLastSurf: paraxialXpZRelLastSurf, xpShiftMm: 0 });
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

      if (folded) {
        const position = folded.position(yChief, uField, solve.vectorLaunch);
        if (position !== null) {
          xpZRelLastSurf = position;
          xpShiftMm = position - paraxialXpZRelLastSurf;
        }
      } else if (prepared) {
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
    if (!annular) xpSamples.push({ fieldFrac, fieldDeg, xpZRelLastSurf, xpShiftMm });
  }

  const maxAbsEpShiftMm = Math.max(...epSamples.map((s) => Math.abs(s.epShiftMm)));

  const ep: PupilAberrationProfile = {
    samples: epSamples,
    paraxialEpZRelStop,
    maxAbsShiftMm: maxAbsEpShiftMm,
    halfFieldDeg,
  };
  const xp: ExitPupilAberrationProfile = annular
    ? computeAnnularExitPupilProfile(request.preparedGeometry, geom, annular, n, paraxialXpZRelLastSurf)
    : {
        samples: xpSamples,
        paraxialXpZRelLastSurf,
        maxAbsShiftMm: Math.max(...xpSamples.map((s) => Math.abs(s.xpShiftMm))),
        halfFieldDeg,
      };

  return { ep, xp, halfFieldDeg, maxAbsEpShiftMm, maxAbsXpShiftMm: xp.maxAbsShiftMm };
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
