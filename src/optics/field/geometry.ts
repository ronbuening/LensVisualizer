/**
 * Field geometry — raw half-field, entrance-pupil ratios and conjugate sensitivity.
 *
 * Consumes prepared geometry and shares exact stop tracing with the chief solver.
 */

import { wideOpenStop } from "../state/apertureStop.js";
import { isFiniteOnlyFocus, isInfinityFocus } from "../state/focusDistance.js";
import type { ParaxialTraceResult } from "../../types/optics.js";
import { traceParaxialSurfaces } from "../math/paraxial.js";
import { clearSemiDiameter } from "../geometry/rimCut.js";
import { obstructionAwareRayFractionsForDensity } from "../trace/raySampling.js";
import { prepareState } from "../state/preparedGeometry.js";
import type { Plane3, PreparedGeometry, Ray3, Vec3 } from "../types.js";
import type { FieldGeometryState } from "./launch.js";
import {
  ABSOLUTE_HALF_FIELD_CEILING,
  fisheyeProjectionMaxTraceFieldAtZoom,
  isFisheyeProjection,
  MAX_FIELD_LAUNCH_DEG,
  projectionLaunchSlopeForField,
  rectilinearProjectionMaxTraceField,
} from "./projection.js";

import { prepareEngineTrace } from "../trace/rayAdapters.js";
import { traceToStopViaGeneralized } from "../trace/stopTrace.js";
import { transmissionTraceCapture } from "../trace/bulkAbsorption.js";
import { annularStopZone } from "../trace/stopObstruction.js";
import type { AnnularStopZone } from "../trace/stopObstruction.js";
import { DEFAULT_PHASE_WAVELENGTH_NM } from "../math/diffractivePhase.js";
import { prepareDesignPath, type DesignPath } from "../trace/designPath.js";
import type { EngineTraceResult, TraceOptions } from "../trace/types.js";
import { CHIEF_RAY_RESIDUAL_TOLERANCE, solveStopCrossingLaunch } from "./stopCrossingSolve.js";

const CONJUGATE_REFERENCE_PUPIL_FRACTION = 0.1;
/** Angular scan resolution for detecting disconnected coverage before refining the first break. */
const ANNULAR_FIELD_SCAN_STEP_DEG = 0.05;
const FIELD_LIMIT_BISECTION_STEPS = 20;
const DESIGN_PATH_CACHE_LIMIT = 64;
const DESIGN_PATH_BY_STATE = new WeakMap<PreparedGeometry, Map<string, DesignPath | null>>();
const FIELD_GEOMETRY_BY_STATE = new WeakMap<PreparedGeometry, Readonly<FieldGeometryState>>();

/** Entrance-pupil geometry for current focus/zoom state. */
export interface EntrancePupilState {
  epSD: number;
  yRatio: number;
  b: number;
  epRatio: number;
}

/**
 * Compute current-state field geometry from paraxial and real stop traces.
 *
 * The returned ratios express how marginal and chief rays reach the stop and are
 * used to seed chief-ray solving for the current focus/zoom/aberration state.
 *
 * @param state - prepared geometry for the current controls
 * @returns immutable field half-angle and entrance-pupil ratios shared by callers of this state
 */
export function computeFieldGeometry(state: PreparedGeometry): Readonly<FieldGeometryState> {
  const cached = FIELD_GEOMETRY_BY_STATE.get(state);
  if (cached) return cached;
  const geometry = Object.freeze(solveFieldGeometry(state));
  FIELD_GEOMETRY_BY_STATE.set(state, geometry);
  return geometry;
}

