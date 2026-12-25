/**
 * Current-state optical summary derived from an immutable analysis request.
 */

import { runtimeView } from "../../prescription/runtimeView.js";
import { focusLabelDistanceM } from "../../first-order/format.js";

import { eflAtZoom } from "../../state/stationTables.js";
import { computeCardinalElements } from "./cardinals.js";
import { computeWorkingFNumber } from "./fNumbers.js";
import type { WorkingFNumberResult } from "./fNumbers.js";
import { imageSpaceFNumber, paraxialWorkingFNumber } from "../../first-order/fNumber.js";
import { paraxialFiniteObjectPoint } from "../../field/geometry.js";
import { traceParaxialSurfaces, transferParaxialRay } from "../../math/paraxial.js";
import { isFiniteOnlyFocus, isInfinityFocus } from "../../state/focusDistance.js";
import { farEndEFL, foldedBreathingAtState } from "./breathing.js";
import { modeledFiniteHalfField } from "../pupils/finiteObjectField.js";
import type { AnalysisRequest } from "../request.js";
import type { SummaryUnavailableReason } from "../reasons.js";

/**
 * Scalar metrics shown by the Summary analysis tab for one current optical state.
 *
 * Distances are in millimeters unless the property name says meters. Nullable values
 * indicate unavailable or non-finite optics results rather than zero-valued measurements.
 */
export interface OpticalSummaryMetrics {
  currentEFLMm: number | null;
  infinityEFLMm: number | null;
  /** Row-0 EFL at the current zoom, present for finite-only lenses. */
  farEndEFLMm?: number | null;
  /** Signed transverse magnification at the modeled object distance, present for finite-only lenses. */
  paraxialMagnification?: number | null;
  breathingPercent: number | null;
  breathingUnavailableReason?: Extract<SummaryUnavailableReason, "breathing-folded-path">;
  /** OpticStudio's image-space F/#: EFL / EPD, paraxial, of the current state. */
  imageSpaceFNumber: number | null;
  /** 1 / (2 n′ |u′|) of the paraxial marginal ray at the current object distance; null on a folded path. */
  paraxialWorkingFNumber: number | null;
  /** 1 / (2 n′ sin θ′) of the real marginal ray through the stop rim, or the state that ray is in. */
  workingFNumber:
    | WorkingFNumberResult
    | { status: "unavailable"; reason: Extract<SummaryUnavailableReason, "finite-launch-not-modelled"> };
  entrancePupilDiameterMm: number | null;
  physicalStopDiameterMm: number | null;
  halfFieldDeg: number | null;
  fullFieldDeg: number | null;
  /** The focus label distance in metres (object to image); null at infinity or when none is defined. */
  focusDistanceM: number | null;
  zoomT: number;
  focusT: number;
  aberrationT: number;
  imagePlaneZMm: number | null;
  totalTrackMm: number | null;
  /**
   * Prepared total track / |current EFL|, dimensionless. Sequential track is the axial
   * distance from the first surface vertex to the image plane, including synthetic rear
   * plates at their physical thicknesses and gaps. Null for folded paths, whose prepared
   * track is a Z bounding extent rather than the physical front-to-image length.
   */
  telephotoRatio: number | null;
  /** Authored lens surfaces; synthetic rear plates are reported separately. */
  surfaceCount: number;
  rearPlateCount: number;
  /** Summed physical thickness of modeled rear plates in mm (0 when none). */
  rearPlateThicknessMm: number;
  /** The plates are a simulated camera stack, not the source's. */
  simulatedSensorStack: boolean;
  opticalPath: "sequential" | "folded";
  cardinalEFLMm: number | null;
  bfdMm: number | null;
  ffdMm: number | null;
  principalHiatusMm: number | null;
}

/**
 * Compute headline current-state optical metrics from prepared engine data.
 *
 * This is intentionally a read-only summary: it does not rebuild the RuntimeLens or
 * change any trace state. The caller supplies aperture and sequential EFL. Folded
 * EFL uses the same prepared-state cardinals as the other first-order metrics.
 *
 * @param request - prepared geometry, current EFL, aperture and optional solved field
 * @returns finite/null summary metrics for the analysis drawer
 */
