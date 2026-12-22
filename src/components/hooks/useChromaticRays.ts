/**
 * useChromaticRays — Computes chromatic ray fan segments and aberration spread.
 *
 * Traces density-derived axial and off-axis ray fans through wavelength-dependent
 * refractive indices for the selected spectral-line channels. Axial rays draw
 * the on-axis fan while a dedicated marginal-focus search feeds the LoCA readout;
 * off-axis rays feed the fan-spread readout using the same state-aware
 * field geometry as the monochrome off-axis fan.
 */
import type { ImageSurfaceShape } from "../../optics/types.js";
import { useMemo, useState, useSyncExternalStore } from "react";
import { analysisSectionAvailability } from "../../optics/analysis.js";
import { summarizeDispersionQuality } from "../../optics/chromatic.js";
import {
  CHROMATIC_ZONE_CHANNELS,
  chromaticMeridionalEndpoint,
  chromaticSpreadFromRays,
} from "../../optics/chromatic.js";
import type { ChromaticFanRay } from "../../optics/chromatic.js";
import { offsetVectorFieldRay } from "../../optics/fieldGeometry.js";
import { isFiniteOnlyFocus, traceRayChromatic, traceRayVectorChromatic } from "../../optics/optics.js";
import { cameraDirectionForDiagramField, tracePerspectiveDiagramFan } from "../../optics/perspective.js";
import type { PerspectiveDiagramFan, PerspectiveDiagramFanSample } from "../../optics/perspective.js";
import type { PerspectiveTraceContext } from "../../optics/perspective.js";
import { obstructionAwareRayFractionsForDensity } from "../../optics/optics.js";
import type {
  RuntimeLens,
  ChromaticChannel,
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
} from "../../types/optics.js";
import type { OffAxisMode, RayDensity } from "../../types/state.js";
import type { RaySegment } from "./useOnAxisRays.js";
import { fanLaunchSemiDiameter, compileRaySegment, filterChannels } from "./raySegmentUtils.js";
import { analysisJobKey, type AnalysisClient } from "./analysisWorkerClient.js";
import { computeDiagramLocaSpread, type DiagramLocaState } from "./analysisTransport.js";
import { useAnalysisWorkerJob } from "./useAnalysisJob.js";
import { computeOffAxisTraceGeometry, offAxisFanLaunchSemiDiameter } from "./offAxisRayUtils.js";

export interface ChromaticRaySegment extends RaySegment {
  channel: ChromaticChannel;
  axis: "onAxis" | "offAxis";
  fraction: number;
  y: number;
  u: number;
  z?: number;
  reachedImagePlane?: boolean;
  clipped: boolean;
}

interface UseChromaticRaysParams {
  analysisClient?: AnalysisClient | null;
  sliderInteracting?: boolean;
  L: RuntimeLens | undefined;
  zPos: number[];
  IMG_MM: number;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  sx: (z: number) => number;
  sy: (y: number) => number;
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number];
  perspectiveTraceContext?: PerspectiveTraceContext;
  currentPhysStopSD: number;
  currentEPSD: number;
  rayDensity: RayDensity;
  rayTracksF: boolean;
  focusK: number;
  showChromatic: boolean;
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  lensKey: string;
}

interface UseChromaticRaysResult {
  chromaticSpreadStale: boolean;
  chromaticRays: ChromaticRaySegment[];
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads: ChromaticRayFanSpreadByAxis;
  error: unknown;
}

function spreadForAxis(
  zoneRays: readonly ChromaticFanRay[],
  axis: ChromaticRaySegment["axis"],
  channels: readonly ChromaticChannel[],
  IMG_MM: number,
  lastSurfaceZ: number,
  imageSurface: ImageSurfaceShape | null,
): ChromaticRayFanSpread | null {
  if (zoneRays.length === 0) return null;
  const spread = chromaticSpreadFromRays(zoneRays, channels, IMG_MM, lastSurfaceZ, imageSurface);
  return spread && { ...spread, axis };
}

