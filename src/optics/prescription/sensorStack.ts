/**
 * Sensor-stack simulation — puts a chosen camera stack behind a lens before `buildLens()`.
 *
 * `simulateSensorStack()` takes a canonical lens, possibly composed with a converter, and returns an independent
 * canonical lens whose final air and rear plates are those of the chosen stack. Nothing downstream is
 * simulation-aware: the compiler expands the plates as it expands source-listed ones, so every trace and analysis
 * reads one physical system. The source prescription is never changed.
 *
 * The change is anchored at the last optical surface that stays: the last lens surface, a converter's, or a plate
 * that is not part of the sensor assembly. Everything ahead of it keeps its vertices.
 */

import type { LensMountId } from "../../utils/catalog/lensTaxonomy.js";
import type {
  SensorStackImagePlane,
  SensorStackLayer,
  SensorStackPolicyData,
  SensorStackProfileData,
  SensorStackSimulation,
} from "../../types/sensorStack.js";
import { expandAsphericCoefficients } from "../../types/asphericSchema.js";
import type { LensDataV2Input } from "../../types/lensDataV2.js";
import { conicPolySag } from "../geometry/surfaceProfile.js";
import type { CanonicalLens, CanonicalRearPlate, CanonicalSurface } from "./canonical.js";
import { canonicalInput } from "./canonicalInput.js";
import { associateCanonical } from "./identity.js";
import { rearPlateSurfaceLabels } from "./teleconverterCompatibility.js";

/** Smallest air accepted between the last kept surface, over its whole aperture, and the first layer. */
export const MIN_SENSOR_STACK_CLEARANCE_MM = 0.1;

/** Paraxial focus shift below which a source-certified conjugate still holds, in mm. */
const CONJUGATE_TOLERANCE_MM = 1e-6;

/** Heights sampled across the last surface's aperture to find its rearmost point. */
const SAG_SAMPLES = 32;

/** Why a lens cannot carry a simulated stack. The interface words each one. */
export type SensorStackRefusal =
  | "unreviewed"
  | "unresolved"
  | "no-sensor"
  | "folded"
  | "perspective-control"
  | "curved-image"
  | "scheduled-plate-gap"
  | "plate-ahead-of-converter"
  | "finite-focus"
  | "already-simulated"
  | "clearance";

export interface SensorStackRequest {
  /** Explicit comparison of glass alone, independent of camera compatibility. */
  glassOnly?: boolean;
  profileId: string;
  profile: SensorStackProfileData;
  mountId: LensMountId | null;
  /** `fixed` keeps the physical image plane; `refocused` moves it to hold the source's paraxial focus. */
  imagePlane: SensorStackImagePlane;
}

export type SensorStackSimulationResult =
  | {
      ok: true;
      lens: CanonicalLens;
      simulation: SensorStackSimulation;
      /** The chosen stack is optically the source's own, so `lens` is the source prescription itself. */
      identical: boolean;
    }
  | { ok: false; reason: SensorStackRefusal };

type SimulatedSource = SensorStackSimulation["sourceState"];

/**
 * Decide from the prescription alone whether a stack can be simulated behind it.
 *
 * @param input - authored or canonical lens, possibly composed with a converter
 * @param glassOnly - compare glass without assuming a compatible camera
 * @returns how the source space is read, or the first refusal
 */
export function sensorStackEligibility(
  input: LensDataV2Input | CanonicalLens,
  glassOnly = false,
): { ok: true; sourceState: SimulatedSource } | { ok: false; reason: SensorStackRefusal } {
  const { prescription: lens, sensorStackSimulation, attachedTeleconverter } = canonicalInput(input);
  const refuse = (reason: SensorStackRefusal) => ({ ok: false as const, reason });
  if (sensorStackSimulation) return refuse("already-simulated");
  const folded =
    lens.opticalPath !== undefined ||
    lens.surfaces.some((surface) => surface.interaction !== undefined && surface.interaction.type !== "refract");
  if (folded) return refuse("folded");
  if (lens.perspectiveControl !== undefined) return refuse("perspective-control");
  const policy = lens.sensorStack;
  if (!policy) return refuse("unreviewed");
  if (policy.source === "unresolved") return refuse("unresolved");
  if (policy.source === "none" && !(glassOnly && policy.comparisonAir && !attachedTeleconverter))
    return refuse("no-sensor");
  if (lens.imageSurface !== undefined) return refuse("curved-image");
  if ((attachedTeleconverter?.platesAhead ?? 0) > 0) return refuse("plate-ahead-of-converter");
  const plateCount = lens.rearPlates?.length ?? 0;
  if (plateCount > 0) {
    const lastGap = rearPlateSurfaceLabels(plateCount - 1)[1];
    if (lens.gaps.some((gap) => gap.surface === lastGap)) return refuse("scheduled-plate-gap");
  }
  return { ok: true, sourceState: policy.source === "none" ? "air" : policy.source };
}

