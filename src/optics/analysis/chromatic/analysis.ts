/**
 * Chromatic analysis helpers — pure longitudinal focus and lateral color sweeps.
 *
 * These helpers keep chromatic analysis out of React rendering. They reuse the
 * same exact chromatic tracing and projection-aware field launch paths as the
 * diagram rays, but return compact data contracts for analysis tabs.
 */

import { annularFieldReference } from "../../field/annularFieldReference.js";
import { annularStopZoneForState } from "../../field/geometry.js";
import {
  assertChromaticAnalysisAvailable,
  AXIAL_CHROMATIC_FIELD,
  chooseFoldedChromaticZone,
  foldedChromaticSpread,
  traceFoldedChromaticFan,
} from "./rayFan.js";
import type { PreparedGeometry } from "../../types.js";

import type {
  ChromaticChannel,
  ChromaticChannelOmission,
  ChromaticRayFanSpread,
  ChromaticZoneSearchEnd,
} from "../../../types/optics.js";
import { computeOffAxisChannelFieldGeometry, traceOffAxisChiefRay } from "../aberration/offAxis.js";
import { prepareAxialZoneLaunch } from "../aberration/shared.js";
import { computeAnalysisFieldGeometryAtState } from "../../state/fieldAdapters.js";
import type { FieldGeometryState } from "../../field/launch.js";
import { thick } from "../../state/layout.js";
import { chromaticMeridionalEndpoint, computeChromaticRayFanSpread } from "../../chromatic/chromaticTrace.js";
import {
  CHROMATIC_ZONE_CHANNELS,
  chromaticRayOmission,
  requestedZoneChannels,
  selectChromaticZone,
} from "../../chromatic/zoneSelection.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../chromatic/channels.js";

import { stopInnerBlockedSemiDiameter } from "../../trace/stopObstruction.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { FULL_FIELD_FRACTIONS, MARGINAL_PUPIL_FRACTIONS } from "../sampling.js";
import type { AnalysisRequest } from "../request.js";

export const DEFAULT_CHROMATIC_ANALYSIS_CHANNELS = CHROMATIC_CHANNEL_ORDER;
export const DEFAULT_LONGITUDINAL_CHROMATIC_FRACTIONS = MARGINAL_PUPIL_FRACTIONS;
export const DEFAULT_LATERAL_COLOR_FIELD_FRACTIONS = FULL_FIELD_FRACTIONS;

export interface ChromaticAnalysisOptions {
  channels?: readonly ChromaticChannel[];
  longitudinalFractions?: readonly number[];
  fieldFractions?: readonly number[];
}

export interface LongitudinalChromaticFocusSample {
  channel: ChromaticChannel;
  /** Global axial coordinate of the crossing. */
  focusZ: number | null;
  /** From the prepared image vertex, positive along the final leg. */
  focusShiftMm: number | null;
  relativeFocusShiftMm: number | null;
  imageHeightMm: number | null;
  relativeImageHeightMm: number | null;
  usable: boolean;
  clipped: boolean;
}

export interface LongitudinalChromaticFocusResult {
  channels: readonly ChromaticChannel[];
  referenceChannel: ChromaticChannel;
  /**
   * Stop fraction the marginal zone was aimed at: the outermost candidate all four traced channels pass, requested or
   * not, else (when none does) the first at least two pass. Requested channels it leaves out are in `omittedChannels`.
   */
  marginalFraction: number;
  imagePlaneZ: number;
  lastSurfaceZ: number;
  longitudinalSpreadMm: number;
  longitudinalSpreadUm: number;
  transverseSpreadMm: number;
  transverseSpreadUm: number;
  spread: ChromaticRayFanSpread;
  samples: LongitudinalChromaticFocusSample[];
  validChannelCount: number;
  /** Requested channels the zone leaves out, each with why; empty unless no candidate passes all four channels. */
  omittedChannels: ChromaticChannelOmission[];
}