function solveFieldGeometry(state: PreparedGeometry): FieldGeometryState {
  if (state.traceGeometry.traversal.kind === "generalized") return solveGeneralizedFieldGeometry(state);

  const stopIndex = state.lens.stop.surfaceIndex;
  const delta = 1e-4;

  const paraxMarg = traceParaxialSurfaces(state.surfaces, 1, 0, { stopAt: stopIndex });
  const paraxChief = traceParaxialSurfaces(state.surfaces, 0, 1, { stopAt: stopIndex });
  const realMarg = traceStateSurfacesReal(state, delta, 0, { stopAt: stopIndex });
  const realChief = traceStateSurfacesReal(state, 0, delta, { stopAt: stopIndex });

  const yRatio = Number.isFinite(realMarg.y) ? realMarg.y / delta : paraxMarg.y;
  const b = Number.isFinite(realChief.y) ? realChief.y / delta : paraxChief.y;
  const epRatio = Math.abs(yRatio) > 1e-9 ? b / yRatio : 0;

  const hA = traceParaxialSurfaces(state.surfaces, 1, 0, { skipLastTransfer: true, recordHeights: true }).heights!;
  const hB = traceParaxialSurfaces(state.surfaces, 0, 1, { skipLastTransfer: true, recordHeights: true }).heights!;
  const r = Math.abs(hA[stopIndex]) > 1e-15 ? hB[stopIndex] / hA[stopIndex] : 0;
  let minU = Infinity;
  for (let i = 0; i < state.surfaces.length; i++) {
    if (i === stopIndex || !state.surfaces[i].clips) continue;
    const coeff = Math.abs(hB[i] - r * hA[i]);
    if (coeff > 1e-8) {
      const uMax =
        clearSemiDiameter(state.surfaces[i].clearSd ?? state.surfaces[i].sd, state.surfaces[i].rimCut) / coeff;
      if (uMax < minU) minU = uMax;
    }
  }
  let halfFieldDeg = (Math.atan(minU) * 180) / Math.PI;

  if (isFisheyeProjection(state.lens.projection.config)) {
    halfFieldDeg = Math.min(
      fisheyeProjectionMaxTraceFieldAtZoom(state.lens.projection.config, state.zoomT) ?? halfFieldDeg,
      ABSOLUTE_HALF_FIELD_CEILING,
    );
    return { halfFieldDeg, yRatio, b, epRatio };
  }

  const zone = annularStopZoneForState(state);
  if (zone && Math.abs(yRatio) > 1e-9) {
    /* A declared field replaces the search below, as it replaces the bisection of an open stop. */
    if (rectilinearProjectionMaxTraceField(state.lens.projection.config) === undefined) {
      halfFieldDeg = annularHalfFieldDeg(state, {
        stopHeight: zone.referenceHeightMm,
        yRatio,
        epRatio,
      });
    }
  } else {
    /* The paraxial aperture estimate can overstate the real field. Bisect it down
     * until an exact chief ray reaches the image side without clipping. */
    const traceChief = prepareStateSurfacesReal(state, { checkSemiDiameter: true });
    const testChief = (deg: number): boolean => {
      const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, deg);
      if (launch.status === "out-of-domain") return false;
      const yChiefIn = -epRatio * launch.uField;
      const trace = traceChief(yChiefIn, launch.uField);
      return Number.isFinite(trace.y) && !trace.clipped;
    };

    if (Number.isFinite(halfFieldDeg) && halfFieldDeg > 0 && !testChief(halfFieldDeg)) {
      let lo = 0;
      let hi = halfFieldDeg;
      for (let i = 0; i < FIELD_LIMIT_BISECTION_STEPS; i++) {
        const mid = (lo + hi) / 2;
        if (testChief(mid)) lo = mid;
        else hi = mid;
      }
      halfFieldDeg = lo;
    }
  }

  halfFieldDeg = rectilinearProjectionMaxTraceField(state.lens.projection.config) ?? halfFieldDeg;
  halfFieldDeg = Math.min(halfFieldDeg, MAX_FIELD_LAUNCH_DEG - 1e-3);
  return { halfFieldDeg, yRatio, b, epRatio };
}

/** Use exact stop crossings for the launch basis and only the imaging path to search for coverage. */
function solveGeneralizedFieldGeometry(state: PreparedGeometry): FieldGeometryState {
  const delta = 1e-4;
  const traceStop = prepareStateSurfacesReal(state, { stopAt: state.lens.stop.surfaceIndex });
  const yRatio = traceStop(delta, 0).y / delta;
  const b = traceStop(0, delta).y / delta;
  if (!Number.isFinite(yRatio) || Math.abs(yRatio) <= 1e-9 || !Number.isFinite(b)) {
    return { halfFieldDeg: 0, yRatio: 0, b: 0, epRatio: 0 };
  }
  const epRatio = b / yRatio;
  const projection = state.lens.projection.config;
  const declared = isFisheyeProjection(projection)
    ? fisheyeProjectionMaxTraceFieldAtZoom(projection, state.zoomT)
    : rectilinearProjectionMaxTraceField(projection);
  const stopHeight = annularStopZoneForState(state)?.referenceHeightMm ?? 0;
  const halfFieldDeg = declared ?? annularHalfFieldDeg(state, { stopHeight, yRatio, epRatio });
  const ceiling = isFisheyeProjection(projection) ? ABSOLUTE_HALF_FIELD_CEILING : MAX_FIELD_LAUNCH_DEG - 1e-3;
  return { halfFieldDeg: Math.min(halfFieldDeg, ceiling), yRatio, b, epRatio };
}

/**
 * Open annulus of the requested stop when its centre is blocked.
 *
 * @param state - prepared geometry for the current controls
 * @param stopSemiDiameterMm - active radius in mm, defaulting to wide open
 * @returns the zone and its reference height, or null for a stop whose centre is clear
 */