/** Physical length of a run of layers and the air behind each, in mm. */
const physicalSpan = (layers: readonly Pick<SensorStackLayer, "thicknessMm" | "gapAfterMm">[]) =>
  layers.reduce((sum, layer) => sum + layer.thicknessMm + layer.gapAfterMm, 0);

/** How far a run of plates pushes the paraxial image back: Σ t·(1 − 1/n), in mm. */
export const paraxialPlateShiftMm = (layers: readonly Pick<SensorStackLayer, "thicknessMm" | "nd">[]) =>
  layers.reduce((sum, layer) => sum + layer.thicknessMm * (1 - 1 / layer.nd), 0);

const glassThickness = (layers: readonly Pick<SensorStackLayer, "thicknessMm">[]) =>
  layers.reduce((sum, layer) => sum + layer.thicknessMm, 0);

/** Whether the chosen layers are the source's own plates, field for field. */
function sameOptics(plates: readonly CanonicalRearPlate[], layers: readonly SensorStackLayer[]): boolean {
  return (
    plates.length === layers.length &&
    plates.every((plate, index) => {
      const layer = layers[index];
      return (
        plate.thicknessMm === layer.thicknessMm &&
        plate.nd === layer.nd &&
        plate.vd === layer.vd &&
        plate.glass === layer.glass &&
        plate.gapAfterMm === layer.gapAfterMm &&
        plate.sd === layer.sd &&
        plate.indexReference === "d" &&
        plate.dPgF === layer.dPgF &&
        plate.nC === undefined &&
        plate.nF === undefined &&
        plate.ng === undefined
      );
    })
  );
}

/** How far a surface, or a mask in the air behind it, reaches past its vertex toward the image, in mm. */
function rearReachMm(surface: CanonicalSurface): number {
  let reach = Math.max(0, surface.airAperture?.offsetMm ?? 0);
  if (surface.sd === undefined) return reach;
  const radius = surface.R === "flat" ? Infinity : surface.R;
  const asphere = surface.asphere ? expandAsphericCoefficients(surface.asphere) : undefined;
  for (let i = 1; i <= SAG_SAMPLES; i++) {
    const sag = conicPolySag((surface.sd * i) / SAG_SAMPLES, radius, asphere);
    if (Number.isFinite(sag)) reach = Math.max(reach, sag);
  }
  return reach;
}

/** Add a constant to every number of a thickness table. */
function shifted<T>(value: T, by: number): T {
  if (typeof value === "number") return (value + by) as T;
  return (Array.isArray(value) ? value.map((entry) => shifted(entry, by)) : value) as T;
}

function collectNumbers(value: unknown, into: number[]): number[] {
  if (typeof value === "number") into.push(value);
  else if (Array.isArray(value)) for (const entry of value) collectNumbers(entry, into);
  return into;
}

/**
 * Place a camera stack behind a lens.
 *
 * With `source: "assembly"` the source's trailing assembly is taken out first and its physical length joins the free
 * space; with `source: "air"` the free space is the last gap. The stack and its final air then stand against the image
 * plane, and what is left is the air ahead of it. A `refocused` plane moves by the difference of the plates' paraxial
 * shifts instead, which holds Σ(gap + t/n). A source that already counts its glass as air has no recorded physical
 * plane, so it is always placed that way.
 *
 * Thicknesses interpolate linearly between table entries in focus, zoom and aberration control, so checking the
 * clearance at every entry covers every intermediate state. A stack that does not fit is refused, never squeezed.
 *
 * Source-certified conjugates survive only where paraxial focus does. Distances counted from the image plane follow a
 * plane that moved, as they do behind a converter.
 *
 * @param input - authored or canonical lens, possibly composed with a converter
 * @param request - the stack and how to hold the image plane
 * @returns the simulated canonical lens and what was done, or the first refusal
 */