function compilePerspectiveChromaticSample(
  sample: PerspectiveDiagramFanSample,
  channel: ChromaticChannel,
  axis: ChromaticRaySegment["axis"],
  sx: (z: number) => number,
  sy: (y: number) => number,
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number],
  imagePlaneZ: number,
): ChromaticRaySegment {
  const result = sample.diagramTrace.ray;
  const segment = compileRaySegment(
    result.pts,
    result.ghostPts,
    result.u,
    result.clipped,
    sx,
    sy,
    clampedRayEnd,
    imagePlaneZ,
    undefined,
    result.reachedImagePlane,
    false,
  );
  return {
    ...segment,
    channel,
    axis,
    fraction: sample.fraction,
    y: result.y,
    u: result.u,
    z: sample.diagramTrace.returnPoint[0],
    clipped: result.clipped,
  };
}

const noSubscription = () => () => {};
const noWorker = () => false;

function useDiagramLocaSpread(
  job: { selection: { L: RuntimeLens }; state: DiagramLocaState; key: string } | null,
  analysisClient: AnalysisClient | null | undefined,
  sliderInteracting: boolean,
) {
  const selection = job?.selection;
  const available = useSyncExternalStore(
    selection && analysisClient ? analysisClient.subscribe : noSubscription,
    () => Boolean(selection && analysisClient && analysisClient.getStatus() !== "unavailable"),
    noWorker,
  );
  const remote = useAnalysisWorkerJob(available ? analysisClient : null, selection, "computeDiagramLocaSpread", job);
  /* At rest a selection with no reply yet is solved here, as it always was, so a newly opened lens or channel set
     never shows an empty readout while the worker starts. An idle worker reply is kept too, in case the worker
     becomes unavailable during a later drag. */
  const awaitingFirstReply = available && remote.pending && remote.data === undefined;
  const readIdle =
    job && !sliderInteracting && (!available || !remote.pending || awaitingFirstReply)
      ? () => ({
          selection: job.selection,
          key: job.key,
          spread:
            available && !remote.pending ? (remote.data ?? null) : computeDiagramLocaSpread(job.selection.L, job.state),
        })
      : undefined;
  const [settled, setSettled] = useState(() => readIdle?.());
  if (!job) return { spread: null, stale: false };
  const previous = settled?.selection === selection ? settled : undefined;
  if (previous?.key === job.key) return { spread: previous.spread, stale: false };
  if (readIdle) {
    const current = readIdle();
    setSettled(current);
    return { spread: current.spread, stale: false };
  }
  return available
    ? { spread: remote.data ?? previous?.spread ?? null, stale: remote.pending }
    : { spread: previous?.spread ?? null, stale: true };
}