export interface LateralColorChannelSample {
  channel: ChromaticChannel;
  imageHeightMm: number | null;
  relativeHeightMm: number | null;
  usable: boolean;
  clipped: boolean;
}

export interface LateralColorFieldSample {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  referenceChannel: ChromaticChannel;
  referenceImageHeightMm: number | null;
  lateralSpreadMm: number | null;
  lateralSpreadUm: number | null;
  samples: LateralColorChannelSample[];
  validChannelCount: number;
  /** Requested channels without a usable reference at this field, each with why. */
  omittedChannels: ChromaticChannelOmission[];
  usable: boolean;
}

export interface LateralColorCurveResult {
  /** Folded and annular curves compare only whole fields. */
  reference?: "annulus-pair" | "folded-chief";
  channels: readonly ChromaticChannel[];
  referenceChannel: ChromaticChannel;
  fieldFractions: readonly number[];
  fields: LateralColorFieldSample[];
  usableFieldCount: number;
  /**
   * Largest spread over the fields that compare every requested channel, or null when none does. A field that loses a
   * channel's reference is left out of the maximum. Ordinary sequential curves retain their historical partial
   * spread; folded and annular curves leave the field blank.
   */
  maxLateralSpreadMm: number | null;
  maxLateralSpreadUm: number | null;
  /** Field fraction of that maximum, or null. */
  maxLateralFieldFraction: number | null;
  imagePlaneZ: number;
  halfFieldDeg: number;
}

export interface ChromaticAnalysisResult {
  longitudinalFocus: LongitudinalChromaticFocusResult | null;
  lateralColor: LateralColorCurveResult | null;
}

function normalizeChannels(channels: readonly ChromaticChannel[] | undefined): ChromaticChannel[] {
  const requested = new Set(channels ?? DEFAULT_CHROMATIC_ANALYSIS_CHANNELS);
  return CHROMATIC_CHANNEL_ORDER.filter((channel) => requested.has(channel));
}

// Unlike rayFan.normalizeSignedFractions, keep positive insertion order (and optional zero) for fallback searches.
function normalizeFractions(
  fractions: readonly number[] | undefined,
  fallback: readonly number[],
  { allowZero }: { allowZero: boolean },
): number[] {
  const values = (fractions ?? fallback)
    .filter((value) => isFinite(value) && (allowZero ? value >= 0 : value > 0))
    .map((value) => Math.max(0, Math.min(1, value)));
  return Array.from(new Set(values));
}

function referenceChannelFor(channels: readonly ChromaticChannel[]): ChromaticChannel {
  return channels.includes("G") ? "G" : (channels[0] ?? "G");
}

function labelForFieldFraction(fieldFraction: number): string {
  const percent = fieldFraction * 100;
  return `${Number(percent.toFixed(percent % 1 === 0 ? 0 : 2))}%`;
}

function span(values: number[]): number | null {
  if (values.length < 2) return null;
  return Math.max(...values) - Math.min(...values);
}

function currentImagePlaneZ(state: PreparedGeometry): number | null {
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const focusT = state.focusT;
  const zoomT = state.zoomT;
  const aberrationT = state.aberrationT;

  if (L.N < 1) return null;
  if (L.isFoldedOptics || L.imageSurface !== null) return isFinite(state.imgZ) ? state.imgZ : null;
  const lastSurfaceZ = zPos[L.N - 1];
  const imagePlaneZ = lastSurfaceZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  return isFinite(imagePlaneZ) ? imagePlaneZ : null;
}

function traceFoldedAxialZones(request: AnalysisRequest, fractions: readonly number[]) {
  return new Map(
    CHROMATIC_ZONE_CHANNELS.map((channel) => [
      channel,
      traceFoldedChromaticFan(request, AXIAL_CHROMATIC_FIELD, fractions, channel),
    ]),
  );
}