export function annularStopZoneForState(state: PreparedGeometry, stopSemiDiameterMm?: number): AnnularStopZone | null {
  const stop = state.lens.constructionSurfaces[state.lens.stop.surfaceIndex];
  // Only a folded path or a stop with its own hole can be obstructed; every other lens skips the surface scan.
  if (!state.lens.flags.isFoldedOptics && !((stop?.innerSd ?? 0) > 0)) return null;
  return annularStopZone(stopObstructionLens(state), stopSemiDiameterMm ?? wideOpenStop(state.lens, state.zoomT));
}

/** Lens fields the obstruction rules read, with each surface's semi-diameter at this state. */
function stopObstructionLens(state: PreparedGeometry) {
  return {
    isFoldedOptics: state.lens.flags.isFoldedOptics,
    S: state.lens.constructionSurfaces.map((surface, i) => ({ ...surface, sd: state.lens.surfaces[i].sd })),
    stopIdx: state.lens.stop.surfaceIndex,
  };
}

/**
 * End of the continuous on-axis field for an undeclared annular or generalized path.
 *
 * At an obstructed stop, either ray aimed at ± the annulus reference height can reach the image along the design
 * path. At a clear stop, both probes reduce to the same stop-centre ray. Scan from the axis with a bounded angular
 * step because transmission can resume beyond a blocker, then bisect the first detected transition.
 *
 * @param state - prepared geometry for the current controls
 * @param stopHeight - annulus reference height in mm
 * @param yRatio - near-axis stop height per unit first-vertex launch height
 * @param epRatio - near-axis launch height of the stop-centre ray per unit launch slope
 * @returns half-field in degrees; 0 when the on-axis reference ray itself does not reach the image
 */
