/**
 * Chromatic ray fans — request-facing ray-trace summaries at the outermost fraction all four channels pass.
 */

import {
  AnalysisSectionUnavailableError,
  analysisSectionAvailability,
  assertFiniteFocusAnalysisAvailable,
} from "../analysisMovementSupport.js";
import type { ImageSurfaceShape, PreparedGeometry } from "../../types.js";

import { runtimeView } from "../../prescription/runtimeView.js";
import { chromaticMeridionalEndpoint, computeChromaticRayFanSpread } from "../../chromatic/chromaticTrace.js";
import {
  CHROMATIC_ZONE_CHANNELS,
  chromaticRayOmission,
  requestedZoneChannels,
  selectChromaticZone,
} from "../../chromatic/zoneSelection.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../chromatic/channels.js";
import { computeOffAxisFieldGeometry, traceOffAxisChiefRay } from "../aberration/offAxis.js";
import { prepareAxialZoneLaunch } from "../aberration/shared.js";
import { prepareAimedPupilHitTrace, prepareAimedPupilLaunch, prepareAimedPupilTrace } from "../pupils/aimedPupil.js";
import type {
  AimedPupilFieldGeometry,
  AimedPupilLaunch,
  AimedPupilTrace,
  AimedPupilUnaimedReason,
} from "../pupils/aimedPupil.js";
import { thick } from "../../state/layout.js";
import { channelTraceOptions } from "../../field/chiefRaySolve.js";
import { foldedDesignPathForState } from "../../field/geometry.js";
import { foldedImageLanding } from "../../trace/foldedImageLanding.js";
import type {
  ChromaticChannel,
  ChromaticChannelOmission,
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
  ChromaticZoneSearchEnd,
} from "../../../types/optics.js";
import { MARGINAL_PUPIL_FRACTIONS } from "../sampling.js";
import type { AnalysisRequest } from "../request.js";

const DEFAULT_ON_AXIS_FRACTIONS = MARGINAL_PUPIL_FRACTIONS;
// Unlike the endpoint-inclusive orthogonal fan, this sparse fan omits the chief and pupil rims.
const DEFAULT_OFF_AXIS_FRACTIONS = [0.75, 0.5, 0.25, -0.75, -0.5, -0.25] as const;

export interface ChromaticRayFanAnalysisOptions {
  channels?: readonly ChromaticChannel[];
  onAxisFractions?: readonly number[];
  offAxisFractions?: readonly number[];
  offAxisFieldFraction?: number;
}

export interface ChromaticRayFanAnalysis {
  channels: readonly ChromaticChannel[];
  spreads: ChromaticRayFanSpreadByAxis;
  /** The unaimed ray that ended each fan's search before any fraction passed every channel, or null. */
  searchEnds: { onAxis: ChromaticZoneSearchEnd | null; offAxis: ChromaticZoneSearchEnd | null };
  offAxisFieldAngleDeg: number;
  /** Folded fan datum at the reference wavelength, in the sample coordinates. Null if the reference does not land. */
  offAxisReferenceHeightMm?: number | null;
  onAxisAttemptedRayCount: number;
  offAxisAttemptedRayCount: number;
  /** Attempted rays no launch could be aimed at the stop for, on either axis. */
  unaimedRayCount: number;
  /** Attempted rays a rim ahead of the stop blocked before they reached their stop position, on either axis. */
  blockedRayCount: number;
  /** Complete signed pupil sweep on generalized paths, with explicit breaks wherever a ray is lost. */
  samples?: { onAxis: ChromaticRayFanSample[]; offAxis: ChromaticRayFanSample[] };
}

export interface ChromaticRayFanSample {
  channel: ChromaticChannel;
  fraction: number;
  status: "transmitted" | "obstructed" | "off-path" | "vignetted" | "failed" | "unaimed";
  imageHeightMm: number | null;
}

type FoldedChromaticRay = ChromaticRayFanSample & {
  focusZ: number | null;
  finalLegSign: number;
  blocked: boolean;
  unaimedReason?: AimedPupilUnaimedReason;
};