/** Keep the nominal marginal zone when it passes. A clipped zone calls for a sweep of the real axial beam. */
function defaultFoldedAnnularAxialZone(request: AnalysisRequest) {
  const nominal = [DEFAULT_LONGITUDINAL_CHROMATIC_FRACTIONS[0]];
  const nominalRays = traceFoldedAxialZones(request, nominal);
  const nominalSelection = chooseFoldedChromaticZone(nominalRays, nominal, true);
  const canSearch = [...nominalRays.values()].every(([ray]) =>
    ray.status === "transmitted" ? ray.focusZ !== null : ray.status === "obstructed" || ray.status === "vignetted",
  );
  if (nominalSelection.zone?.omittedChannels.length === 0 || !canSearch) return nominalSelection;

  // The obstruction at the stop is only a geometric estimate. A shadow or an outer rim elsewhere in the
  // path can move either end of the transmitted interval, so check the full positive radius including its rim.
  const intervalSteps = 400;
  const fractions = Array.from({ length: intervalSteps }, (_, index) => (intervalSteps - index) / intervalSteps);
  const rays = traceFoldedAxialZones(request, fractions);
  const spectra = [...rays.values()];
  const common = fractions.map((_, index) =>
    spectra.every((channel) => channel[index].status === "transmitted" && channel[index].focusZ !== null),
  );
  const start = common.indexOf(true);
  if (start < 0) return { zone: undefined, searchEndedBy: undefined };
  const end = common.indexOf(false, start);
  // Prefer the outermost 5%-spaced zone inside the measured interval, or its outermost sample if it is narrower.
  const zoneStep = intervalSteps / 20;
  const rounded = Math.ceil(start / zoneStep) * zoneStep;
  const selected = rounded < (end < 0 ? fractions.length : end) ? rounded : start;
  const zoneRays = new Map([...rays].map(([channel, samples]) => [channel, [samples[selected]]]));
  return chooseFoldedChromaticZone(zoneRays, [fractions[selected]], true);
}

/**
 * Compute axial chromatic focus from the outermost on-axis marginal zone all four traced channels pass.
 *
 * The result is a LoCA-style real-ray zonal focus summary for the requested channels. Each channel's zone is aimed at
 * the same fraction of the stop radius at that channel's indices. The zone is chosen from R, G, B and V whichever are
 * requested, so toggling channels never moves it. The search moves inward through the fractions, given outermost
 * first, only while another aperture clips a zone, and stops at a zone no ray could be aimed at (`searchEndedBy`).
 * When no candidate passes all four, the first that two pass is used and requested channels left out are named.
 * With no explicit fractions, a folded annulus keeps the nominal marginal zone when it passes and searches the
 * common transmitted interval when it clips.
 *
 * @param request - current geometry, controls and both aperture radii in mm
 * @param options - optional ordered channels and marginal stop fractions
 * @returns marginal focus summary at the chosen zone, or null
 */
