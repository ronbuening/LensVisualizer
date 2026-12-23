/**
 * Vignetting and relative illumination: OpticStudio's two field analyses, on one lattice on the stop per field.
 *
 * Each field launches a regular lattice of stop samples through the aimed stop lattice (`prepareAimedStopLattice` in
 * `pupils/aimedPupil.ts`, the MTF's own): `BEAM_GRID_CELLS` cells across the stop's diameter, keeping the cells whose
 * centre lies in the unit disc. Every returned ray is traced with every aperture checked. At finite focus the rays leave
 * the field's object point (`finiteObjectFieldForChief`); folded and annular paths are launched collimated at every focus.
 *
 *   - The vignetting curve is the share of the lattice's samples that reach the image, as OpticStudio's Vignetting
 *     Diagram counts rays. It is geometric (no bulk absorption or coating loss), absolute and at most 1. Blocked
 *     samples (a rim or total internal reflection ahead of the stop), and aimed rays whose full trace a rim on either
 *     side of the stop, total internal reflection after it or a proven aperture miss stops
 *     (`trace/rayClassification.ts`), count as vignetted. Unaimed samples and rays whose full trace fails for any
 *     other reason are left out of both counts, and each field reports how many of each there were. On a folded
 *     or annular path, only design-beam rays transmit and the share is relative to the axial transmitted count.
 *   - Relative illumination follows Rimmer's method, as OpticStudio computes it: a transmitted cell contributes n′²
 *     times its area in image-space direction cosines (L, M) times its bulk transmission, and a field's sum over its
 *     beam is divided by the axis's. Each ray is referred to the image point through the reference sphere (Rimmer's
 *     Eq. 3): (L, M) are the direction cosines of the segment from the ray's crossing of a sphere centred on the chief
 *     ray's or the annulus pair's image-surface point, through the state's exit pupil, to that point. Without aberration this is the ray's
 *     own direction; with it, the cone is the exit pupil as seen from the image point, not from where each ray happens
 *     to focus. A cell's cosine-space area is |det J| times its stop area, J the Jacobian of the lattice's map from
 *     stop coordinates to (L, M), by finite differences between lit cells. The chief ray that names the image point is
 *     traced without aperture checks, so a field whose chief ray is vignetted keeps its image point. On a curved
 *     sensor the cosines use its tangent frame at that point, giving irradiance per local sensor area.
 *
 * Edge cells: a transmitted cell counts its whole cell in both figures (the midpoint rule). Each derivative of its
 * Jacobian is a central difference where both lattice neighbours along that axis transmit, one-sided where one does,
 * and, for a cell with no transmitting neighbour along an axis (the tip of a cat's-eye beam), that derivative of the
 * nearest cell in its column or row that has one (the mean of two at equal distance).
 *
 * Rimmer's method assumes the cell map does not fold in cosine space and that the rays localize at the image point: a
 * field where a transmitted cell's oriented area is reversed or collapses below `RIMMER_MIN_CELL_AREA_RATIO` of the
 * field's median, or where a transmitted ray strays from its referred direction by more than
 * `RIMMER_MAX_REFERRED_DEVIATION`, has no relative illumination. Unaimed or failed samples beside the beam (the row
 * or column neighbour of a transmitted cell) have an unknown share of it and turn their neighbours' derivatives
 * one-sided: left out, they can read the field low by up to about their share, so a field where they exceed
 * `RIMMER_MAX_UNRESOLVED_SHARE` of its transmitted cells has no relative illumination either. The bound counts the
 * samples next to the beam, not any further ones behind them. A field whose unaimed and failed samples together
 * exceed `VIGNETTING_MAX_UNAIMED_SHARE` of its lattice has neither figure. The lattice assumes coaxial optics,
 * an axial sensor, and an object-plane launch. Diffractive states and fisheye projections are excluded.
 *
 * On a meridional field of a system mirror-symmetric about the meridian (`trace/symmetry.ts`), the +px half is traced
 * and the −px half is its exact mirror image, as the launch itself mirrors.
 *
 * No React dependencies — fully testable in isolation.  Memoize from current state in a React hook rather than
 * embedding in a component.
 */

import { isAxialImagePlane } from "../../prescription/interactions.js";
import { assertFiniteFocusAnalysisAvailable } from "../analysisMovementSupport.js";
import { uniformFieldFraction } from "../sampling.js";
import {
  annularExitPupilAtState,
  computeAnalysisFieldGeometryAtState,
  prepareAnnularExitPupil,
} from "../../state/fieldAdapters.js";
import { annularFieldReference } from "../../field/annularFieldReference.js";
import {
  annularStopZoneForState,
  axialFanSemiDiameter,
  foldedDesignPathForState,
  paraxialObjectVergence,
} from "../../field/geometry.js";
import type { EngineTraceResult } from "../../trace/types.js";
import type { DesignPath, GeneralizedRayClass } from "../../trace/designPath.js";
import { foldedImageLanding } from "../../trace/foldedImageLanding.js";
import { launchSurfaceForFieldDeg } from "../../field/projection.js";
import { bulkTransmissionForTrace } from "../../trace/bulkAbsorption.js";
import { prepareEngineTrace, skewImagePlaneIntercept } from "../../trace/rayAdapters.js";
import { traceRayClassification } from "../../trace/rayClassification.js";
import { imageMirrorSymmetricAboutMeridian } from "../../trace/symmetry.js";
import { computeOffAxisFieldGeometry, isOffAxisVectorFieldGeometry } from "../aberration/offAxis.js";
import {
  prepareAimedPupilHitTrace,
  prepareAimedPupilLaunch,
  prepareAimedPupilTrace,
  prepareAimedStopLattice,
  prepareAimedStopLatticeForState,
} from "../pupils/aimedPupil.js";
import type { AimedPupilLaunch, AimedPupilRay, AimedStopLattice } from "../pupils/aimedPupil.js";
import { finiteObjectFieldForChief, isFocusedNear, lacksRealObject } from "../pupils/finiteObjectField.js";
import { stopLattice } from "../pupils/stopLattice.js";
import type { StopLatticeCell } from "../pupils/stopLattice.js";
import type { FieldGeometryState } from "../../field/launch.js";
import type { OffAxisFieldGeometry } from "../aberration/offAxis.js";
import type { PreparedGeometry, Vec3 } from "../../types.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { imageSurfaceLocalFrame, landImageSurfaceSkew } from "../../geometry/imageSurface.js";
import { add, dot, scale } from "../../math/vector.js";
import type { AnalysisRequest } from "../request.js";

/** Lattice cells across the stop's diameter. */
export const BEAM_GRID_CELLS = 64;
/** Fewest cells across the stop a sampling override may request. */
export const MIN_BEAM_GRID_CELLS = 4;
/**
 * Largest share of a field's lattice that may be unaimed or failed. Left out of both counts, those samples could move
 * the vignetting figure by up to their share, so a field with more has no figures.
 */