export function assertChromaticAnalysisAvailable(state: PreparedGeometry): void {
  assertFiniteFocusAnalysisAvailable("chromatic", state.lens);
  if (state.traceGeometry.traversal.kind !== "generalized") return;
  const availability = analysisSectionAvailability("chromatic", null, state.lens);
  if (!availability.available) throw new AnalysisSectionUnavailableError("chromatic", availability.reason!);
}

export const AXIAL_CHROMATIC_FIELD = { uField: 0, yChief: 0 };

/**
 * Aim a shared stop grid at one wavelength and keep only physical design-path landings.
 * @param request - prepared geometry and active aperture
 * @param field - launch geometry for this meridian
 * @param fractions - signed fractions of the active stop radius, in caller order
 * @param channel - spectral indices used for both aiming and tracing
 * @returns one classified ray per fraction, with its landing and axial crossing in mm when available
 */
export function traceFoldedChromaticFan(
  request: AnalysisRequest,
  field: AimedPupilFieldGeometry,
  fractions: readonly number[],
  channel: ChromaticChannel,
): FoldedChromaticRay[] {
  const state = request.preparedGeometry;
  const launch = prepareAimedPupilLaunch(
    request,
    fractions.map((yFraction) => ({ xFraction: 0, yFraction })),
    field,
    channel,
  );
  const path = foldedDesignPathForState(state, channelTraceOptions(state, channel));
  const trace = launch && path ? prepareAimedPupilHitTrace(state, launch, channel) : null;
  return fractions.map((fraction, i) => {
    const aimed = launch?.rays[i];
    const blocked = aimed?.status === "blocked";
    const missing = { channel, fraction, imageHeightMm: null, focusZ: null, finalLegSign: 0, blocked };
    if (!aimed || aimed.status === "unaimed") {
      return { ...missing, status: "unaimed", unaimedReason: aimed?.reason };
    }
    if (!trace || !path) return { ...missing, status: "failed" };
    const ray = trace(aimed);
    const classification = path.classify(ray);
    if (classification !== "transmitted") {
      return { ...missing, status: classification === "stray-path" ? "off-path" : classification };
    }
    const landing = foldedImageLanding(state.traceGeometry, ray);
    if (!landing) return { ...missing, status: "failed" };
    const [, y, z] = ray.terminalPoint;
    const [, dy, dz] = ray.terminalDirection;
    const u = dy / dz;
    return {
      channel,
      fraction,
      status: "transmitted",
      imageHeightMm: landing.y,
      focusZ: Math.abs(u) > 1e-15 ? z - y / u : null,
      finalLegSign: Math.sign(dz),
      blocked,
    };
  });
}

/** Reduce the selected stop zone, preserving the actual landing and global axial intercept of each channel. */
export function foldedChromaticSpread(
  rays: Partial<Record<ChromaticChannel, FoldedChromaticRay>>,
): ChromaticRayFanSpread {
  const axialIntercepts: Partial<Record<ChromaticChannel, number>> = {};
  const imagePlaneHeights: Partial<Record<ChromaticChannel, number>> = {};
  for (const channel of CHROMATIC_CHANNEL_ORDER) {
    const ray = rays[channel];
    if (ray?.focusZ != null) axialIntercepts[channel] = ray.focusZ;
    if (ray?.imageHeightMm != null) imagePlaneHeights[channel] = ray.imageHeightMm;
  }
  const span = (values: number[]) => (values.length < 2 ? 0 : Math.max(...values) - Math.min(...values));
  return {
    axialIntercepts,
    imagePlaneHeights,
    axialInterceptSpreadMm: span(Object.values(axialIntercepts)),
    imagePlaneHeightSpreadMm: span(Object.values(imagePlaneHeights)),
  };
}

/**
 * The same all-channel zone search feeds folded fan summaries and axial focus.
 * @param raysByChannel - design-path classifications in candidate order for each wavelength
 * @param fractions - signed fractions of the stop radius, in summary search order
 * @param requireFocus - require an axial crossing as well as an image landing
 * @returns the selected zone and the first aiming failure that ended the search, if present
 */