export function computeLongitudinalChromaticFocus(
  request: AnalysisRequest,
  options: ChromaticAnalysisOptions = {
    channels: request.channels,
    longitudinalFractions: request.sampling.chromaticLongitudinalFractions,
  },
): LongitudinalChromaticFocusResult | null {
  const { preparedGeometry: state } = request;
  assertChromaticAnalysisAvailable(state);
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  const channels = normalizeChannels(options.channels);
  if (channels.length < 2 || currentEPSD <= 0 || L.N < 1) return null;

  const imagePlaneZ = currentImagePlaneZ(request.preparedGeometry);
  if (imagePlaneZ === null) return null;
  const lastSurfaceZ = zPos[L.N - 1];
  const fractions = normalizeFractions(options.longitudinalFractions, DEFAULT_LONGITUDINAL_CHROMATIC_FRACTIONS, {
    allowZero: false,
  });

  if (L.isFoldedOptics) {
    const { zone, searchEndedBy } =
      options.longitudinalFractions === undefined && stopInnerBlockedSemiDiameter(L) > 0
        ? defaultFoldedAnnularAxialZone(request)
        : chooseFoldedChromaticZone(traceFoldedAxialZones(request, fractions), fractions, true);
    if (!zone) return null;
    const { marginalRays, omittedChannels } = requestedZoneChannels(zone, channels);
    const validChannels = Object.keys(marginalRays) as ChromaticChannel[];
    if (validChannels.length < 2) return null;
    const spread = foldedChromaticSpread(marginalRays);
    return longitudinalResult({
      channels,
      imagePlaneZ,
      lastSurfaceZ,
      spread,
      validChannels,
      omittedChannels,
      marginalFraction: zone.fraction,
      clippedByChannel: Object.fromEntries(channels.map((channel) => [channel, !marginalRays[channel]])),
      searchEndedBy,
      finalLegSign: marginalRays[validChannels[0]]!.finalLegSign,
    });
  }

  // Each wavelength's zone is aimed at the same stop fraction at its own indices, as lens-design programs aim. Every
  // zone channel is traced, requested or not, so the zone is the same whichever channels are shown.
  const zonesByChannel = new Map(
    CHROMATIC_ZONE_CHANNELS.map((channel) => [channel, prepareAxialZoneLaunch(request, fractions, channel)]),
  );
  type MarginalRay = { y: number; u: number; z?: number; reachedImagePlane?: boolean; clipped: boolean };
  const zoneRays = (marginalFraction: number) => {
    const marginalRays: Partial<Record<ChromaticChannel, MarginalRay>> = {};
    const clippedByChannel: Partial<Record<ChromaticChannel, boolean>> = {};
    const omittedChannels: ChromaticChannelOmission[] = [];
    for (const channel of CHROMATIC_ZONE_CHANNELS) {
      const zones = zonesByChannel.get(channel);
      const aimed = zones?.ray(marginalFraction);
      if (!zones || !aimed || aimed.status === "unaimed") {
        omittedChannels.push({ channel, reason: "unaimed" });
        continue;
      }
      const ray = zones.trace.meridional(aimed);
      clippedByChannel[channel] = ray.clipped;
      const omission = chromaticRayOmission(ray);
      if (omission) {
        omittedChannels.push({ channel, reason: omission });
      } else {
        marginalRays[channel] = {
          y: ray.y,
          u: ray.u,
          ...chromaticMeridionalEndpoint(
            L.imageSurface,
            ray.reachedImagePlane,
            imagePlaneZ,
            ray.pts.at(-1)![0],
            lastSurfaceZ,
          ),
          clipped: false,
        };
      }
    }
    return { marginalFraction, marginalRays, clippedByChannel, omittedChannels };
  };
  let searchEndedBy: ChromaticZoneSearchEnd | undefined;
  function* candidates() {
    for (const fraction of fractions) {
      // A later candidate stands in only for vignetting: a zone no ray could be aimed at ends the search.
      for (const channel of CHROMATIC_ZONE_CHANNELS) {
        const aimed = zonesByChannel.get(channel)?.ray(fraction);
        if (aimed?.status === "unaimed") {
          searchEndedBy = { fraction, channel, reason: aimed.reason };
          return;
        }
      }
      yield zoneRays(fraction);
    }
  }
  const chosen = selectChromaticZone(candidates(), CHROMATIC_ZONE_CHANNELS.length);
  const requested = chosen && requestedZoneChannels(chosen, channels);
  if (chosen && requested && Object.keys(requested.marginalRays).length >= 2) {
    const { marginalFraction, clippedByChannel } = chosen;
    const { marginalRays, omittedChannels } = requested;
    const validChannels = Object.keys(marginalRays) as ChromaticChannel[];

    return longitudinalResult({
      channels,
      imagePlaneZ,
      lastSurfaceZ,
      marginalFraction,
      spread: computeChromaticRayFanSpread(marginalRays, imagePlaneZ, lastSurfaceZ, L.imageSurface),
      validChannels,
      omittedChannels,
      clippedByChannel,
      searchEndedBy,
      finalLegSign: 1,
    });
  }

  return null;
}