export function simulateSensorStack(
  input: LensDataV2Input | CanonicalLens,
  request: SensorStackRequest,
): SensorStackSimulationResult {
  const eligibility = sensorStackEligibility(input, request.glassOnly === true && request.mountId === null);
  if (!eligibility.ok) return eligibility;
  const { sourceState } = eligibility;
  const source = canonicalInput(input);
  const { profile } = request;
  const plates = source.prescription.rearPlates ?? [];
  const replacedCount = sourceState === "assembly" ? (source.prescription.sensorStack as { plates: number }).plates : 0;
  const keptCount = plates.length - replacedCount;
  const replaced = plates.slice(keptCount);

  const opticalShift = paraxialPlateShiftMm(profile.layers) - paraxialPlateShiftMm(replaced);
  const imagePlane: SensorStackImagePlane = sourceState === "airEquivalent" ? "refocused" : request.imagePlane;
  const imagePlaneShiftMm = imagePlane === "refocused" ? opticalShift : 0;
  const focusShiftMm = opticalShift - imagePlaneShiftMm;
  const anchorShift = physicalSpan(replaced) + imagePlaneShiftMm - physicalSpan(profile.layers);
  const report = (frontGapMm: number, droppedConjugates: boolean): SensorStackSimulation => ({
    profileId: request.profileId,
    profile,
    mountId: request.mountId,
    sourceName: source.prescription.name,
    sourceState,
    imagePlane,
    sourceLastGapMm: source.prescription.surfaces.at(-1)!.d,
    sourceGlassMm: glassThickness(replaced),
    glassMm: glassThickness(profile.layers),
    frontGapMm,
    focusShiftMm,
    imagePlaneShiftMm,
    droppedConjugates,
  });

  const lastSurface = source.prescription.surfaces[source.prescription.surfaces.length - 1];
  const keptPlate = keptCount > 0 ? plates[keptCount - 1] : undefined;
  const sourceFrontGap = keptPlate ? keptPlate.gapAfterMm : lastSurface.d;
  if (sameOptics(replaced, profile.layers)) {
    return { ok: true, lens: source.prescription, simulation: report(sourceFrontGap, false), identical: true };
  }

  const losesFocus = Math.abs(focusShiftMm) > CONJUGATE_TOLERANCE_MM;
  /* A finite-only lens is authored as focused distances, which a defocused image plane contradicts. */
  if (losesFocus && source.prescription.focus.range) return { ok: false, reason: "finite-focus" };

  const result = structuredClone(source);
  const lens = result.prescription;
  const anchor = lens.surfaces[lens.surfaces.length - 1];
  const frontGaps = [sourceFrontGap];
  if (keptPlate) {
    lens.rearPlates![keptCount - 1].gapAfterMm += anchorShift;
  } else {
    anchor.d += anchorShift;
    for (const gap of [...lens.gaps, ...(lens.aberrationControl?.gaps ?? [])]) {
      if (gap.surface !== anchor.label) continue;
      collectNumbers(gap.values, frontGaps);
      gap.values = shifted(gap.values as unknown, anchorShift) as never;
    }
  }
  const reach = keptPlate ? 0 : rearReachMm(anchor);
  if (Math.min(...frontGaps) + anchorShift - reach < MIN_SENSOR_STACK_CLEARANCE_MM) {
    return { ok: false, reason: "clearance" };
  }

  lens.key = `${lens.key}-s-${request.profileId}${imagePlane === "refocused" && sourceState !== "airEquivalent" ? "-rf" : ""}`;
  /* Titles, comparison columns and exports read the name, so a simulated result can never pass for the source's. */
  lens.name = `${lens.name} (simulated: ${profile.name})`;
  lens.rearPlates = [
    ...(lens.rearPlates ?? []).slice(0, keptCount),
    ...profile.layers.map(({ role, ...optics }, index) => ({
      label: `Simulated layer ${index + 1}`,
      ...optics,
      indexReference: "d" as const,
      source: profile.sources[0],
      identity: {
        role,
        owner: "camera" as const,
        basis: "stated" as const,
        evidence: `Simulated camera stack: ${profile.name}`,
      },
    })),
  ];
  lens.sensorStack = { source: "assembly", plates: profile.layers.length } satisfies SensorStackPolicyData;

  const droppedConjugates = losesFocus && (lens.focus.conjugates?.length ?? 0) > 0;
  if (losesFocus) delete lens.focus.conjugates;
  if (imagePlaneShiftMm !== 0) moveImagePlane(lens, imagePlaneShiftMm);

  result.sensorStackSimulation = report(sourceFrontGap + anchorShift, droppedConjugates);
  associateCanonical(lens, result);
  return { ok: true, lens, simulation: result.sensorStackSimulation, identical: false };
}

/** Lengthen every object distance counted from the image plane by the plane's own movement. */
function moveImagePlane(lens: CanonicalLens, shiftMm: number): void {
  const shiftM = shiftMm / 1000;
  const { focus, zoom, catalog } = lens;
  focus.closeFocusM += shiftM;
  if (focus.range?.kind === "finite") focus.range.farFocusM += shiftM;
  for (const station of zoom?.stations ?? []) {
    if (station.closeFocusM !== undefined) station.closeFocusM += shiftM;
    if (station.farFocusM !== undefined) station.farFocusM += shiftM;
  }
  for (const conjugate of focus.conjugates ?? []) {
    if (conjugate.distanceReference === "image-plane") conjugate.objectDistanceMm += shiftMm;
  }
  if (catalog.closeFocusM?.marketing !== undefined) {
    catalog.closeFocusM.marketing = shifted(catalog.closeFocusM.marketing, shiftM);
  }
}