function annularHalfFieldDeg(
  state: PreparedGeometry,
  { stopHeight, yRatio, epRatio }: { stopHeight: number; yRatio: number; epRatio: number },
): number {
  const bandOffset = stopHeight / yRatio;
  const traceBand = prepareDesignPathTrace(state, stopHeight, yRatio);
  if (!traceBand) return 0;
  const reaches = (deg: number): boolean => {
    const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, deg);
    if (launch.status === "out-of-domain") return false;
    const yCentre = -epRatio * launch.uField;
    return (
      traceBand(yCentre + bandOffset, launch.uField) !== null || traceBand(yCentre - bandOffset, launch.uField) !== null
    );
  };

  if (!reaches(0)) return 0;

  const cap = MAX_FIELD_LAUNCH_DEG - 1e-3;
  let lo = 0;
  while (lo < cap) {
    let hi = Math.min(lo + ANNULAR_FIELD_SCAN_STEP_DEG, cap);
    if (reaches(hi)) {
      lo = hi;
      continue;
    }
    for (let i = 0; i < FIELD_LIMIT_BISECTION_STEPS; i++) {
      const mid = (lo + hi) / 2;
      if (reaches(mid)) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  return cap;
}

type DesignTraceOptions = Pick<TraceOptions, "indexAtSurface" | "wavelengthNm" | "stopSemiDiameter">;

type DesignSpectrum = Omit<DesignTraceOptions, "stopSemiDiameter">;
const DESIGN_TRACE_CONTROLS = { checkSemiDiameter: true, stopOnClip: true, capture: "hits" } as const;

/**
 * Resolve the wide-open imaging path once per prepared state and optical spectrum.
 *
 * The spectral key uses the actual indices, so separate channel callbacks with equal optical
 * effects share a result. An explicit order first tries the M1 reference. Otherwise sample both
 * signs with midpoint annular weights and refine transitions for close results. For tilted systems
 * this meridional scan cannot measure azimuthal pupil area. Disagreement between the two sides
 * requires an explicit order.
 *
 * @param state - prepared geometry at the current focus and zoom
 * @param spectrum - phase wavelength and optional spectral index resolver
 * @returns trusted path independent of the active aperture, or null
 */
export function foldedDesignPathForState(state: PreparedGeometry, spectrum: DesignSpectrum = {}): DesignPath | null {
  if (state.traceGeometry.traversal.kind !== "generalized") return null;
  const { indexAtSurface, wavelengthNm = DEFAULT_PHASE_WAVELENGTH_NM } = spectrum;
  const resolved = indexAtSurface && state.surfaces.map(({ nd }, i) => (nd === 1 ? 1 : indexAtSurface(i, nd)));
  const indices = resolved?.some((index, i) => index !== state.surfaces[i].nd) ? resolved : undefined;
  const key = `${wavelengthNm}|${indices?.join(",") ?? ""}`;
  let bySpectrum = DESIGN_PATH_BY_STATE.get(state);
  if (!bySpectrum) {
    bySpectrum = new Map();
    DESIGN_PATH_BY_STATE.set(state, bySpectrum);
  }
  const cached = bySpectrum.get(key);
  if (cached !== undefined) return cached;

  const traceSpectrum: DesignSpectrum = {
    wavelengthNm,
    indexAtSurface: indices ? (i) => indices[i] : undefined,
  };
  const design = scanFoldedDesignPath(state, traceSpectrum);
  if (bySpectrum.size >= DESIGN_PATH_CACHE_LIMIT) {
    const oldest = bySpectrum.keys().next();
    if (!oldest.done) bySpectrum.delete(oldest.value);
  }
  bySpectrum.set(key, design);
  return design;
}

function scanFoldedDesignPath(state: PreparedGeometry, spectrum: DesignSpectrum): DesignPath | null {
  const wide = wideOpenStop(state.lens, state.zoomT);
  if (!(wide > 0)) return null;
  const referenceHeight = annularStopZoneForState(state, wide)?.referenceHeightMm ?? wide / 2;
  const stopAt = state.lens.stop.surfaceIndex;
  // At a leading stop the incoming axial height is already the stop height.
  const leadingStop = stopAt === 0 && state.surfaces.every(({ z }) => z >= state.z[0]);
  const traceStop = leadingStop ? null : prepareStateSurfacesReal(state, { ...spectrum, stopAt });
  const nearAxisRatio = traceStop ? traceStop(1e-4, 0).y / 1e-4 : 1;
  const yRatio = Number.isFinite(nearAxisRatio) && Math.abs(nearAxisRatio) > 1e-9 ? nearAxisRatio : 1;
  const trace = prepareFoldedSlopes(state, { ...spectrum, stopSemiDiameter: wide });
  const traceAt = (height: number) => {
    if (!traceStop) return trace(height, 0);
    const residual = (y0: number) => {
      const { y } = traceStop(y0, 0);
      return Number.isFinite(y) ? y - height : null;
    };
    const solve = solveStopCrossingLaunch(residual, height / yRatio, CHIEF_RAY_RESIDUAL_TOLERANCE);
    return solve.status === "converged" ? trace(solve.yLaunch, 0) : null;
  };
  return prepareDesignPath(
    state.traceGeometry,
    { stopRadius: wide, referenceHeight, traceAt },
    spectrum.indexAtSurface,
  );
}

function prepareFoldedSlopes(state: PreparedGeometry, options: DesignTraceOptions) {
  const lead = inferLeadDistance(state);
  const trace = prepareEngineTrace(state, { ...DESIGN_TRACE_CONTROLS, ...options });
  return (y0: number, u0: number) => trace(slopeRayForState(state, y0, u0, lead));
}

/** Bind a slope tracer to this spectrum's trusted path and the requested clipping aperture. */
export function prepareFoldedDesignPath(state: PreparedGeometry, options: DesignTraceOptions = {}) {
  const path = foldedDesignPathForState(state, options);
  return path ? { ...path, traceSlope: prepareFoldedSlopes(state, options) } : null;
}

/**
 * Bind slope traces that reach the image on the designed path.
 *
 * @param state - prepared geometry for the current controls
 * @param stopHeight - axial annulus target in mm
 * @param yRatio - near-axis stop height per unit first-vertex launch height
 * @param options - aperture and spectral controls shared by every ray
 * @param design - already selected path at this state and spectrum
 * @returns a trace of clear reference rays, or null if the axial reference ray cannot reach the image
 */
export function prepareDesignPathTrace(
  state: PreparedGeometry,
  stopHeight: number,
  yRatio: number,
  options: DesignTraceOptions = {},
  design?: DesignPath,
): ((y0: number, u0: number) => EngineTraceResult<"hits" | "terminal"> | null) | null {
  if (state.traceGeometry.traversal.kind === "generalized") {
    const path = design ?? foldedDesignPathForState(state, options);
    if (!path) return null;
    const trace = prepareFoldedSlopes(state, options);
    return (y0, u0) => {
      const result = trace(y0, u0);
      return path.classify(result) === "transmitted" ? result : null;
    };
  }
  const lead = inferLeadDistance(state);
  const trace = prepareEngineTrace(state, {
    ...options,
    checkSemiDiameter: true,
    capture: transmissionTraceCapture(state.lens),
  });
  const traceClear = (y0: number, u0: number) => {
    const result = trace(slopeRayForState(state, y0, u0, lead));
    return result.status === "ok" && Number.isFinite(result.y) ? result : null;
  };
  return traceClear(stopHeight / yRatio, 0) ? traceClear : null;
}

/**
 * Trace a paraxial reference ray through the current prepared state.
 *
 * @param state - prepared geometry for the current controls
 * @param y0 - launch height in mm
 * @param u0 - paraxial launch slope
 * @returns paraxial image-side height and slope before final transfer
 */
export function traceParaxialRay(
  state: PreparedGeometry,
  { y0, u0 }: { y0: number; u0: number },
): Pick<ParaxialTraceResult, "y" | "u"> {
  const result = traceParaxialSurfaces(state.surfaces, y0, u0, { skipLastTransfer: true });
  return { y: result.y, u: result.u };
}

/**
 * Compute entrance-pupil diameter and ratios for the current state.
 *
 * The pupil is paraxial: the stop radius over the paraxial marginal ray's height ratio at the stop, the convention
 * the stop rule sizes the iris with, so at infinity focus a stop set for f/N gives EPD = F/N. A folded path, which
 * the sequential paraxial kernel does not follow, divides by the field geometry's near-axis ratio instead.
 * `yRatio`, `b` and `epRatio` are the field geometry's.
 *
 * @param state - prepared geometry for the current controls
 * @param stopSD - current physical stop semi-diameter in mm
 * @param geometry - optional precomputed field geometry
 * @returns entrance-pupil state used by UI readouts and analysis
 */
export function entrancePupil(
  state: PreparedGeometry,
  { stopSD, geometry }: { stopSD: number; geometry?: FieldGeometryState },
): EntrancePupilState {
  const geom = geometry ?? computeFieldGeometry(state);
  const pupilRatio = state.lens.flags.isFoldedOptics
    ? geom.yRatio
    : traceParaxialSurfaces(state.surfaces, 1, 0, { stopAt: state.lens.stop.surfaceIndex }).y;
  const epSD = Math.abs(pupilRatio) > 1e-9 ? Math.abs(stopSD / pupilRatio) : 0;
  return { epSD, yRatio: geom.yRatio, b: geom.b, epRatio: geom.epRatio };
}

/**
 * First-vertex semi-height of a centered fan whose rays leave one axial point.
 *
 * A ray launched at height h with slope h·k leaves the axial point 1/k ahead of the first vertex; k = 0 is a
 * collimated beam. The result is the height at which that fan's paraxial ray meets the stop rim, so fan fractions
 * land on the same stop zones at every focus. At k = 0 it equals the paraxial `entrancePupil` radius. At close focus
 * it stays finite where that pupil does not: a macro lens's paraxial entrance pupil can recede through infinity
 * before 1:1, and a collimated-pupil height then puts every launch outside the front rim.
 *
 * @param state - prepared geometry for the current controls
 * @param stopSD - current physical stop semi-diameter in mm
 * @param slopePerHeight - launch slope per mm of launch height, in 1/mm (positive for a real object point)
 * @returns semi-height in mm at the first vertex; null for folded paths, which the sequential paraxial kernel does not
 *   follow, and when the fan's paraxial ray crosses the stop on axis
 */
export function axialFanSemiDiameter(
  state: PreparedGeometry,
  { stopSD, slopePerHeight }: { stopSD: number; slopePerHeight: number },
): number | null {
  if (state.lens.flags.isFoldedOptics) return null;
  const ratio = traceParaxialSurfaces(state.surfaces, 1, slopePerHeight, { stopAt: state.lens.stop.surfaceIndex }).y;
  return Number.isFinite(ratio) && Math.abs(ratio) > 1e-9 ? Math.abs(stopSD / ratio) : null;
}

/**
 * Field angle whose paraxial chief ray lands, at this state, no farther out than `fieldAngleDeg`'s does at infinity
 * focus.
 *
 * A fixed field angle lands farther out as a lens focuses closer: unit focusing moves the image plane back while the
 * chief ray keeps its angle. Near 1:1 a macro lens's diagram field then starts outside the front rim and lands off the
 * format. Scaling the field slope by the infinity state's chief-ray image height per unit slope over this state's
 * brings it back to the infinity image point. The factor is capped at 1: a lens whose field widens at close focus
 * (internal-focus zooms) keeps its angle, because its rims vignette the wider field.
 *
 * @param state - prepared geometry for the current controls
 * @param fieldAngleDeg - rectilinear field angle in degrees
 * @returns field angle in degrees at this state; `fieldAngleDeg` itself when the state has the infinity spacings or a
 *   field that does not grow, for finite-only lenses, fisheye projections and folded paths, and when a trace is degenerate
 */
export function closeFocusFieldAngleDeg(state: PreparedGeometry, fieldAngleDeg: number): number {
  // The correction preserves an infinity image height. A finite fan has no such reference.
  if (isFiniteOnlyFocus(state.lens)) return fieldAngleDeg;
  if (state.lens.flags.isFoldedOptics || isFisheyeProjection(state.lens.projection.config)) return fieldAngleDeg;
  const current = paraxialChiefImageHeightPerSlope(state);
  const infinity = paraxialChiefImageHeightPerSlope(prepareState(state.lens, 0, state.zoomT, state.aberrationT));
  const scale = infinity / current;
  if (!Number.isFinite(scale) || scale <= 0 || scale >= 1) return fieldAngleDeg;
  const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, fieldAngleDeg);
  if (launch.status === "out-of-domain") return fieldAngleDeg;
  return (Math.atan(-scale * launch.uField) * 180) / Math.PI;
}