function longitudinalResult({
  channels,
  imagePlaneZ,
  lastSurfaceZ,
  marginalFraction,
  spread,
  validChannels,
  omittedChannels,
  clippedByChannel,
  searchEndedBy,
  finalLegSign,
}: {
  channels: ChromaticChannel[];
  imagePlaneZ: number;
  lastSurfaceZ: number;
  marginalFraction: number;
  spread: ChromaticRayFanSpread;
  validChannels: ChromaticChannel[];
  omittedChannels: ChromaticChannelOmission[];
  clippedByChannel: Partial<Record<ChromaticChannel, boolean>>;
  searchEndedBy?: ChromaticZoneSearchEnd;
  finalLegSign: number;
}): LongitudinalChromaticFocusResult {
  const referenceChannel = referenceChannelFor(channels);
  const referenceFocusZ = spread.axialIntercepts[referenceChannel] ?? null;
  const referenceImageHeight = spread.imagePlaneHeights[referenceChannel] ?? null;
  const samples = channels.map((channel): LongitudinalChromaticFocusSample => {
    const focusZ = spread.axialIntercepts[channel] ?? null;
    const imageHeightMm = spread.imagePlaneHeights[channel] ?? null;
    return {
      channel,
      focusZ,
      focusShiftMm: focusZ === null ? null : (focusZ - imagePlaneZ) * finalLegSign,
      relativeFocusShiftMm:
        focusZ === null || referenceFocusZ === null ? null : (focusZ - referenceFocusZ) * finalLegSign,
      imageHeightMm,
      relativeImageHeightMm:
        imageHeightMm === null || referenceImageHeight === null ? null : imageHeightMm - referenceImageHeight,
      usable: focusZ !== null,
      clipped: clippedByChannel[channel] ?? true,
    };
  });
  return {
    channels,
    referenceChannel,
    marginalFraction,
    imagePlaneZ,
    lastSurfaceZ,
    longitudinalSpreadMm: spread.axialInterceptSpreadMm,
    longitudinalSpreadUm: spread.axialInterceptSpreadMm * 1000,
    transverseSpreadMm: spread.imagePlaneHeightSpreadMm,
    transverseSpreadUm: spread.imagePlaneHeightSpreadMm * 1000,
    spread: {
      ...spread,
      axis: "onAxis",
      fraction: marginalFraction,
      channels: validChannels,
      omittedChannels,
      ...(searchEndedBy ? { searchEndedBy } : {}),
    },
    samples,
    validChannelCount: validChannels.length,
    omittedChannels,
  };
}

function emptyLateralField(
  fieldFraction: number,
  referenceChannel: ChromaticChannel,
  channels: readonly ChromaticChannel[],
): LateralColorFieldSample {
  return {
    fieldFraction,
    label: labelForFieldFraction(fieldFraction),
    fieldAngleDeg: 0,
    referenceChannel,
    referenceImageHeightMm: null,
    lateralSpreadMm: null,
    lateralSpreadUm: null,
    samples: channels.map((channel) => ({
      channel,
      imageHeightMm: null,
      relativeHeightMm: null,
      usable: false,
      clipped: true,
    })),
    validChannelCount: 0,
    omittedChannels: channels.map((channel) => ({ channel, reason: "unaimed" })),
    usable: false,
  };
}