export const VIGNETTING_MAX_UNAIMED_SHARE = 0.01;
/**
 * Smallest oriented cosine-space area of a transmitted cell, as a share of the field's median. Below it, or with the
 * orientation reversed, the cell map folds or collapses in cosine space and Rimmer's integral does not apply.
 */
export const RIMMER_MIN_CELL_AREA_RATIO = 0.01;
/**
 * Largest angle (rad) between a transmitted ray and its direction referred to the image point: its transverse
 * aberration over the reference-sphere radius. Rimmer's integral assumes the rays localize at the image point, as
 * OpticStudio's analysis does; the reference-sphere correction is first order in that ratio, and at 5 % its neglected
 * square stays below the lattice's own convergence band.
 */
export const RIMMER_MAX_REFERRED_DEVIATION = 0.05;
/**
 * Largest share of a field's transmitted cells that unaimed or failed samples beside its beam (the row or column
 * neighbour of a transmitted cell) may make up while relative illumination is still given. Left out of Rimmer's sum,
 * such samples can read the field low by up to about their own share of the beam (the axis's can read the ratio
 * high by theirs). Up to the lattice's own convergence band (doubling the lattice moves no benchmark field's RI by
 * more than 0.0035) the figure stands; beyond it the field has none (`unresolved-in-beam`).
 */
export const RIMMER_MAX_UNRESOLVED_SHARE = 0.0035;

/** One cell of the stop lattice (`pupils/stopLattice.ts`). */
export type VignettingLatticeCell = StopLatticeCell;

/**
 * Why a field has neither figure: no launch, or more unaimed and failed samples than `VIGNETTING_MAX_UNAIMED_SHARE`
 * (`too-many-unaimed` when the unaimed ones are at least as many, `too-many-failed` otherwise).
 */
export type VignettingFieldUnavailableReason =
  | "no-field-launch"
  | VignettingPathRefusal
  | "too-many-unaimed"
  | "too-many-failed"
  | "axis-unavailable";
/** Why a field has a vignetting figure but no relative illumination. */
export type RelativeIlluminationUnavailableReason =
  | VignettingFieldUnavailableReason
  | "no-image-point"
  | "no-annulus-reference"
  | "reference-sphere-missed"
  | "rays-not-localized"
  | "unresolved-in-beam"
  | "cosine-map-folds"
  | "isolated-cell";
/** Why a lens state has no vignetting curve. */
export type VignettingCurveUnavailableReason = "invalid-state" | VignettingPathRefusal | "bounding-sphere-field";

/** One lattice cell of one field. */
export interface VignettingCellResult {
  cell: VignettingLatticeCell;
  /** The launch's ray for this cell, with its status (`aimed`, `blocked` or `unaimed`) and weight. */
  ray: AimedPupilRay;
  /** True when the aimed ray reaches the image with every aperture checked. */
  transmitted: boolean;
  /**
   * True when the aimed ray's full trace fails after the stop for a reason other than a rim, total internal reflection
   * or a proven aperture miss, or leaves the last surface backward: left out of both counts, like an unaimed sample.
   */
  failed: boolean;
  /** Physical outcome of a cell in a folded or annular beam. */
  rayClass?: GeneralizedRayClass;
  /** Bulk transmission of a transmitted ray, else 0. */
  bulkTransmission: number;
  /** Image-space direction cosines (L, M) of a transmitted ray's own exit direction, else null. */
  exitDirectionCosines: readonly [number, number] | null;
  /**
   * Direction cosines (L, M) of a transmitted ray referred to the image point through the reference sphere (Rimmer's
   * Eq. 3), which Rimmer's integral uses; null when the ray does not cross the sphere or the field has no image point.
   */
  referredDirectionCosines: readonly [number, number] | null;
  /** Angle (rad) between the ray and its referred direction, about its transverse aberration over the sphere radius. */
  referredDeviation: number | null;
  /** Refractive index of the image space n′, or null. */
  imageIndex: number | null;
  /** Oriented cosine-space area det J · cell area of a transmitted cell, or null where no Jacobian forms. */
  orientedCosineArea: number | null;
  /** Area of the cell in image-space direction-cosine space, |det J| · cell area, or null. */
  cosineArea: number | null;
}

interface DesignBeamAccounting {
  obstructedCount: number;
  offPathCount: number;
  vignettedCount: number;
  unresolvedNeighbourCount: number;
}

/** One field on its stop lattice. */
export interface VignettingFieldResult {
  fieldFraction: number;
  fieldAngleDeg: number;
  /** Lattice cells across the stop's diameter. */
  cellsAcross: number;
  /** Area of one cell in normalised stop units, (2 / cellsAcross)². */
  cellArea: number;
  /** True when the −px half is the mirror image of the traced +px half. */
  mirrored: boolean;
  /** Image point from the chief ray or annulus pair, used as the reference sphere's centre. */
  imagePoint: Vec3 | null;
  /** Reference-sphere radius in mm (Infinity for an image-space telecentric state), or null. */
  referenceRadiusMm: number | null;
  /** The state's traced exit pupil z in mm (`exitPupilZ`): Infinity when telecentric, null without one. */
  exitPupilZ: number | null;
  /** Unit vector from the image point toward the exit pupil, which picks each ray's sphere crossing, or null. */
  towardPupil: Vec3 | null;
  sampleCount: number;
  transmittedCount: number;
  /** Samples a clear aperture blocks before the stop, counted as vignetted. */
  blockedCount: number;
  /** Samples no ray could be aimed at, left out of both counts. */
  unaimedCount: number;
  /** Aimed samples whose full trace failed (`VignettingCellResult.failed`), left out of both counts. */
  failedCount: number;
  /** Accounting and signed image height for a folded or annular beam. */
  designBeam?: DesignBeamAccounting;
  imageHeightMm?: number | null;
  /** Geometric share of the axial design beam, or absolute share of resolved samples on an ordinary sequential path. */
  unvignettedFraction: number | null;
  /** Σ n′² · bulk transmission · cosine area over the transmitted cells, or null. */
  rimmerSum: number | null;
  unavailableReason: VignettingFieldUnavailableReason | null;
  relativeIlluminationReason: RelativeIlluminationUnavailableReason | null;
  cells: VignettingCellResult[];
}

/** A single field on the vignetting / relative-illumination curve. */
export interface VignettingSample {
  /** Field angle in degrees (0 = on-axis). */
  fieldAngleDeg: number;
  fieldFraction: number;
  /** Geometric beam share, relative to the axis when the curve uses a design beam. */
  unvignettedFraction: number | null;
  /** Rimmer's projected solid angle with transmission, relative to the axis; null when unavailable. */
  relativeIllumination: number | null;
  sampleCount: number;
  transmittedCount: number;
  blockedCount: number;
  unaimedCount: number;
  failedCount: number;
  /** Accounting and signed image height for a folded or annular beam. */
  designBeam?: DesignBeamAccounting;
  imageHeightMm?: number | null;
  unavailableReason: VignettingFieldUnavailableReason | null;
  relativeIlluminationReason: RelativeIlluminationUnavailableReason | null;
}