export function chooseFoldedChromaticZone(
  raysByChannel: ReadonlyMap<ChromaticChannel, readonly FoldedChromaticRay[]>,
  fractions: readonly number[],
  requireFocus: boolean,
) {
  let searchEndedBy: ChromaticZoneSearchEnd | undefined;
  function* candidates() {
    for (const [i, fraction] of fractions.entries()) {
      const marginalRays: Partial<Record<ChromaticChannel, FoldedChromaticRay>> = {};
      const omittedChannels: ChromaticChannelOmission[] = [];
      for (const channel of CHROMATIC_ZONE_CHANNELS) {
        const ray = raysByChannel.get(channel)?.[i];
        if (ray?.status === "unaimed") {
          if (ray.unaimedReason) searchEndedBy = { fraction, channel, reason: ray.unaimedReason };
          return;
        }
        if (ray?.status === "failed" || ray?.status === "off-path") return;
        if (ray?.status !== "transmitted") {
          omittedChannels.push({ channel, reason: ray ? "vignetted" : "untraced" });
        } else if (requireFocus && ray.focusZ === null) {
          omittedChannels.push({ channel, reason: "no-axis-crossing" });
        } else {
          marginalRays[channel] = ray;
        }
      }
      yield { fraction, marginalRays, omittedChannels };
      if (omittedChannels.some(({ reason }) => reason !== "vignetted")) return;
    }
  }
  const zone = selectChromaticZone(candidates(), CHROMATIC_ZONE_CHANNELS.length);
  return { zone, searchEndedBy };
}

function normalizeChannels(channels: readonly ChromaticChannel[] | undefined): ChromaticChannel[] {
  const requested = new Set(channels ?? CHROMATIC_CHANNEL_ORDER);
  return CHROMATIC_CHANNEL_ORDER.filter((channel) => requested.has(channel));
}

// Unlike chromatic/analysis.normalizeFractions, omit near-zero rays and sort by magnitude, positive side first.
function normalizeSignedFractions(fractions: readonly number[] | undefined, fallback: readonly number[]): number[] {
  const values = (fractions ?? fallback)
    .filter((fraction) => isFinite(fraction) && Math.abs(fraction) > 1e-9)
    .map((fraction) => Math.max(-1, Math.min(1, fraction)));
  return Array.from(new Set(values)).sort((a, b) => {
    const absDelta = Math.abs(b) - Math.abs(a);
    return Math.abs(absDelta) > 1e-12 ? absDelta : b - a;
  });
}

function currentImagePlaneZ(state: PreparedGeometry): number | null {
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const focusT = state.focusT;
  const zoomT = state.zoomT;
  const aberrationT = state.aberrationT;

  if (L.N < 1) return null;
  if (L.imageSurface !== null) return isFinite(state.imgZ) ? state.imgZ : null;
  const imagePlaneZ = zPos[L.N - 1] + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  return isFinite(imagePlaneZ) ? imagePlaneZ : null;
}

interface FanRay {
  y: number;
  u: number;
  z?: number;
  reachedImagePlane?: boolean;
  clipped: boolean;
  unaimed: boolean;
  /** Why no ray could be aimed; null for an aimed ray, or when the channel has no launch at all. */
  unaimedReason: AimedPupilUnaimedReason | null;
  blocked: boolean;
}

/** Each channel's fan is aimed at the same stop fractions at that channel's indices. */
function aimedFanTracer(
  launches: ReadonlyMap<ChromaticChannel, { launch: AimedPupilLaunch; trace: AimedPupilTrace } | null>,
  fractions: readonly number[],
  toFanRay: (
    trace: AimedPupilTrace,
    ray: Parameters<AimedPupilTrace["skew"]>[0],
  ) => Omit<FanRay, "unaimed" | "unaimedReason" | "blocked">,
): (fraction: number, channel: ChromaticChannel) => FanRay {
  return (fraction, channel) => {
    const aimed = launches.get(channel);
    const ray = aimed?.launch.rays[fractions.indexOf(fraction)];
    if (!aimed || !ray || ray.status === "unaimed") {
      const unaimedReason = ray?.status === "unaimed" ? ray.reason : null;
      return { y: NaN, u: NaN, clipped: true, unaimed: true, unaimedReason, blocked: false };
    }
    return { ...toFanRay(aimed.trace, ray), unaimed: false, unaimedReason: null, blocked: ray.status === "blocked" };
  };
}