function computeLateralColorField(
  request: AnalysisRequest,
  fieldFraction: number,
  referenceChannel: ChromaticChannel,
  channels: readonly ChromaticChannel[],
  stateGeometry: FieldGeometryState,
): LateralColorFieldSample {
  // Each channel traces its own chief ray, through the stop's centre at that channel; the field angle is shared.
  const geometries = channels.map((channel) =>
    computeOffAxisChannelFieldGeometry(request.preparedGeometry, fieldFraction, channel, stateGeometry),
  );
  const fieldGeometry = geometries.find((geometry) => geometry !== null);
  if (!fieldGeometry) return emptyLateralField(fieldFraction, referenceChannel, channels);

  const omittedChannels: ChromaticChannelOmission[] = [];
  const rawSamples = channels.map((channel, index) => {
    const geometry = geometries[index];
    const chiefRay = geometry ? traceOffAxisChiefRay(request, geometry, channel) : null;
    // No chief solve at this channel's indices is unaimed; a solved chief that does not reach the image is clipped.
    if (chiefRay === null) omittedChannels.push({ channel, reason: geometry ? "vignetted" : "unaimed" });
    return {
      channel,
      imageHeightMm: chiefRay?.imagePoint.y ?? null,
      clipped: chiefRay === null,
    };
  });
  const referenceImageHeightMm =
    rawSamples.find((sample) => sample.channel === referenceChannel)?.imageHeightMm ?? null;
  const validHeights = rawSamples
    .map((sample) => sample.imageHeightMm)
    .filter((height): height is number => height !== null);
  const lateralSpreadMm = span(validHeights);

  return {
    fieldFraction,
    label: labelForFieldFraction(fieldFraction),
    fieldAngleDeg: fieldGeometry.fieldAngleDeg,
    referenceChannel,
    referenceImageHeightMm,
    lateralSpreadMm,
    lateralSpreadUm: lateralSpreadMm === null ? null : lateralSpreadMm * 1000,
    samples: rawSamples.map((sample) => ({
      channel: sample.channel,
      imageHeightMm: sample.imageHeightMm,
      relativeHeightMm:
        sample.imageHeightMm === null || referenceImageHeightMm === null
          ? null
          : sample.imageHeightMm - referenceImageHeightMm,
      usable: sample.imageHeightMm !== null,
      clipped: sample.clipped,
    })),
    validChannelCount: validHeights.length,
    omittedChannels,
    usable: lateralSpreadMm !== null,
  };
}

/** Compare whole annulus pairs at a common field, aperture and prepared image plane. */
function computeAnnularLateralField(
  request: AnalysisRequest,
  fieldFraction: number,
  referenceChannel: ChromaticChannel,
  channels: readonly ChromaticChannel[],
  geometry: FieldGeometryState,
): LateralColorFieldSample {
  const fieldAngleDeg = fieldFraction * geometry.halfFieldDeg;
  const omittedChannels: ChromaticChannelOmission[] = [];
  const heights = new Map<ChromaticChannel, number>();
  for (const channel of channels) {
    const reference = annularFieldReference(request.preparedGeometry, {
      channel,
      fieldAngleDeg,
      geometry,
      stopSemiDiameterMm: request.aperture.stopSemiDiameterMm,
    });
    if (reference?.whole) heights.set(channel, reference.heightMm);
    else omittedChannels.push({ channel, reason: reference ? "vignetted" : "untraced" });
  }
  if (omittedChannels.length) {
    return { ...emptyLateralField(fieldFraction, referenceChannel, channels), fieldAngleDeg, omittedChannels };
  }
  const referenceImageHeightMm = heights.get(referenceChannel)!;
  const lateralSpreadMm = span([...heights.values()])!;
  return {
    fieldFraction,
    fieldAngleDeg,
    label: labelForFieldFraction(fieldFraction),
    referenceChannel,
    referenceImageHeightMm,
    lateralSpreadMm,
    lateralSpreadUm: lateralSpreadMm * 1000,
    samples: channels.map((channel) => ({
      channel,
      imageHeightMm: heights.get(channel)!,
      relativeHeightMm: heights.get(channel)! - referenceImageHeightMm,
      usable: true,
      clipped: false,
    })),
    validChannelCount: heights.size,
    omittedChannels,
    usable: true,
  };
}

/**
 * Compute lateral color from the spectral spread of chief-ray or whole annulus-pair image heights.
 *
 * Lateral color is evaluated independently from the axial LoCA ray. It measures
 * chromatic magnification change on the image surface rather than focus shift.
 *
 * @param request - current geometry, apertures and optional solved field geometry
 * @param options - optional channels and field fractions
 * @returns chief-ray color curve, or null when no field is usable
 */