/**
 * Why a near-focused state is traced with an object at infinity: folded and annular beams always are
 * (`"design-path"`), and a refractive state may have no real object in focus (`"no-real-object"`).
 */
export type InfinityObjectReason = "design-path" | "no-real-object";

/** The tab's curve, or the reason the state has none. */
export interface VignettingCurve {
  available: boolean;
  reason: VignettingCurveUnavailableReason | null;
  cellsAcross: number;
  samples: VignettingSample[];
  /** Folded and annular shares use the actual axial open beam as their denominator. */
  shareRelativeToAxis?: true;
  /** Set when the focus control is at a near object but the rays come from infinity. */
  infinityObjectReason?: InfinityObjectReason;
  obstruction?: { nominalObstructedFraction: number; axialOpenFraction: number | null };
  /** The analysis context supplies the limit of the complete annulus-pair branch for display. */
  completePairLimitDeg?: number;
}

/**
 * The tab's stop lattice (`pupils/stopLattice.ts`): cells `cellsAcross` across the stop's diameter, those whose centre
 * lies in the unit disc, at coordinates (2k + 1 − n) / n, so a column and its mirror are exact negatives.
 *
 * @param cellsAcross - cells across the diameter; at least `MIN_BEAM_GRID_CELLS`
 * @returns cells in row-major order, with equal weights
 */
export function vignettingStopLattice(cellsAcross: number): VignettingLatticeCell[] {
  return stopLattice(latticeSize(cellsAcross));
}

/**
 * The tab's lattice size: the sampling override (at least `MIN_BEAM_GRID_CELLS`), else `BEAM_GRID_CELLS`.
 *
 * @param request - analysis request
 * @returns cells across the stop's diameter
 */
export function vignettingCellsAcross(request: AnalysisRequest): number {
  const override = request.sampling.vignettingPupilSampleCount;
  return latticeSize(override !== undefined ? override : BEAM_GRID_CELLS);
}

function latticeSize(cellsAcross: number): number {
  return Math.max(Math.round(cellsAcross), MIN_BEAM_GRID_CELLS);
}

/**
 * Trace one field's stop lattice and integrate its two figures.
 *
 * @param request - prepared geometry, stop radius and sampling
 * @param fieldFraction - fraction of the half field in [0, 1]
 * @param cellsAcross - lattice cells across the stop's diameter
 * @param stateGeometry - the state's field geometry, when already computed
 * @returns the field's samples, cells and figures; relative illumination is the caller's ratio of `rimmerSum`s
 */
export function computeVignettingField(
  request: AnalysisRequest,
  fieldFraction: number,
  cellsAcross: number = vignettingCellsAcross(request),
  stateGeometry?: FieldGeometryState,
): VignettingFieldResult {
  assertFiniteFocusAnalysisAvailable("vignetting", request.preparedGeometry.lens);
  const state = request.preparedGeometry;
  const path = vignettingPath(state);
  // The tab's own field geometry, so a fraction names the same field alone as in the curve.
  const fields = stateGeometry ?? analysisFieldGeometry(request);
  const refused = (reason: VignettingPathRefusal) => {
    const n = latticeSize(cellsAcross);
    return unavailableField(
      {
        fieldFraction,
        fieldAngleDeg: fieldFraction * fields.halfFieldDeg,
        cellsAcross: n,
        cellArea: (2 / n) ** 2,
        sampleCount: 0,
      },
      reason,
    );
  };
  if (path === "unsupported-path" || path === "tilted-image-plane") return refused(path);
  const beam = designBeam(state, path);
  if (path === "folded" && !beam?.path) return refused("unsupported-path");
  const xpZ = vignettingExitPupilZ(request, fields, beam);
  const field = vignettingField(request, fieldFraction, cellsAcross, fields, xpZ, beam);
  if (!beam || field.unavailableReason) return field;
  const axis = fieldFraction === 0 ? field : vignettingField(request, 0, cellsAcross, fields, xpZ, beam);
  return shareRelativeToAxis(field, axis);
}

/** One field, given the state's field geometry and exit pupil, which the curve computes once for all its fields. */
function vignettingField(
  request: AnalysisRequest,
  fieldFraction: number,
  cellsAcross: number,
  fields: FieldGeometryState,
  xpZ: number | null,
  beam: DesignBeam | null,
): VignettingFieldResult {
  const state = request.preparedGeometry;
  const n = latticeSize(cellsAcross);
  const lattice = vignettingStopLattice(n);
  const geometry = computeOffAxisFieldGeometry(state, fieldFraction, fields);
  const fieldAngleDeg = fieldFraction * fields.halfFieldDeg;
  const base = {
    fieldFraction,
    fieldAngleDeg,
    cellsAcross: n,
    cellArea: (2 / n) ** 2,
    sampleCount: lattice.length,
  };
  const scalar = geometry && !isOffAxisVectorFieldGeometry(geometry) ? geometry : null;
  const launch = scalar && fieldLattice(request, n, scalar, beam);
  if (!scalar || !launch) return unavailableField(base, "no-field-launch");

  // The launch mirrors a meridional field's −px samples exactly; their traces are mirrored the same way.
  const mirrored = imageMirrorSymmetricAboutMeridian(state);
  const fieldReference = beam && designFieldReference(request, launch, scalar, fields, beam);
  const reference = beam
    ? fieldReference && designReferenceSphere(state, fieldReference, xpZ)
    : sequentialReferenceSphere(state, launch, scalar, xpZ);
  const cells = traceLattice(state, lattice, launch, n, mirrored, reference, beam);

  const unaimedCount = launch.unaimedCount;
  const blockedCount = launch.blockedCount;
  const failedCount = cells.filter((cell) => cell.failed).length;
  const transmittedCount = cells.filter((cell) => cell.transmitted).length;
  const designAccounting = beam && {
    obstructedCount: cells.filter((cell) => cell.rayClass === "obstructed").length,
    offPathCount: cells.filter((cell) => cell.rayClass === "stray-path").length,
    vignettedCount: cells.filter((cell) => cell.rayClass === "vignetted").length,
    unresolvedNeighbourCount: unresolvedBesideBeam(cells, n),
  };
  const counts = {
    ...base,
    mirrored,
    imagePoint: fieldReference?.center ?? reference?.center ?? null,
    referenceRadiusMm: reference?.radius ?? null,
    exitPupilZ: xpZ,
    towardPupil: reference?.towardPupil ?? null,
    transmittedCount,
    blockedCount,
    unaimedCount,
    failedCount,
    ...(designAccounting && { imageHeightMm: fieldReference?.heightMm ?? null, designBeam: designAccounting }),
  };
  if (unaimedCount + failedCount > VIGNETTING_MAX_UNAIMED_SHARE * lattice.length)
    return { ...counts, ...noFigures(unaimedCount >= failedCount ? "too-many-unaimed" : "too-many-failed"), cells };

  const unvignettedFraction = beam ? null : transmittedCount / (lattice.length - unaimedCount - failedCount);
  const transmitted = cells.filter((cell) => cell.transmitted);
  const rimmer: ReturnType<typeof integrateCosineAreas> = !reference
    ? { sum: null, reason: beam?.blockedRadius && !fieldReference ? "no-annulus-reference" : "no-image-point" }
    : (designAccounting?.unresolvedNeighbourCount ?? unresolvedBesideBeam(cells, n)) >
        RIMMER_MAX_UNRESOLVED_SHARE * transmittedCount
      ? { sum: null, reason: "unresolved-in-beam" }
      : transmitted.some((cell) => !cell.referredDirectionCosines)
        ? { sum: null, reason: "reference-sphere-missed" }
        : transmitted.some((cell) => cell.referredDeviation! > RIMMER_MAX_REFERRED_DEVIATION)
          ? { sum: null, reason: "rays-not-localized" }
          : integrateCosineAreas(cells, n, base.cellArea, mirrored);
  return {
    ...counts,
    unvignettedFraction,
    rimmerSum: rimmer.sum,
    unavailableReason: null,
    relativeIlluminationReason: rimmer.reason,
    cells,
  };
}