/** Image-plane height per unit launch slope of the paraxial ray that crosses the stop on axis. */
function paraxialChiefImageHeightPerSlope(state: PreparedGeometry): number {
  const stopIndex = state.lens.stop.surfaceIndex;
  const heightAtStop = traceParaxialSurfaces(state.surfaces, 1, 0, { stopAt: stopIndex }).y;
  const slopeAtStop = traceParaxialSurfaces(state.surfaces, 0, 1, { stopAt: stopIndex }).y;
  const launchHeight = -slopeAtStop / heightAtStop;
  const imagePlaneTransfer = state.surfaces[state.surfaces.length - 1]?.d ?? 0;
  const parallel = traceParaxialSurfaces(state.surfaces, 1, 0);
  const axial = traceParaxialSurfaces(state.surfaces, 0, 1);
  return launchHeight * (parallel.y + imagePlaneTransfer * parallel.u) + (axial.y + imagePlaneTransfer * axial.u);
}

/**
 * Estimate focus-dependent conjugate correction from exact real-ray sensitivity.
 *
 * The current state's reference ray sits at a fixed fraction of the fan from its paraxial object point
 * (`axialFanSemiDiameter`), which stays inside the lens where the collimated entrance pupil recedes toward infinity;
 * the infinity state's sits at the same fraction of its entrance pupil.
 *
 * @param state - prepared geometry for the current controls
 * @returns absolute object-point slope per height for finite-only lenses, relative correction otherwise
 */