export function computeLateralColorCurve(
  request: AnalysisRequest,
  options: ChromaticAnalysisOptions = {
    channels: request.channels,
    fieldFractions: request.sampling.chromaticLateralFieldFractions ?? request.sampling.fieldCurvatureFieldFractions,
  },
): LateralColorCurveResult | null {
  const { preparedGeometry: state } = request;
  assertChromaticAnalysisAvailable(state);
  const { focusT, zoomT, aberrationT } = state;
  const L = runtimeView(state.lens);

  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  const fieldGeometry = request.fieldGeometry ?? undefined;
  const channels = normalizeChannels(options.channels);
  if (channels.length < 2 || currentEPSD <= 0 || L.N < 1) return null;

  const imagePlaneZ = currentImagePlaneZ(request.preparedGeometry);
  if (imagePlaneZ === null) return null;

  const stateGeometry = fieldGeometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const referenceChannel = referenceChannelFor(channels);
  const fieldFractions = normalizeFractions(options.fieldFractions, DEFAULT_LATERAL_COLOR_FIELD_FRACTIONS, {
    allowZero: true,
  });
  const annular = (L.isFoldedOptics || (L.S[L.stopIdx]?.innerSd ?? 0) > 0) && annularStopZoneForState(state) !== null;
  const fields = fieldFractions.map((fieldFraction) => {
    if (annular) return computeAnnularLateralField(request, fieldFraction, referenceChannel, channels, stateGeometry);
    const field = computeLateralColorField(request, fieldFraction, referenceChannel, channels, stateGeometry);
    if (!L.isFoldedOptics || field.omittedChannels.length === 0) return field;
    return {
      ...emptyLateralField(fieldFraction, referenceChannel, channels),
      fieldAngleDeg: field.fieldAngleDeg,
      omittedChannels: field.omittedChannels,
    };
  });
  const usableFields = fields.filter((field) => field.usable && field.lateralSpreadMm !== null);
  if (usableFields.length === 0 && !annular && !L.isFoldedOptics) return null;

  // The headline compares every channel: a field that loses a channel's chief ray is named beside it instead.
  const completeFields = usableFields.filter((field) => field.omittedChannels.length === 0);
  const maxField =
    completeFields.length === 0
      ? null
      : completeFields.reduce((best, field) =>
          (field.lateralSpreadMm ?? 0) > (best.lateralSpreadMm ?? 0) ? field : best,
        );
  const maxLateralSpreadMm = maxField?.lateralSpreadMm ?? null;

  return {
    ...(annular
      ? { reference: "annulus-pair" as const }
      : L.isFoldedOptics
        ? { reference: "folded-chief" as const }
        : {}),
    channels,
    referenceChannel,
    fieldFractions,
    fields,
    usableFieldCount: usableFields.length,
    maxLateralSpreadMm,
    maxLateralSpreadUm: maxLateralSpreadMm === null ? null : maxLateralSpreadMm * 1000,
    maxLateralFieldFraction: maxField?.fieldFraction ?? null,
    imagePlaneZ,
    halfFieldDeg: stateGeometry.halfFieldDeg,
  };
}

/**
 * Compute both chromatic summaries using the same request and channel sampling.
 *
 * @param request - geometry, apertures, field geometry and ordered chromatic sampling
 * @param options - optional explicit channels and marginal/field fractions
 * @returns longitudinal focus and lateral color, independently nullable
 */
export function computeChromaticAnalysis(
  request: AnalysisRequest,
  options: ChromaticAnalysisOptions = {
    channels: request.channels,
    longitudinalFractions: request.sampling.chromaticLongitudinalFractions,
    fieldFractions: request.sampling.chromaticLateralFieldFractions ?? request.sampling.fieldCurvatureFieldFractions,
  },
): ChromaticAnalysisResult {
  return {
    longitudinalFocus: computeLongitudinalChromaticFocus(request, options),
    lateralColor: computeLateralColorCurve(request, options),
  };
}