/**
 * One field's aimed lattice, in lattice order: from its object point at finite focus, else collimated as the MTF's is.
 *
 * Both launches share the field's chief ray. Folded and annular beams keep the collimated launch at every focus.
 */
function fieldLattice(
  request: AnalysisRequest,
  n: number,
  chief: OffAxisFieldGeometry,
  beam: DesignBeam | null,
): AimedStopLattice | null {
  const state = request.preparedGeometry;
  const object = beam ? null : finiteObjectFieldForChief(state, chief);
  if (!object) return prepareAimedStopLattice(request, n, chief);
  const stopSD = request.aperture.stopSemiDiameterMm;
  // The entrance pupil can recede to infinity at close focus; the axial fan's height at the front vertex does not.
  const launchScaleMm =
    axialFanSemiDiameter(state, { stopSD, slopePerHeight: paraxialObjectVergence(state) }) ?? stopSD;
  return prepareAimedStopLatticeForState(state, { stopSemiDiameterMm: stopSD, launchScaleMm }, n, object);
}

/**
 * Compute the vignetting / relative-illumination curve for the current lens state.
 *
 * The fields run from the axis to the current half-field edge at the tab's spacing: about 3° apart and at least seven.
 *
 * @param request - prepared geometry, stop radius, field and sampling
 * @returns the curve, or the reason the state has none
 */
export function computeVignettingCurve(request: AnalysisRequest): VignettingCurve {
  assertFiniteFocusAnalysisAvailable("vignetting", request.preparedGeometry.lens);
  const { preparedGeometry: state, sampling } = request;
  const L = runtimeView(state.lens);
  const cellsAcross = vignettingCellsAcross(request);
  const none = (reason: VignettingCurveUnavailableReason): VignettingCurve => ({
    available: false,
    reason,
    cellsAcross,
    samples: [],
  });
  if (!(request.aperture.stopSemiDiameterMm > 0) || L.N < 1) return none("invalid-state");
  const path = vignettingPath(state);
  if (path === "unsupported-path" || path === "tilted-image-plane") return none(path);

  const geometry = analysisFieldGeometry(request);
  const halfFieldDeg = geometry.halfFieldDeg;
  if (!(halfFieldDeg > 0) || !isFinite(halfFieldDeg)) return none("invalid-state");

  /* Adaptive field sampling: ~3° spacing, min 7 samples.  Ultra-wide lenses (>50° half-field) get denser sampling
   * to capture rapid vignetting onset near the field edge. */
  const fieldCount =
    sampling.vignettingFieldSampleCount !== undefined
      ? Math.max(Math.round(sampling.vignettingFieldSampleCount), 3)
      : Math.max(Math.ceil(halfFieldDeg / 3) + 1, 7);
  const fractions = Array.from({ length: fieldCount }, (_, i) => uniformFieldFraction(i, fieldCount));
  // A bounding-sphere field has no object-plane launch: no curve instead of a mixed one.
  if (
    fractions.some(
      (fraction) => launchSurfaceForFieldDeg(fraction * halfFieldDeg, state.lens.projection.config) !== "object-plane",
    )
  )
    return none("bounding-sphere-field");

  const beam = designBeam(state, path);
  if (path === "folded" && !beam?.path) return none("unsupported-path");
  const infinityObjectReason = beam
    ? isFocusedNear(state) && "design-path"
    : lacksRealObject(state) && "no-real-object";
  const xpZ = vignettingExitPupilZ(request, geometry, beam);
  const fields = fractions.map((fraction) => vignettingField(request, fraction, cellsAcross, geometry, xpZ, beam));
  const axis = fields[0];
  const axisSum = axis.relativeIlluminationReason === null ? axis.rimmerSum : null;
  const samples = fields.map((result): VignettingSample => {
    const field = beam && !result.unavailableReason ? shareRelativeToAxis(result, axis) : result;
    let relativeIllumination: number | null = null;
    let relativeIlluminationReason = field.relativeIlluminationReason;
    if (relativeIlluminationReason === null) {
      if (axisSum !== null && axisSum > 0 && field.rimmerSum !== null) {
        relativeIllumination = field.rimmerSum / axisSum;
      } else {
        relativeIlluminationReason = "axis-unavailable";
      }
    }
    return {
      fieldAngleDeg: field.fieldAngleDeg,
      fieldFraction: field.fieldFraction,
      ...(field.designBeam && { designBeam: field.designBeam, imageHeightMm: field.imageHeightMm }),
      unvignettedFraction: field.unvignettedFraction,
      relativeIllumination,
      sampleCount: field.sampleCount,
      transmittedCount: field.transmittedCount,
      blockedCount: field.blockedCount,
      unaimedCount: field.unaimedCount,
      failedCount: field.failedCount,
      unavailableReason: field.unavailableReason,
      relativeIlluminationReason,
    };
  });
  return {
    available: true,
    reason: null,
    cellsAcross,
    samples,
    ...(infinityObjectReason && { infinityObjectReason }),
    ...(beam && { shareRelativeToAxis: true }),
    ...(beam?.blockedRadius && {
      obstruction: {
        nominalObstructedFraction: (beam.blockedRadius / request.aperture.stopSemiDiameterMm) ** 2,
        axialOpenFraction:
          axis.unavailableReason === "no-field-launch" ? null : axis.transmittedCount / axis.sampleCount,
      },
    }),
  };
}

interface DesignBeam {
  path: DesignPath | null;
  blockedRadius: number;
}

type VignettingPath = "refractive" | "annular" | "folded";
type VignettingPathRefusal = "unsupported-path" | "tilted-image-plane";

/** The stop lattice needs a coaxial prescription and image vertex. Curved sensors use their local tangent. */
function vignettingPath(state: PreparedGeometry): VignettingPath | VignettingPathRefusal {
  if (state.lens.source.projection?.kind?.startsWith("fisheye")) return "unsupported-path";
  if (!isAxialImagePlane(state.imagePlane)) return "tilted-image-plane";
  if (state.lens.flags.hasDiffractiveOrTiltedSurface) return "unsupported-path";
  if (state.traceGeometry.traversal.kind === "generalized") return "folded";
  return state.lens.flags.hasAnnularSurface ? "annular" : "refractive";
}