export function computeOpticalSummary(request: AnalysisRequest): OpticalSummaryMetrics {
  const { preparedGeometry: state, dynamicEFL, fieldGeometry } = request;
  const { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD } = request.aperture;
  const L = runtimeView(state.lens);
  const folded = state.lens.flags.isFoldedOptics;
  const cardinals = computeCardinalElements(request);
  const cardinalEFLMm = finiteOrNull(cardinals?.distances.efl.valueMm);
  const currentEFLMm = folded ? (cardinalEFLMm ?? finiteOrNull(eflAtZoom(state.zoomT, L))) : finiteOrNull(dynamicEFL);
  const totalTrackMm = finiteOrNull(state.totalTrack);
  const telephotoRatio =
    !folded && totalTrackMm !== null && currentEFLMm !== null && Math.abs(currentEFLMm) > 1e-9
      ? finiteOrNull(totalTrackMm / Math.abs(currentEFLMm))
      : null;
  const finiteOnly = isFiniteOnlyFocus(state.lens);
  const foldedBreathing = folded ? foldedBreathingAtState(state, cardinalEFLMm) : null;
  const referenceEFLMm = finiteOrNull(
    foldedBreathing && "referenceEFL" in foldedBreathing
      ? foldedBreathing.referenceEFL
      : finiteOnly
        ? farEndEFL(state)
        : eflAtZoom(state.zoomT, L),
  );
  const breathingPercent = foldedBreathing
    ? "percent" in foldedBreathing
      ? foldedBreathing.percent
      : null
    : currentEFLMm !== null && referenceEFLMm !== null && Math.abs(referenceEFLMm) > 1e-9
      ? (100 * (currentEFLMm - referenceEFLMm)) / referenceEFLMm
      : null;
  const entrancePupilDiameterMm = currentEPSD > 0 ? finiteOrNull(currentEPSD * 2) : null;
  const physicalStopDiameterMm = currentPhysStopSD > 0 ? finiteOrNull(currentPhysStopSD * 2) : null;
  // A folded path's pupil divides the stop by the generalized tracer's near-axis ratio (`entrancePupil`).
  const imageSpace = folded
    ? currentEFLMm !== null && entrancePupilDiameterMm !== null && entrancePupilDiameterMm > 1e-9
      ? Math.abs(currentEFLMm) / entrancePupilDiameterMm
      : null
    : imageSpaceFNumber(state, currentPhysStopSD);
  const halfFieldDeg =
    finiteOnly && !folded ? modeledFiniteHalfField(state) : finiteOrNull(fieldGeometry?.halfFieldDeg);
  const realObject = finiteOnly && !folded && paraxialFiniteObjectPoint(state, 0) !== null;
  const last = state.surfaces.at(-1);
  const focusDistanceM =
    !finiteOnly || realObject
      ? finiteOrNull(focusLabelDistanceM(state.focusT, L, state.zoomT, state.aberrationT))
      : null;
  // At conjugacy, the unit-height parallel basis ray gives the transverse magnification at the image plane.
  const paraxialMagnification =
    realObject && last
      ? finiteOrNull(transferParaxialRay(traceParaxialSurfaces(state.surfaces, 1, 0), state.imgZ - last.z).y)
      : null;

  return {
    currentEFLMm,
    infinityEFLMm: finiteOnly ? null : referenceEFLMm,
    ...(finiteOnly ? { farEndEFLMm: referenceEFLMm, paraxialMagnification } : {}),
    breathingPercent,
    ...(foldedBreathing && "reason" in foldedBreathing ? { breathingUnavailableReason: foldedBreathing.reason } : {}),
    imageSpaceFNumber: imageSpace,
    paraxialWorkingFNumber: paraxialWorkingFNumber(state, currentPhysStopSD),
    workingFNumber:
      folded && !isInfinityFocus(state.lens, state.focusT)
        ? { status: "unavailable", reason: "finite-launch-not-modelled" }
        : computeWorkingFNumber(request),
    entrancePupilDiameterMm,
    physicalStopDiameterMm,
    halfFieldDeg,
    fullFieldDeg: halfFieldDeg === null ? null : halfFieldDeg * 2,
    focusDistanceM,
    zoomT: state.zoomT,
    focusT: state.focusT,
    aberrationT: state.aberrationT,
    imagePlaneZMm: finiteOrNull(state.imgZ),
    totalTrackMm,
    telephotoRatio,
    surfaceCount: L.S.filter((surface) => !surface.synthetic).length,
    rearPlateCount: L.source.rearPlates?.length ?? 0,
    rearPlateThicknessMm: (L.source.rearPlates ?? []).reduce((sum, plate) => sum + plate.thicknessMm, 0),
    simulatedSensorStack: L.sensorStackSimulation !== undefined,
    opticalPath: folded ? "folded" : "sequential",
    cardinalEFLMm,
    bfdMm: finiteOrNull(cardinals?.distances.bfd.valueMm),
    ffdMm: finiteOrNull(cardinals?.distances.ffd.valueMm),
    principalHiatusMm: finiteOrNull(cardinals?.distances.hiatus.valueMm),
  };
}

function finiteOrNull(value: number | null | undefined): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