export function conjugateK(state: PreparedGeometry): number {
  if (isInfinityFocus(state.lens, state.focusT)) return 0;
  if (isFiniteOnlyFocus(state.lens)) return paraxialObjectVergence(state);
  const du = 1e-5;
  const stopSD = wideOpenStop(state.lens, state.zoomT);
  const currentEP = entrancePupil(state, { stopSD, geometry: undefined }).epSD;
  const infinityState = prepareState(state.lens, 0, state.zoomT, 0);
  const infinityEP = entrancePupil(infinityState, { stopSD, geometry: undefined }).epSD;
  // Vergence relative to infinity, like kt - k0: a state with the infinity spacings keeps the collimated pupil exactly.
  const fanVergence = state.lens.flags.isFoldedOptics
    ? 0
    : paraxialInFocusVergence(state) - paraxialInFocusVergence(infinityState);
  const currentFan = axialFanSemiDiameter(state, { stopSD, slopePerHeight: fanVergence }) ?? currentEP;
  const yRefCurrent = currentFan * conjugateReferencePupilFraction(state, { entrancePupilSemiDiameter: currentEP });
  const yRefInfinity = infinityEP * conjugateReferencePupilFraction(state, { entrancePupilSemiDiameter: infinityEP });
  const kt = realK(state, { yRef: yRefCurrent, du });
  const k0 = realK(infinityState, { yRef: yRefInfinity, du });
  if (Number.isNaN(kt) || Number.isNaN(k0)) return 0;
  return kt - k0;
}

/**
 * Reciprocal distance from the first vertex to the paraxial object plane imaged onto the current image plane.
 *
 * An axial object point at distance s in front of the first vertex launches y = s·u, so the image-plane heights of a
 * parallel (y=1, u=0) and an axial (y=0, u=1) paraxial ray give s = -axial / parallel. The reciprocal stays finite
 * through infinity, where the parallel ray's image height crosses zero.
 *
 * @param state - prepared geometry for the current controls
 * @returns 1/s in 1/mm, positive for a real object; 0 at infinity focus and for folded paths. A finite-only lens
 *   (`focus.range`) has no infinity state, so every focus position returns its solved vergence
 */
export function paraxialObjectVergence(state: PreparedGeometry): number {
  if (isInfinityFocus(state.lens, state.focusT) || state.lens.flags.isFoldedOptics) return 0;
  return paraxialInFocusVergence(state);
}