function designBeam(state: PreparedGeometry, path: VignettingPath): DesignBeam | null {
  if (path === "refractive") return null;
  if (path === "folded") {
    return {
      path: foldedDesignPathForState(state),
      blockedRadius: annularStopZoneForState(state)?.blockedSemiDiameterMm ?? 0,
    };
  }
  const blockedRadius = state.surfaces[state.lens.stop.surfaceIndex]?.innerSd ?? 0;
  return { path: null, blockedRadius };
}

function shareRelativeToAxis(field: VignettingFieldResult, axis: VignettingFieldResult): VignettingFieldResult {
  return axis.unavailableReason || axis.transmittedCount === 0
    ? { ...field, ...noFigures("axis-unavailable") }
    : { ...field, unvignettedFraction: field.transmittedCount / axis.transmittedCount };
}

/** The request's analysis field geometry: the image-format-limited half field the tab samples. */
function analysisFieldGeometry(request: AnalysisRequest): FieldGeometryState {
  const state = request.preparedGeometry;
  return (
    request.fieldGeometry ??
    computeAnalysisFieldGeometryAtState(state.focusT, state.zoomT, runtimeView(state.lens), state.aberrationT)
  );
}

function noFigures(reason: VignettingFieldUnavailableReason) {
  return {
    unvignettedFraction: null,
    rimmerSum: null,
    unavailableReason: reason,
    relativeIlluminationReason: reason,
  };
}

/** A field with no launch: no sample was aimed, blocked, left unaimed or failed, so every count is zero. */
function unavailableField(
  base: Pick<VignettingFieldResult, "fieldFraction" | "fieldAngleDeg" | "cellsAcross" | "cellArea" | "sampleCount">,
  reason: VignettingFieldUnavailableReason,
): VignettingFieldResult {
  return {
    ...base,
    mirrored: false,
    imagePoint: null,
    referenceRadiusMm: null,
    exitPupilZ: null,
    towardPupil: null,
    transmittedCount: 0,
    blockedCount: 0,
    unaimedCount: 0,
    failedCount: 0,
    ...noFigures(reason),
    cells: [],
  };
}

type EngineTrace = ReturnType<typeof prepareAimedPupilTrace>["engine"];

/**
 * Trace each aimed cell with every aperture checked; on a mirrored field, trace the +px half and mirror the rest.
 *
 * @returns one result per lattice cell, in lattice order, with no cosine areas yet
 */
function traceLattice(
  state: AnalysisRequest["preparedGeometry"],
  lattice: readonly VignettingLatticeCell[],
  launch: AimedPupilLaunch,
  n: number,
  mirrored: boolean,
  reference: ReferenceSphere | null,
  beam: DesignBeam | null,
): VignettingCellResult[] {
  const indexAt = latticeIndex(lattice, n);
  const results: VignettingCellResult[] = new Array(lattice.length);
  const darkCell = (cell: VignettingLatticeCell, ray: AimedPupilRay): VignettingCellResult => ({
    cell,
    ray,
    transmitted: false,
    failed: false,
    bulkTransmission: 0,
    exitDirectionCosines: null,
    referredDirectionCosines: null,
    referredDeviation: null,
    imageIndex: null,
    orientedCosineArea: null,
    cosineArea: null,
  });
  const lightCell = (dark: VignettingCellResult, result: ReturnType<EngineTrace>): VignettingCellResult => ({
    ...dark,
    transmitted: true,
    bulkTransmission: bulkTransmissionForTrace(state.lens, result.hits),
    exitDirectionCosines: [result.terminalDirection[0], result.terminalDirection[1]],
    ...referred(reference, result.terminalPoint, result.terminalDirection),
    imageIndex: result.finalMedium,
  });
  let traceCell: (cell: VignettingLatticeCell) => VignettingCellResult;
  if (beam) {
    const trace = prepareAimedPupilHitTrace(state, launch);
    const classify =
      beam.path?.classify ??
      ((result: EngineTraceResult<"hits">) => sequentialAnnularClass(result, state, launch.clipSemiDiameterMm));
    traceCell = (cell) => {
      const ray = launch.rays[cell.index];
      const dark = darkCell(cell, ray);
      if (ray.status === "unaimed") return dark;
      // A blocked aim still has a launch. Trace it to distinguish pre-stop obstructions from other losses.
      const result = trace(ray);
      const outcome = classify(result);
      const classified = { ...dark, rayClass: outcome };
      if (outcome !== "transmitted") return { ...classified, failed: outcome === "failed" };
      return lightCell(classified, result);
    };
  } else {
    const trace = prepareAimedPupilTrace(state, launch).engine;
    traceCell = (cell) => {
      const ray = launch.rays[cell.index];
      const dark = darkCell(cell, ray);
      if (ray.status !== "aimed") return dark;
      const result = trace(ray);
      const outcome = traceRayClassification(result, state, launch.clipSemiDiameterMm);
      if (outcome === "blocked") return dark;
      if (outcome === "failed" || !(result.terminalDirection[2] > 0)) return { ...dark, failed: true };
      return lightCell(dark, result);
    };
  }
  for (const cell of lattice) {
    if (mirrored && cell.xFraction < 0) continue;
    results[cell.index] = traceCell(cell);
  }
  if (mirrored) {
    for (const cell of lattice) {
      if (cell.xFraction >= 0) continue;
      const partner = results[indexAt(cell.row, n - 1 - cell.column)!];
      const mirror = (cosines: readonly [number, number] | null) => cosines && ([-cosines[0], cosines[1]] as const);
      results[cell.index] = {
        ...partner,
        cell,
        ray: launch.rays[cell.index],
        exitDirectionCosines: mirror(partner.exitDirectionCosines),
        referredDirectionCosines: mirror(partner.referredDirectionCosines),
      };
    }
  }
  return results;
}

function sequentialAnnularClass(
  trace: EngineTraceResult<"hits">,
  state: PreparedGeometry,
  stopRadius: number,
): GeneralizedRayClass {
  if (trace.hits.some((hit) => hit.clipReason === "inner-hole")) return "obstructed";
  const outcome = traceRayClassification(trace, state, stopRadius);
  if (outcome === "blocked") return "vignetted";
  return outcome === "valid" && trace.terminalDirection[2] > 0 ? "transmitted" : "failed";
}

/** Lattice index at (row, column), or null outside the disc. */
function latticeIndex(
  lattice: readonly VignettingLatticeCell[],
  n: number,
): (row: number, column: number) => number | null {
  const grid = new Int32Array(n * n).fill(-1);
  for (const cell of lattice) grid[cell.row * n + cell.column] = cell.index;
  return (row, column) => {
    if (row < 0 || row >= n || column < 0 || column >= n) return null;
    const index = grid[row * n + column];
    return index < 0 ? null : index;
  };
}