function computeSpreadFromFractions(
  fractions: readonly number[],
  channels: readonly ChromaticChannel[],
  imagePlaneZ: number,
  lastSurfaceZ: number,
  axis: "onAxis" | "offAxis",
  trace: (fraction: number, channel: ChromaticChannel) => FanRay,
  imageSurface: ImageSurfaceShape | null,
): {
  spread: ChromaticRayFanSpread | null;
  searchEndedBy: ChromaticZoneSearchEnd | null;
  attemptedRayCount: number;
  unaimedRayCount: number;
  blockedRayCount: number;
} {
  let attemptedRayCount = 0;
  let unaimedRayCount = 0;
  let blockedRayCount = 0;
  let searchEndedBy: ChromaticZoneSearchEnd | null = null;

  type MarginalRays = Partial<
    Record<ChromaticChannel, { y: number; u: number; z?: number; reachedImagePlane?: boolean; clipped: boolean }>
  >;
  function* zones() {
    for (const fraction of fractions) {
      const marginalRays: MarginalRays = {};
      const omittedChannels: ChromaticChannelOmission[] = [];
      // Every zone channel is traced, requested or not, so the fraction is the same whichever channels are shown.
      for (const channel of CHROMATIC_ZONE_CHANNELS) {
        attemptedRayCount++;
        const ray = trace(fraction, channel);
        if (ray.blocked) blockedRayCount++;
        if (ray.unaimed) {
          // As in LoCA, a fraction no ray could be aimed at ends the search; a channel with no launch has no fan.
          unaimedRayCount++;
          if (ray.unaimedReason) searchEndedBy = { fraction, channel, reason: ray.unaimedReason };
          return;
        }
        const omission = chromaticRayOmission(ray);
        if (omission) omittedChannels.push({ channel, reason: omission });
        else
          marginalRays[channel] = {
            y: ray.y,
            u: ray.u,
            z: ray.z,
            clipped: false,
            ...(imageSurface === null ? {} : { reachedImagePlane: ray.reachedImagePlane }),
          };
      }
      yield { fraction, marginalRays, omittedChannels };
    }
  }

  const chosen = selectChromaticZone(zones(), CHROMATIC_ZONE_CHANNELS.length);
  const requested = chosen && requestedZoneChannels(chosen, channels);
  const compared = requested ? (Object.keys(requested.marginalRays) as ChromaticChannel[]) : [];
  const spread: ChromaticRayFanSpread | null =
    chosen && requested && compared.length >= 2
      ? {
          ...computeChromaticRayFanSpread(requested.marginalRays, imagePlaneZ, lastSurfaceZ, imageSurface),
          axis,
          fraction: chosen.fraction,
          channels: compared,
          omittedChannels: requested.omittedChannels,
          ...(searchEndedBy ? { searchEndedBy } : {}),
        }
      : null;
  return { spread, searchEndedBy, attemptedRayCount, unaimedRayCount, blockedRayCount };
}

/** Include interior, centre and marginal rays, so the chart can show both sides of a blocked core. */
function foldedFanFractions(requested: readonly number[] | undefined, candidates: readonly number[]): number[] {
  const signedGrid = Array.from({ length: 41 }, (_, index) => (index - 20) / 20);
  return [
    ...new Set(
      [...signedGrid, ...(requested ?? []), ...candidates]
        .filter(Number.isFinite)
        .map((f) => Math.max(-1, Math.min(1, f))),
    ),
  ];
}