export default function useChromaticRays({
  analysisClient,
  sliderInteracting = false,
  L,
  zPos,
  IMG_MM,
  focusT,
  zoomT,
  aberrationT = 0,
  sx,
  sy,
  clampedRayEnd,
  perspectiveTraceContext,
  currentPhysStopSD,
  currentEPSD,
  rayDensity,
  rayTracksF,
  focusK,
  showChromatic,
  showOnAxis,
  showOffAxis,
  chromR,
  chromG,
  chromB,
  chromV,
  lensKey,
}: UseChromaticRaysParams): UseChromaticRaysResult {
  /* Separate ref to surface a caught error from the chromatic useMemo to the
   * combined return value (useMemo cannot return a tuple with a separate
   * error field without restructuring, so we pair the error here). */
  const chromaticResult = useMemo((): {
    segments: ChromaticRaySegment[];
    offAxisZoneRays: ChromaticFanRay[];
    error: unknown;
  } => {
    if (!L || !showChromatic) return { segments: [], offAxisZoneRays: [], error: null };
    const channels = filterChannels(chromR, chromG, chromB, chromV);
    if (channels.length === 0) return { segments: [], offAxisZoneRays: [], error: null };
    try {
      const out: ChromaticRaySegment[] = [];
      // The off-axis fan's fraction is chosen from every zone channel, so hidden channels are traced but not drawn.
      const offAxisZoneRays: ChromaticFanRay[] = [];
      const shown = new Set(channels);
      if (showOnAxis) {
        const fractions = obstructionAwareRayFractionsForDensity(L, L.rayFractions, rayDensity, currentEPSD);
        if (perspectiveTraceContext?.pose.active) {
          const fans = new Map<ChromaticChannel, PerspectiveDiagramFan | null>(
            channels.map((channel) => [
              channel,
              tracePerspectiveDiagramFan({
                context: perspectiveTraceContext,
                sceneDirectionCamera: [0, 0, 1],
                pupilSemiDiameterMm: currentEPSD,
                stopSemiDiameterMm: currentPhysStopSD,
                fractions,
                channel,
              }),
            ]),
          );
          for (let index = 0; index < fractions.length; index++) {
            for (const channel of channels) {
              const sample = fans.get(channel)?.samples[index];
              if (sample) {
                out.push(compilePerspectiveChromaticSample(sample, channel, "onAxis", sx, sy, clampedRayEnd, IMG_MM));
              }
            }
          }
        } else {
          const launchSD = fanLaunchSemiDiameter({
            L,
            focusT,
            zoomT,
            aberrationT,
            currentPhysStopSD,
            currentEPSD,
            rayTracksF,
            focusK,
          });
          for (const f of fractions) {
            const h = f * launchSD;
            const uIn = rayTracksF ? h * focusK : 0;
            for (const ch of channels) {
              const result = traceRayChromatic(
                h,
                uIn,
                zPos,
                focusT,
                zoomT,
                currentPhysStopSD,
                true,
                L,
                ch,
                aberrationT,
              );
              const seg = compileRaySegment(
                result.pts,
                result.ghostPts,
                result.u,
                result.clipped,
                sx,
                sy,
                clampedRayEnd,
                IMG_MM,
                undefined,
                result.reachedImagePlane,
              );
              out.push({
                ...seg,
                channel: ch,
                axis: "onAxis",
                fraction: f,
                y: result.y,
                u: result.u,
                ...chromaticMeridionalEndpoint(
                  L.imageSurface,
                  result.reachedImagePlane,
                  IMG_MM,
                  result.pts.at(-1)![0],
                  zPos[L.N - 1],
                ),
                clipped: result.clipped,
              });
            }
          }
        }
      }

      if (showOffAxis !== "off") {
        const geometry = computeOffAxisTraceGeometry({
          L,
          zPos,
          IMG_MM,
          focusT,
          zoomT,
          aberrationT,
          sx,
          sy,
          showOffAxis,
        });
        if (geometry) {
          const fractions = obstructionAwareRayFractionsForDensity(L, L.offAxisFractions, rayDensity, currentEPSD);
          if (perspectiveTraceContext?.pose.active) {
            const sceneDirectionCamera = cameraDirectionForDiagramField(geometry.fieldAngleDeg);
            const fans = new Map<ChromaticChannel, PerspectiveDiagramFan | null>(
              CHROMATIC_ZONE_CHANNELS.map((channel) => [
                channel,
                tracePerspectiveDiagramFan({
                  context: perspectiveTraceContext,
                  sceneDirectionCamera,
                  pupilSemiDiameterMm: currentEPSD,
                  stopSemiDiameterMm: currentPhysStopSD,
                  fractions,
                  channel,
                }),
              ]),
            );
            for (let index = 0; index < fractions.length; index++) {
              for (const channel of CHROMATIC_ZONE_CHANNELS) {
                const sample = fans.get(channel)?.samples[index];
                if (sample) {
                  const segment = compilePerspectiveChromaticSample(
                    sample,
                    channel,
                    "offAxis",
                    sx,
                    sy,
                    clampedRayEnd,
                    IMG_MM,
                  );
                  offAxisZoneRays.push(segment);
                  if (shown.has(channel)) out.push(segment);
                }
              }
            }
          } else {
            const launchSD = offAxisFanLaunchSemiDiameter(geometry, {
              L,
              focusT,
              zoomT,
              aberrationT,
              currentPhysStopSD,
              currentEPSD,
              rayTracksF,
              focusK,
            });
            for (const f of fractions) {
              const h = f * launchSD;
              const uConverge = rayTracksF ? h * focusK : 0;
              for (const ch of CHROMATIC_ZONE_CHANNELS) {
                const result =
                  geometry.kind === "vector"
                    ? traceRayVectorChromatic(
                        offsetVectorFieldRay(geometry.vectorLaunch, 0, h, uConverge),
                        zPos,
                        currentPhysStopSD,
                        true,
                        L,
                        ch,
                        focusT,
                        zoomT,
                        aberrationT,
                      )
                    : traceRayChromatic(
                        geometry.yChief + h,
                        geometry.uField + uConverge,
                        zPos,
                        focusT,
                        zoomT,
                        currentPhysStopSD,
                        true,
                        L,
                        ch,
                        aberrationT,
                      );
                const zoneRay = {
                  channel: ch,
                  fraction: f,
                  y: result.y,
                  u: result.u,
                  ...chromaticMeridionalEndpoint(
                    L.imageSurface,
                    result.reachedImagePlane,
                    IMG_MM,
                    result.pts.at(-1)![0],
                    zPos[L.N - 1],
                  ),
                  clipped: result.clipped,
                };
                offAxisZoneRays.push(zoneRay);
                if (!shown.has(ch)) continue;
                const seg = compileRaySegment(
                  result.pts,
                  result.ghostPts,
                  result.u,
                  result.clipped,
                  sx,
                  sy,
                  clampedRayEnd,
                  IMG_MM,
                  geometry.useEdge ? geometry.edgeEnd : undefined,
                  result.reachedImagePlane,
                );
                out.push({ ...seg, ...zoneRay, axis: "offAxis" });
              }
            }
          }
        }
      }
      return { segments: out, offAxisZoneRays, error: null };
    } catch (e) {
      console.error(`[useChromaticRays] Chromatic ray trace failed for "${lensKey}":`, e);
      return { segments: [], offAxisZoneRays: [], error: e };
    }
  }, [
    showChromatic,
    chromR,
    chromG,
    chromB,
    chromV,
    zPos,
    focusT,
    aberrationT,
    sx,
    sy,
    currentPhysStopSD,
    currentEPSD,
    rayDensity,
    rayTracksF,
    focusK,
    L,
    IMG_MM,
    lensKey,
    clampedRayEnd,
    perspectiveTraceContext,
    zoomT,
    showOnAxis,
    showOffAxis,
  ]);

  const chromaticRays = chromaticResult.segments;

  const channels = useMemo(() => filterChannels(chromR, chromG, chromB, chromV), [chromR, chromG, chromB, chromV]);
  const selection = useMemo(
    () =>
      L &&
      // The dedicated axial LoCA readout requires collimated launches. The colored diagram fans use focusK.
      !isFiniteOnlyFocus(L) &&
      showChromatic &&
      showOnAxis &&
      !chromaticResult.error &&
      channels.length >= 2 &&
      summarizeDispersionQuality(L) !== "constant"
        ? { L, channels }
        : null,
    [L, showChromatic, showOnAxis, chromaticResult.error, channels],
  );
  const job = useMemo(() => {
    if (!selection) return null;
    const state = { channels: selection.channels, zPos, focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD };
    return { selection, state, key: analysisJobKey(state) };
  }, [selection, zPos, focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD]);
  const { spread: onAxisChromSpread, stale: chromaticSpreadStale } = useDiagramLocaSpread(
    job,
    analysisClient,
    sliderInteracting,
  );

  const offAxisChromSpread = useMemo((): ChromaticRayFanSpread | null => {
    if (!L || !showChromatic || chromaticResult.error) return null;
    if (L.isFoldedOptics && !analysisSectionAvailability("chromatic", null, L).available) return null;
    if (summarizeDispersionQuality(L) === "constant") return null;
    const channels = filterChannels(chromR, chromG, chromB, chromV);
    if (channels.length < 2) return null;
    return spreadForAxis(chromaticResult.offAxisZoneRays, "offAxis", channels, IMG_MM, zPos[L.N - 1], L.imageSurface);
  }, [
    showChromatic,
    chromR,
    chromG,
    chromB,
    chromV,
    chromaticResult.offAxisZoneRays,
    chromaticResult.error,
    IMG_MM,
    zPos,
    L,
  ]);

  const chromaticRayFanSpreads = useMemo(
    (): ChromaticRayFanSpreadByAxis => ({ onAxis: onAxisChromSpread, offAxis: offAxisChromSpread }),
    [onAxisChromSpread, offAxisChromSpread],
  );

  const chromaticRayFanSpread = chromaticRayFanSpreads.onAxis ?? chromaticRayFanSpreads.offAxis;

  return {
    chromaticRays,
    chromaticRayFanSpread,
    chromaticRayFanSpreads,
    chromaticSpreadStale,
    error: chromaticResult.error,
  };
}