/**
 * Count the unaimed or failed samples that are the row or column neighbour of a transmitted one. Each one's share of
 * the beam is unknown: left out, it can read Rimmer's sum low by up to about its own area, and its neighbours'
 * derivatives turn one-sided against a cell that may carry light.
 */
function unresolvedBesideBeam(cells: readonly VignettingCellResult[], n: number): number {
  const indexAt = latticeIndex(
    cells.map((cell) => cell.cell),
    n,
  );
  const transmittedAt = (row: number, column: number) => {
    const index = indexAt(row, column);
    return index !== null && cells[index].transmitted;
  };
  return cells.filter(
    ({ cell, ray, failed }) =>
      (ray.status === "unaimed" || failed) &&
      (transmittedAt(cell.row - 1, cell.column) ||
        transmittedAt(cell.row + 1, cell.column) ||
        transmittedAt(cell.row, cell.column - 1) ||
        transmittedAt(cell.row, cell.column + 1)),
  ).length;
}

/**
 * Fill each transmitted cell's cosine-space area and sum Rimmer's integral.
 *
 * The Jacobian of (px, py) → (L, M) comes from finite differences between transmitted cells, in normalised stop
 * units of spacing 2 / n. On a mirrored field the +px half is integrated and the −px half copies its partner.
 *
 * @returns Σ n′² · T · area, or the reason the field has no relative illumination
 */
function integrateCosineAreas(
  cells: VignettingCellResult[],
  n: number,
  cellArea: number,
  mirrored: boolean,
): { sum: number | null; reason: RelativeIlluminationUnavailableReason | null } {
  const lattice = cells.map((cell) => cell.cell);
  const indexAt = latticeIndex(lattice, n);
  const h = 2 / n;
  const lit = (row: number, column: number): VignettingCellResult | null => {
    const index = indexAt(row, column);
    const cell = index === null ? null : cells[index];
    return cell && cell.transmitted ? cell : null;
  };
  /** Derivative of (L, M) along a lattice axis from transmitted neighbours, or null without one. */
  const along = (row: number, column: number, dRow: number, dColumn: number): [number, number] | null => {
    const here = lit(row, column)!.referredDirectionCosines!;
    const before = lit(row - dRow, column - dColumn)?.referredDirectionCosines ?? null;
    const after = lit(row + dRow, column + dColumn)?.referredDirectionCosines ?? null;
    if (before && after) return [(after[0] - before[0]) / (2 * h), (after[1] - before[1]) / (2 * h)];
    if (after) return [(after[0] - here[0]) / h, (after[1] - here[1]) / h];
    if (before) return [(here[0] - before[0]) / h, (here[1] - before[1]) / h];
    return null;
  };
  const dx = new Map<number, [number, number] | null>();
  const dy = new Map<number, [number, number] | null>();
  for (const cell of cells) {
    if (!cell.transmitted) continue;
    dx.set(cell.cell.index, along(cell.cell.row, cell.cell.column, 0, 1));
    dy.set(cell.cell.index, along(cell.cell.row, cell.cell.column, 1, 0));
  }
  /**
   * A missing derivative from the nearest cell along the other axis that has one, the mean of two at equal distance.
   * Each way stops at the first cell that does not transmit, so a derivative is never borrowed across a gap in the beam.
   */
  const borrow = (
    derivatives: Map<number, [number, number] | null>,
    cell: VignettingLatticeCell,
    dRow: number,
    dColumn: number,
  ): [number, number] | null => {
    const nearest = [-1, 1].map((sign) => {
      for (let step = 1; step < n; step++) {
        const index = indexAt(cell.row + sign * step * dRow, cell.column + sign * step * dColumn);
        // Only transmitted cells have an entry, null where they lack a derivative of their own.
        if (index === null || !derivatives.has(index)) return null;
        const value = derivatives.get(index);
        if (value) return { step, value };
      }
      return null;
    });
    const [before, after] = nearest;
    if (before && after && before.step === after.step)
      return [(before.value[0] + after.value[0]) / 2, (before.value[1] + after.value[1]) / 2];
    if (before && (!after || before.step < after.step)) return before.value;
    return after?.value ?? null;
  };

  let isolated = false;
  for (const cell of cells) {
    if (!cell.transmitted || (mirrored && cell.cell.xFraction < 0)) continue;
    const derivativeX = dx.get(cell.cell.index) ?? borrow(dx, cell.cell, 1, 0);
    const derivativeY = dy.get(cell.cell.index) ?? borrow(dy, cell.cell, 0, 1);
    if (!derivativeX || !derivativeY) {
      isolated = true;
      continue;
    }
    const oriented = (derivativeX[0] * derivativeY[1] - derivativeX[1] * derivativeY[0]) * cellArea;
    cell.orientedCosineArea = oriented;
    cell.cosineArea = Math.abs(oriented);
  }
  if (mirrored) {
    for (const cell of cells) {
      if (!cell.transmitted || cell.cell.xFraction >= 0) continue;
      const partner = cells[indexAt(cell.cell.row, n - 1 - cell.cell.column)!];
      // The mirror reverses orientation: (−L, M) against (−px, py) keeps det J's sign.
      cell.orientedCosineArea = partner.orientedCosineArea;
      cell.cosineArea = partner.cosineArea;
    }
  }
  const transmitted = cells.filter((cell) => cell.transmitted);
  if (transmitted.length === 0) return { sum: 0, reason: null };
  if (isolated) return { sum: null, reason: "isolated-cell" };

  // Rimmer's integral needs a one-to-one map: every cell keeps the beam's orientation and a share of its median area.
  const oriented = transmitted.map((cell) => cell.orientedCosineArea!);
  const median = medianOf(oriented);
  const orientation = Math.sign(median);
  if (orientation === 0 || oriented.some((area) => area * orientation <= RIMMER_MIN_CELL_AREA_RATIO * Math.abs(median)))
    return { sum: null, reason: "cosine-map-folds" };

  let sum = 0;
  for (const cell of transmitted) sum += cell.imageIndex! ** 2 * cell.bulkTransmission * cell.cosineArea!;
  return { sum, reason: null };
}

/** Rimmer's reference sphere: centred on the chief ray's image-surface point, through the state's exit pupil. */
export interface ReferenceSphere {
  center: Vec3;
  /** Radius in mm; Infinity where the exit pupil is at infinity (image-space telecentric). */
  radius: number;
  /** Unit vector from the centre toward the exit pupil, which picks the sphere's pupil-side crossing. */
  towardPupil: Vec3;
  /** Curved sensor's tangent axes at the chief landing; absent or null keeps the flat image's global cosines. */
  tangentFrame?: { t1: Vec3; t2: Vec3 } | null;
}

/** Fraction of the half field whose real chief ray locates the current state's exit pupil. */
export const EXIT_PUPIL_PROBE_FRACTION = 0.01;