/**
 * The same reciprocal distance with no infinity cutoff: at infinity focus it is the authored state's own residual,
 * which printed image-plane rounding makes slightly nonzero. Sequential paths only.
 *
 * @param state - sequential surfaces and their current gaps, including the transfer to the image vertex
 * @returns 1/s in 1/mm; negative when the state focuses beyond infinity; 0 when the trace is degenerate
 */
export function paraxialInFocusVergence(state: { surfaces: Parameters<typeof traceParaxialSurfaces>[0] }): number {
  const imagePlaneTransfer = state.surfaces[state.surfaces.length - 1]?.d ?? 0;
  const parallel = traceParaxialSurfaces(state.surfaces, 1, 0);
  const axial = traceParaxialSurfaces(state.surfaces, 0, 1);
  const vergence = -(parallel.y + imagePlaneTransfer * parallel.u) / (axial.y + imagePlaneTransfer * axial.u);
  return Number.isFinite(vergence) ? vergence : 0;
}

/**
 * Locate the modeled object point for a meridional field, with its axial position set by the paraxial conjugate.
 *
 * @param state - prepared sequential geometry
 * @param fieldAngleDeg - field angle in degrees, measured from the first vertex
 * @returns object point in mm, or null when no physical point can launch this field
 */
export function paraxialFiniteObjectPoint(state: PreparedGeometry, fieldAngleDeg: number): Vec3 | null {
  const vergence = paraxialObjectVergence(state);
  if (!(vergence > 0)) return null;
  const first = state.surfaces[0];
  const z = first.z - 1 / vergence;
  const frontZ = first.z + Math.min(0, first.profile.sag(first.sd));
  if (!Number.isFinite(z) || !(z < frontZ)) return null;
  const slope = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, fieldAngleDeg);
  return slope.status === "out-of-domain" ? null : [0, (z - first.z) * slope.uField, z];
}

function conjugateReferencePupilFraction(
  state: PreparedGeometry,
  { entrancePupilSemiDiameter }: { entrancePupilSemiDiameter: number },
): number {
  if (!state.lens.flags.isFoldedOptics || entrancePupilSemiDiameter <= 0) return CONJUGATE_REFERENCE_PUPIL_FRACTION;

  const defaultReference = CONJUGATE_REFERENCE_PUPIL_FRACTION;
  const blockedFraction = foldedCentralObstructionFraction(state, { entrancePupilSemiDiameter });
  if (blockedFraction <= defaultReference) return defaultReference;

  const usableFractions = obstructionAwareRayFractionsForDensity(
    stopObstructionLens(state),
    state.lens.authoredRayFans.rayFractions,
    "diagnostic",
    entrancePupilSemiDiameter,
  )
    .map((fraction) => Math.abs(fraction))
    .filter((fraction) => fraction >= blockedFraction - 1e-9)
    .sort((a, b) => a - b);

  return usableFractions[0] ?? Math.min(1, blockedFraction + 0.1 * (1 - blockedFraction));
}

function foldedCentralObstructionFraction(
  state: PreparedGeometry,
  { entrancePupilSemiDiameter }: { entrancePupilSemiDiameter: number },
): number {
  if (entrancePupilSemiDiameter <= 0) return 0;
  const blockedRadius = state.lens.constructionSurfaces.reduce((max, surface, i) => {
    const centralBlocker =
      surface.interaction?.type === "block" ||
      (surface.interaction?.type === "reflect" && surface.interaction.inactiveSide === "block");
    if (centralBlocker && (surface.innerSd ?? 0) <= 0) return Math.max(max, state.lens.surfaces[i].sd);
    if (surface.interaction?.type === "reflect" && (surface.innerSd ?? 0) > 0) return Math.max(max, surface.innerSd!);
    return max;
  }, 0);
  return blockedRadius / entrancePupilSemiDiameter;
}

function traceToImageReal(state: PreparedGeometry, { y0, u0 }: { y0: number; u0: number }): number {
  const trace = traceStateSurfacesReal(state, y0, u0, {});
  if (!Number.isFinite(trace.y) || trace.clipped) return NaN;
  if (state.lens.flags.isFoldedOptics && trace.reachedImagePlane) {
    return imagePlaneCoordinate(trace.terminalPoint, state.imagePlane);
  }
  return trace.y + (state.surfaces[state.surfaces.length - 1]?.d ?? 0) * trace.u;
}