function computeFoldedFanAnalysis(
  request: AnalysisRequest,
  channels: readonly ChromaticChannel[],
  options: ChromaticRayFanAnalysisOptions,
): ChromaticRayFanAnalysis {
  const L = runtimeView(request.preparedGeometry.lens);
  const offAxisFieldFraction = Math.max(0, Math.min(1, options.offAxisFieldFraction ?? L.offAxisFieldFrac));
  const offAxisGeometry = computeOffAxisFieldGeometry(request.preparedGeometry, offAxisFieldFraction);
  const sampleFan = (
    axis: "onAxis" | "offAxis",
    field: AimedPupilFieldGeometry | null,
    fractions: readonly number[] | undefined,
    fallback: readonly number[],
  ) => {
    const candidates = normalizeSignedFractions(fractions, fallback);
    // Retain the summary's zonal sampling while the plotted fan records every point on its grid.
    const grid = foldedFanFractions(fractions, candidates);
    const byChannel = new Map(
      CHROMATIC_ZONE_CHANNELS.map((channel) => [
        channel,
        field ? traceFoldedChromaticFan(request, field, grid, channel) : [],
      ]),
    );
    const selected = new Map(
      [...byChannel].map(([channel, rays]) => [
        channel,
        candidates.flatMap((fraction) => rays[grid.indexOf(fraction)] ?? []),
      ]),
    );
    const { zone: chosen, searchEndedBy } = chooseFoldedChromaticZone(selected, candidates, false);
    const compared = chosen && requestedZoneChannels(chosen, channels);
    const valid = Object.keys(compared?.marginalRays ?? {}) as ChromaticChannel[];
    const spread =
      chosen && compared && valid.length >= 2
        ? {
            ...foldedChromaticSpread(compared.marginalRays),
            axis,
            fraction: chosen.fraction,
            channels: valid,
            omittedChannels: compared.omittedChannels,
            ...(searchEndedBy ? { searchEndedBy } : {}),
          }
        : null;
    const rays = [...byChannel.values()].flat();
    const samples = channels.flatMap((channel) =>
      (byChannel.get(channel) ?? []).map(({ fraction, imageHeightMm, status }) => ({
        channel,
        fraction,
        imageHeightMm,
        status,
      })),
    );
    return { spread, rays, samples, searchEndedBy };
  };
  const onAxis = sampleFan("onAxis", AXIAL_CHROMATIC_FIELD, options.onAxisFractions, DEFAULT_ON_AXIS_FRACTIONS);
  const offAxis = sampleFan("offAxis", offAxisGeometry, options.offAxisFractions, DEFAULT_OFF_AXIS_FRACTIONS);
  const rays = [...onAxis.rays, ...offAxis.rays];
  const referenceChannel = channels.includes("G") ? "G" : channels[0];
  const reference = offAxisGeometry
    ? traceOffAxisChiefRay({ ...request, fieldGeometry: null }, offAxisGeometry, referenceChannel)
    : null;
  return {
    channels,
    spreads: { onAxis: onAxis.spread, offAxis: offAxis.spread },
    searchEnds: { onAxis: onAxis.searchEndedBy ?? null, offAxis: offAxis.searchEndedBy ?? null },
    offAxisFieldAngleDeg: offAxisGeometry?.fieldAngleDeg ?? 0,
    offAxisReferenceHeightMm: reference?.imagePoint.y ?? null,
    onAxisAttemptedRayCount: onAxis.rays.length,
    offAxisAttemptedRayCount: offAxis.rays.length,
    unaimedRayCount: rays.filter((ray) => ray.status === "unaimed").length,
    blockedRayCount: rays.filter((ray) => ray.blocked).length,
    samples: { onAxis: onAxis.samples, offAxis: offAxis.samples },
  };
}

/**
 * Trace axis-split chromatic fans at the outermost fraction all four traced channels pass.
 *
 * Fractions are searched by magnitude, positive side first, over R, G, B and V whichever are requested, and the
 * requested channels' spread is read at the fraction chosen. A fraction an unaimed ray falls on ends the search
 * (`searchEnds`). When no fraction passes all four, a fan falls back to the first that two pass and lists requested
 * channels left out in its spread's `omittedChannels`.
 *
 * @param request - current geometry, apertures and fan sampling; fieldGeometry is intentionally ignored
 * @param options - optional explicit channel, fraction and field-angle controls
 * @returns spreads with ordered channels and counts of every attempted ray
 */