/** Trace to the image plane with no aperture checks, for the chief rays that name points rather than carry light. */
function uncheckedTrace(state: PreparedGeometry, launchBoundT: number | undefined) {
  return prepareEngineTrace(state, {
    checkSemiDiameter: false,
    stopOnClip: false,
    directionNormalized: true,
    launchBoundT,
    capture: "terminal",
  });
}

/**
 * The current state's exit pupil, found from a near-axis chief ray or the bisector of the annulus pair.
 *
 * It is traced at the state's own focus and zoom, so it follows focusing and passes through infinity between zoom
 * positions as the pupil does, where an interpolated station table would cross the pole near the last surface. The
 * probe field is `EXIT_PUPIL_PROBE_FRACTION` of the half field, launched through the aimed pupil launch and traced
 * without aperture checks.
 *
 * @param request - prepared geometry and stop radius
 * @param fields - the state's field geometry; the tab uses the analysis field geometry
 * @returns the exit pupil's z in mm, Infinity for an image-space telecentric state, or null without a supported reference
 */
export function exitPupilZ(request: AnalysisRequest, fields: FieldGeometryState): number | null {
  const state = request.preparedGeometry;
  const path = vignettingPath(state);
  if (path === "unsupported-path" || path === "tilted-image-plane") return null;
  const beam = designBeam(state, path);
  if (path === "folded" && !beam?.path) return null;
  return vignettingExitPupilZ(request, fields, beam);
}

function sequentialExitPupilZ(request: AnalysisRequest, fields: FieldGeometryState): number | null {
  const state = request.preparedGeometry;
  const geometry = computeOffAxisFieldGeometry(state, EXIT_PUPIL_PROBE_FRACTION, fields);
  if (!geometry || isOffAxisVectorFieldGeometry(geometry)) return null;
  const launch = prepareAimedPupilLaunch(request, [], geometry);
  if (!launch || launch.chief.status !== "aimed") return null;
  const result = uncheckedTrace(state, launch.launchBoundT)(launch.chief);
  const [p, d] = [result.terminalPoint, result.terminalDirection];
  if (result.status === "failed" || !(d[2] > 0)) return null;
  if (!(Math.abs(d[1]) > 0)) return Infinity;
  return p[2] - (p[1] * d[2]) / d[1];
}

interface DesignFieldReference {
  center: Vec3;
  direction: Vec3;
  heightMm: number;
}

function vignettingExitPupilZ(
  request: AnalysisRequest,
  fields: FieldGeometryState,
  beam: DesignBeam | null,
): number | null {
  const state = request.preparedGeometry;
  if (!beam) return sequentialExitPupilZ(request, fields);
  if (beam.blockedRadius > 0) {
    if (beam.path) {
      return (
        annularExitPupilAtState(state.focusT, state.zoomT, runtimeView(state.lens), state.aberrationT)?.zMm ?? null
      );
    }
    const position = prepareAnnularExitPupil(state, fields)?.baseline?.position;
    return position === undefined ? null : (state.z.at(-1) ?? 0) + position;
  }
  if (!beam.path) return sequentialExitPupilZ(request, fields);
  const geometry = computeOffAxisFieldGeometry(state, EXIT_PUPIL_PROBE_FRACTION, fields);
  if (!geometry || isOffAxisVectorFieldGeometry(geometry)) return null;
  const launch = prepareAimedPupilLaunch(request, [], geometry);
  const reference = launch && designChiefReference(state, launch, geometry, beam.path);
  if (!reference) return null;
  const [, y, z] = reference.center;
  const [, dy, dz] = reference.direction;
  return dy === 0 ? Infinity : z - (y * dz) / dy;
}

/** A folded chief must reach the sensor on the design sequence, including when its final leg returns. */
function designChiefReference(
  state: PreparedGeometry,
  launch: AimedPupilLaunch,
  geometry: OffAxisFieldGeometry,
  path: DesignPath | null,
): DesignFieldReference | null {
  if (launch.chief.status !== "aimed") return null;
  const trace = prepareEngineTrace(state, {
    checkSemiDiameter: false,
    stopOnClip: false,
    directionNormalized: true,
    launchBoundT: launch.launchBoundT,
    capture: "hits",
  })(launch.chief);
  if (path ? path.classify(trace) !== "transmitted" : trace.status !== "ok") return null;
  if (path) {
    const imagePoint = foldedImageLanding(state.traceGeometry, trace);
    return imagePoint && { center: trace.terminalPoint, direction: trace.terminalDirection, heightMm: imagePoint.y };
  }
  const center = sequentialAnnularLanding(state, geometry, trace);
  return center && { center, direction: trace.terminalDirection, heightMm: center[1] };
}

function sequentialAnnularLanding(
  state: PreparedGeometry,
  geometry: OffAxisFieldGeometry,
  trace: EngineTraceResult<"terminal" | "hits">,
): Vec3 | null {
  const [x, y, z] = trace.terminalPoint;
  const [dx, dy, dz] = trace.terminalDirection;
  if (!(dz > 0)) return null;
  const shape = state.lens.imageSurface;
  if (shape) return landImageSurfaceSkew(shape, x, y, dx / dz, dy / dz, z, geometry.imagePlaneZ);
  const point = skewImagePlaneIntercept(x, y, dx / dz, dy / dz, z, geometry.imagePlaneZ, shape);
  return point && [point.x, point.y, geometry.imagePlaneZ];
}

function designFieldReference(
  request: AnalysisRequest,
  launch: AimedPupilLaunch,
  geometry: OffAxisFieldGeometry,
  fields: FieldGeometryState,
  beam: DesignBeam,
): DesignFieldReference | null {
  const state = request.preparedGeometry;
  if (!(beam.blockedRadius > 0)) return designChiefReference(state, launch, geometry, beam.path);
  const pair = annularFieldReference(
    state,
    {
      fieldAngleDeg: geometry.fieldAngleDeg,
      geometry: fields,
      stopSemiDiameterMm: request.aperture.stopSemiDiameterMm,
    },
    beam.path ?? undefined,
  );
  if (!pair?.whole || !pair.direction) return null;
  // The pair's height uses the Stage 1 landings. The sphere needs the mean in physical space.
  const upper = beam.path ? pair.rays[0].terminalPoint : sequentialAnnularLanding(state, geometry, pair.rays[0]);
  const lower = beam.path ? pair.rays[1].terminalPoint : sequentialAnnularLanding(state, geometry, pair.rays[1]);
  return (
    upper && lower && { center: scale(add(upper, lower), 0.5), direction: pair.direction, heightMm: pair.heightMm }
  );
}

/** Rimmer's sphere passes through the reference line's intersection with the shared exit-pupil plane. */
function designReferenceSphere(
  state: PreparedGeometry,
  { center, direction }: DesignFieldReference,
  xpZ: number | null,
): ReferenceSphere | null {
  if (xpZ === null || direction[2] === 0) return null;
  const shape = state.lens.imageSurface;
  const frame =
    shape &&
    imageSurfaceLocalFrame({
      point: center,
      normal: shape.normalAt(center[0], center[1]),
      label: state.imagePlane.label,
    });
  if (shape && !frame) return null;
  const tangentFrame = frame && { t1: frame.ex, t2: frame.ey };
  if (!Number.isFinite(xpZ)) return { center, radius: Infinity, towardPupil: scale(direction, -1), tangentFrame };
  // Use signed global z to find the pupil side, which is normally +z for a returning beam.
  const distance = (xpZ - center[2]) / direction[2];
  return distance !== 0
    ? { center, radius: Math.abs(distance), towardPupil: scale(direction, Math.sign(distance)), tangentFrame }
    : null;
}