function imagePlaneCoordinate(point: Vec3, imagePlane: Plane3): number {
  const tangentX: Vec3 = [1, 0, 0];
  const tangentY: Vec3 = [
    imagePlane.normal[1] * tangentX[2] - imagePlane.normal[2] * tangentX[1],
    imagePlane.normal[2] * tangentX[0] - imagePlane.normal[0] * tangentX[2],
    imagePlane.normal[0] * tangentX[1] - imagePlane.normal[1] * tangentX[0],
  ];
  const tangentLength = Math.hypot(tangentY[0], tangentY[1], tangentY[2]);
  if (tangentLength <= 1e-12) return point[1] - imagePlane.point[1];
  return (
    ((point[0] - imagePlane.point[0]) * tangentY[0] +
      (point[1] - imagePlane.point[1]) * tangentY[1] +
      (point[2] - imagePlane.point[2]) * tangentY[2]) /
    tangentLength
  );
}

function realK(state: PreparedGeometry, { yRef, du }: { yRef: number; du: number }): number {
  const y0 = traceToImageReal(state, { y0: yRef, u0: 0 });
  const y1 = traceToImageReal(state, { y0: yRef, u0: du });
  if (Number.isNaN(y0) || Number.isNaN(y1)) return NaN;
  const dydu = (y1 - y0) / du;
  if (Math.abs(dydu) < 1e-15) return NaN;
  return -y0 / dydu / yRef;
}

/** Image-side or stop-side state of one exact slope-ray trace. */
export interface RealSurfaceTraceResult {
  y: number;
  u: number;
  n: number;
  clipped: boolean;
  heights: readonly number[] | null;
  reachedImagePlane: boolean;
  terminalPoint: Vec3;
}

/**
 * Trace a reference slope ray through the prepared surfaces.
 * @param state - prepared geometry
 * @param y0 - launch height in mm at the first vertex
 * @param u0 - meridional slope
 * @param traceOptions - stop, aperture and spectral controls
 * @returns image-side or stop coordinates, including failure and clipping
 */
function traceStateSurfacesReal(
  state: PreparedGeometry,
  y0: number,
  u0: number,
  traceOptions: TraceOptions = {},
): RealSurfaceTraceResult {
  return prepareStateSurfacesReal(state, traceOptions)(y0, u0);
}

/**
 * Bind exact tracing once for repeated field probes, including folded stop searches.
 * @param state - prepared geometry
 * @param traceOptions - stop, aperture and spectral controls
 * @returns a slope-ray tracer with the shared options
 */
export function prepareStateSurfacesReal(
  state: PreparedGeometry,
  traceOptions: TraceOptions,
): (y0: number, u0: number) => RealSurfaceTraceResult {
  const lead = inferLeadDistance(state);
  if (state.traceGeometry.traversal.kind === "generalized" && traceOptions.stopAt !== undefined) {
    const stopIndex = traceOptions.stopAt;
    const stopOptions = {
      checkSemiDiameter: traceOptions.checkSemiDiameter,
      indexAtSurface: traceOptions.indexAtSurface,
      wavelengthNm: traceOptions.wavelengthNm,
    };
    return (y0, u0) => {
      const ray = slopeRayForState(state, y0, u0, lead);
      const stop = traceToStopViaGeneralized(state, ray, stopIndex, stopOptions);
      return {
        y: stop.found ? stop.y : NaN,
        u: stop.found ? stop.uy : NaN,
        n: stop.n,
        clipped: !stop.found,
        heights: null,
        reachedImagePlane: false,
        terminalPoint: stop.point ?? [0, stop.y, 0],
      };
    };
  }

  const trace = prepareEngineTrace(state, { ...traceOptions, capture: "terminal" });
  return (y0, u0) => {
    const result = trace(slopeRayForState(state, y0, u0, lead));
    const failed = result.failureReason !== null;
    return {
      y: failed ? NaN : result.y,
      u: failed ? NaN : result.uy,
      n: result.finalMedium,
      clipped: result.status !== "ok",
      heights: result.heights,
      reachedImagePlane: result.reachedImagePlane,
      terminalPoint: result.terminalPoint,
    };
  };
}

function slopeRayForState(state: PreparedGeometry, y0: number, u0: number, lead = inferLeadDistance(state)): Ray3 {
  const invMag = 1 / Math.hypot(0, u0, 1);
  return {
    origin: [0, y0 - u0 * lead, (state.z[0] ?? 0) - lead],
    direction: [0, u0 * invMag, invMag],
  };
}

function inferLeadDistance(state: PreparedGeometry): number {
  const first = state.surfaces[0];
  if (!first) return 0;
  const normal = first.interaction.normal;
  if (normal) {
    const sd = first.sd ?? 0;
    if (Math.abs(normal[2]) > 1e-12) return Math.max(1, Math.abs((sd * normal[1]) / normal[2]) + 1);
    return Math.max(1, 2 * sd + 1);
  }
  const firstSag = Math.abs(first.profile.sag(first.sd ?? 0));
  return Math.max(1, firstSag + 1);
}