export function computeChromaticRayFanAnalysis(
  request: AnalysisRequest,
  options: ChromaticRayFanAnalysisOptions = {
    channels: request.channels,
    onAxisFractions: request.sampling.chromaticRayTraceOnAxisFractions,
    offAxisFractions: request.sampling.chromaticRayTraceOffAxisFractions,
  },
): ChromaticRayFanAnalysis {
  const { preparedGeometry: state } = request;
  assertChromaticAnalysisAvailable(state);
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  const channels = normalizeChannels(options.channels);
  const empty = {
    channels,
    spreads: { onAxis: null, offAxis: null },
    searchEnds: { onAxis: null, offAxis: null },
    offAxisFieldAngleDeg: 0,
    onAxisAttemptedRayCount: 0,
    offAxisAttemptedRayCount: 0,
    unaimedRayCount: 0,
    blockedRayCount: 0,
  };
  if (channels.length < 2 || currentEPSD <= 0 || L.N < 1) return empty;
  if (L.isFoldedOptics) return computeFoldedFanAnalysis(request, channels, options);

  const imagePlaneZ = currentImagePlaneZ(request.preparedGeometry);
  if (imagePlaneZ === null) return empty;
  const lastSurfaceZ = zPos[L.N - 1];
  const onAxisFractions = normalizeSignedFractions(options.onAxisFractions, DEFAULT_ON_AXIS_FRACTIONS);
  const onAxisZones = new Map(
    CHROMATIC_ZONE_CHANNELS.map((channel) => [channel, prepareAxialZoneLaunch(request, onAxisFractions, channel)]),
  );
  const onAxis = computeSpreadFromFractions(
    onAxisFractions,
    channels,
    imagePlaneZ,
    lastSurfaceZ,
    "onAxis",
    aimedFanTracer(onAxisZones, onAxisFractions, (trace, aimed) => {
      const ray = trace.meridional(aimed);
      return {
        y: ray.y,
        u: ray.u,
        ...chromaticMeridionalEndpoint(
          L.imageSurface,
          ray.reachedImagePlane,
          imagePlaneZ,
          ray.pts.at(-1)![0],
          lastSurfaceZ,
        ),
        clipped: ray.clipped,
      };
    }),
    L.imageSurface,
  );

  const offAxisFieldFraction = Math.max(0, Math.min(1, options.offAxisFieldFraction ?? L.offAxisFieldFrac));
  const geometry = computeOffAxisFieldGeometry(request.preparedGeometry, offAxisFieldFraction, undefined);
  const offAxisFractions = normalizeSignedFractions(options.offAxisFractions, DEFAULT_OFF_AXIS_FRACTIONS);
  const offAxisSamples = offAxisFractions.map((yFraction) => ({ xFraction: 0, yFraction }));
  const offAxis =
    geometry === null
      ? { spread: null, searchEndedBy: null, attemptedRayCount: 0, unaimedRayCount: 0, blockedRayCount: 0 }
      : computeSpreadFromFractions(
          offAxisFractions,
          channels,
          imagePlaneZ,
          lastSurfaceZ,
          "offAxis",
          aimedFanTracer(
            new Map(
              CHROMATIC_ZONE_CHANNELS.map((channel) => {
                const launch = prepareAimedPupilLaunch(request, offAxisSamples, geometry, channel);
                const trace = launch && prepareAimedPupilTrace(request.preparedGeometry, launch, channel);
                return [channel, launch && trace ? { launch, trace } : null];
              }),
            ),
            offAxisFractions,
            (trace, aimed) => {
              if (L.imageSurface !== null) {
                // The skew adapter omits terminal z; the engine retains folded surface landings.
                const ray = trace.engine(aimed);
                return {
                  y: ray.y,
                  u: ray.uy,
                  ...chromaticMeridionalEndpoint(
                    L.imageSurface,
                    ray.reachedImagePlane,
                    imagePlaneZ,
                    ray.terminalPoint[2],
                    lastSurfaceZ,
                  ),
                  clipped: ray.status !== "ok",
                };
              }
              const ray = trace.skew(aimed);
              return { y: ray.y, u: ray.uy, z: undefined, clipped: ray.clipped };
            },
          ),
          L.imageSurface,
        );

  return {
    channels,
    spreads: { onAxis: onAxis.spread, offAxis: offAxis.spread },
    searchEnds: { onAxis: onAxis.searchEndedBy, offAxis: offAxis.searchEndedBy },
    offAxisFieldAngleDeg: geometry?.fieldAngleDeg ?? 0,
    onAxisAttemptedRayCount: onAxis.attemptedRayCount,
    offAxisAttemptedRayCount: offAxis.attemptedRayCount,
    unaimedRayCount: onAxis.unaimedRayCount + offAxis.unaimedRayCount,
    blockedRayCount: onAxis.blockedRayCount + offAxis.blockedRayCount,
  };
}