/**
 * The field's reference sphere for a centered, sequential refractive path with a clear stop.
 *
 * The chief ray is the launch's (0, 0) ray traced without aperture checks: it names the image point whether or not a
 * rim vignettes it. The sphere passes through the chief ray's crossing of the exit-pupil plane.
 *
 * @param state - prepared geometry
 * @param launch - the field's aimed pupil launch
 * @param geometry - the field's scalar geometry, for the image vertex
 * @param xpZ - the state's exit pupil z (`exitPupilZ`)
 * @returns the sphere, with a local tangent frame only for a curved image, radius Infinity when telecentric, or null
 *   outside this domain or when the reference is unavailable
 */
export function referenceSphere(
  state: PreparedGeometry,
  launch: AimedPupilLaunch,
  geometry: OffAxisFieldGeometry,
  xpZ: number | null,
): ReferenceSphere | null {
  if (vignettingPath(state) !== "refractive") return null;
  return sequentialReferenceSphere(state, launch, geometry, xpZ);
}

function sequentialReferenceSphere(
  state: PreparedGeometry,
  launch: AimedPupilLaunch,
  geometry: OffAxisFieldGeometry,
  xpZ: number | null,
): ReferenceSphere | null {
  const chief = launch.chief;
  if (chief.status !== "aimed" || xpZ === null) return null;
  const result = uncheckedTrace(state, launch.launchBoundT)(chief);
  const [p, d] = [result.terminalPoint, result.terminalDirection];
  if (result.status === "failed" || !(d[2] > 0)) return null;
  const shape = state.lens.imageSurface;
  if (shape !== null) {
    const center = landImageSurfaceSkew(shape, p[0], p[1], d[0] / d[2], d[1] / d[2], p[2], geometry.imagePlaneZ);
    if (!center) return null;
    const frame = imageSurfaceLocalFrame({
      point: center,
      normal: shape.normalAt(center[0], center[1]),
      label: state.imagePlane.label,
    });
    if (!frame) return null;
    // Projected solid angle in this tangent frame is irradiance per area of the curved sensor element.
    const tangentFrame = { t1: frame.ex, t2: frame.ey };
    if (!isFinite(xpZ)) return { center, radius: Infinity, towardPupil: [-d[0], -d[1], -d[2]], tangentFrame };
    const toPupil = (xpZ - p[2]) / d[2];
    const offset: Vec3 = [p[0] + d[0] * toPupil - center[0], p[1] + d[1] * toPupil - center[1], xpZ - center[2]];
    const radius = Math.hypot(...offset);
    if (!(radius > 0)) return null;
    return { center, radius, towardPupil: [offset[0] / radius, offset[1] / radius, offset[2] / radius], tangentFrame };
  }
  const toImage = (geometry.imagePlaneZ - p[2]) / d[2];
  const center: Vec3 = [p[0] + d[0] * toImage, p[1] + d[1] * toImage, geometry.imagePlaneZ];
  if (!isFinite(xpZ)) return { center, radius: Infinity, towardPupil: [-d[0], -d[1], -d[2]] };
  const toPupil = (xpZ - p[2]) / d[2];
  const pupil: Vec3 = [p[0] + d[0] * toPupil, p[1] + d[1] * toPupil, xpZ];
  const offset: Vec3 = [pupil[0] - center[0], pupil[1] - center[1], pupil[2] - center[2]];
  const radius = Math.hypot(...offset);
  if (!(radius > 0)) return null;
  return { center, radius, towardPupil: [offset[0] / radius, offset[1] / radius, offset[2] / radius] };
}

/** A transmitted ray's referred direction cosines and deviation, or nulls without them. */
function referred(
  sphere: ReferenceSphere | null,
  point: Vec3,
  direction: Vec3,
): Pick<VignettingCellResult, "referredDirectionCosines" | "referredDeviation"> {
  const unit = sphere && referredDirection(sphere, point, direction);
  if (!unit) return { referredDirectionCosines: null, referredDeviation: null };
  const frame = sphere?.tangentFrame ?? null;
  return {
    referredDirectionCosines: frame === null ? [unit[0], unit[1]] : [dot(unit, frame.t1), dot(unit, frame.t2)],
    referredDeviation: Math.hypot(unit[0] - direction[0], unit[1] - direction[1], unit[2] - direction[2]),
  };
}

/**
 * A ray's direction referred to the image point (Rimmer's Eq. 3): the unit vector of the segment between the ray's
 * pupil-side crossing of the reference sphere and the sphere's centre, oriented along the ray. At infinite radius this
 * is the ray's own direction. The pupil side can lie before the image point or, where the exit pupil is beyond the
 * image plane, after it.
 *
 * @param sphere - the field's reference sphere
 * @param point - a point on the ray in image space
 * @param direction - the ray's unit direction in image space
 * @returns the referred unit vector, or null when the ray misses the sphere's pupil side
 */
export function referredDirection(sphere: ReferenceSphere, point: Vec3, direction: Vec3): Vec3 | null {
  if (!isFinite(sphere.radius)) return direction;
  const { center, radius, towardPupil } = sphere;
  const offset: Vec3 = [point[0] - center[0], point[1] - center[1], point[2] - center[2]];
  const b = offset[0] * direction[0] + offset[1] * direction[1] + offset[2] * direction[2];
  const discriminant = b * b - (offset[0] ** 2 + offset[1] ** 2 + offset[2] ** 2 - radius * radius);
  if (!(discriminant >= 0)) return null;
  // Of the two crossings, the one on the exit pupil's hemisphere of the sphere.
  const crossings = [-b - Math.sqrt(discriminant), -b + Math.sqrt(discriminant)].map(
    (t): Vec3 => [offset[0] + direction[0] * t, offset[1] + direction[1] * t, offset[2] + direction[2] * t],
  );
  const side = (crossing: Vec3) =>
    crossing[0] * towardPupil[0] + crossing[1] * towardPupil[1] + crossing[2] * towardPupil[2];
  const crossing = side(crossings[0]) >= side(crossings[1]) ? crossings[0] : crossings[1];
  if (!(side(crossing) > 0)) return null;
  // The segment's direction, oriented with the ray: toward the centre from a crossing before it, away after it.
  const sign = crossing[0] * direction[0] + crossing[1] * direction[1] + crossing[2] * direction[2] > 0 ? 1 : -1;
  return [(sign * crossing[0]) / radius, (sign * crossing[1]) / radius, (sign * crossing[2]) / radius];
}

/** Median of a non-empty list. */
function medianOf(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}
