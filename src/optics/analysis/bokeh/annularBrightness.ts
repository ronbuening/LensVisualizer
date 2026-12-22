/** Radial photometry for clear and annular folded pupils, separate from the sparse drawing bundle. */

import { annularStopZoneForState } from "../../field/geometry.js";
import { offAxisSensorIntercept, traceOffAxisBundleFromSamples } from "../aberration/offAxis.js";
import type { ProjectionAwareOffAxisFieldGeometry } from "../aberration/offAxis.js";
import {
  buildBokehRadialProfile,
  classifyBokehBrightnessCharacter,
  emptyRadialProfile,
} from "../aberration/radialProfile.js";
import { transmittedAnnulus } from "../aberration/spherical.js";
import type { BokehPoint, BokehRadialProfile } from "../aberration/types.js";
import type { AnalysisRequest } from "../request.js";
import type { CircularPupilSample } from "../sampling.js";

// Each level has two independent [rings, angles] patterns. All levels
// together stay below the previous 63,488 stop samples per off-axis tile.
const OFF_AXIS_PATTERNS = [
  [
    [53, 7],
    [64, 8],
  ],
  [
    [101, 14],
    [223, 22],
  ],
  [
    [509, 32],
    [767, 48],
  ],
] as const;
const AXIAL_PATTERNS = [
  [
    [293, 1],
    [557, 1],
  ],
  [
    [2048, 1],
    [4093, 1],
  ],
  [
    [8192, 1],
    [16381, 1],
  ],
] as const;
const MIN_MARGIN = 0.03;

export interface BrightnessUncertainty {
  unavailableReason: "sampling-did-not-converge" | "class-boundary";
  ratioRange: readonly [number, number];
}

interface Integration {
  radialProfile: BokehRadialProfile;
  outerRadius: number;
  count: number;
}

function appendPattern(
  samples: CircularPupilSample[],
  inner: number,
  outer: number,
  [rings, angles]: readonly [number, number],
  alternate: boolean,
) {
  const add = (radiusFraction: number, angle: number, weight: number) => {
    samples.push({
      index: samples.length,
      xFraction: radiusFraction * Math.sin(angle),
      yFraction: radiusFraction * Math.cos(angle),
      radiusFraction,
      azimuthRad: Math.PI / 2 - angle,
      weight,
    });
  };

  // Equal areas in stop space. Meridional symmetry supplies the other
  // half-ring. On axis a single ray represents the entire ring.
  const step = (outer * outer - inner * inner) / rings;
  const rotation = alternate ? Math.SQRT2 - 1 : (Math.sqrt(5) - 1) / 2;
  const start = alternate ? 0.137 : 0.5;
  for (let i = 0; i < rings; i++) {
    const radius = Math.sqrt(inner * inner + (i + 0.5) * step);
    const phase = (start + i * rotation) % 1;
    for (let j = 0; j < angles; j++) {
      add(radius, ((j + phase) * Math.PI) / angles, 1 / (rings * angles));
    }
  }

  // Midpoint rays systematically miss the boundary. Probe both rims just
  // inside the stop and the two meridians for interior extrema. Zero weight
  // sets the binning radius without adding energy or moving the centroid.
  const inset = Math.min(1e-6, (outer - inner) / 4);
  if (angles === 1) {
    add(inner + inset, start * Math.PI, 0);
    add(outer - inset, start * Math.PI, 0);
  } else {
    const outerSteps = angles * (alternate ? 9 : 8);
    for (let j = 0; j <= outerSteps; j++) add(outer - inset, (j * Math.PI) / outerSteps, 0);
    for (let j = 0; j <= 2 * angles; j++) add(inner + inset, (j * Math.PI) / (2 * angles), 0);
    for (let i = 1; i < 4 * angles; i++) {
      const radius = inner + ((outer - inner) * i) / (4 * angles);
      add(radius, 0, 0);
      add(radius, Math.PI, 0);
    }
  }
}

function integrate(points: BokehPoint[], axial: boolean, minSamples: number): Integration | null {
  let totalWeight = 0;
  let weightedY = 0;
  let count = 0;
  for (const point of points) {
    if (point.weight > 0) count++;
    totalWeight += point.weight;
    weightedY += point.tangentialOffset * point.weight;
  }
  if (count < minSamples || !(totalWeight > 0)) return null;
  const y = axial ? 0 : weightedY / totalWeight;
  const radialProfile = buildBokehRadialProfile(points, 0, y);
  if (!radialProfile.bins.length) return null;
  let outerRadius = 0;
  for (const point of points) {
    outerRadius = Math.max(outerRadius, Math.hypot(point.sagittalOffset, point.tangentialOffset - y));
  }
  return { radialProfile, outerRadius, count };
}

// A few rays in the central quarter can agree by chance. Estimate their
// effective count from the fraction of energy there, including absorption.
function centerSamples({ radialProfile, count }: Integration) {
  return (
    count * radialProfile.bins.reduce((sum, bin) => sum + (bin.outerRadiusFraction <= 0.25 ? bin.energyFraction : 0), 0)
  );
}

function assessBrightness(
  a: Integration,
  b: Integration,
  final: boolean,
): BrightnessUncertainty | { ratioRange: readonly [number, number] } | "refine" {
  // The two independently centered profiles must agree on the length scale
  // before reading a class. Tighten from at most 0.5% to ~0.05% at full density.
  const tolerance = Math.min(0.005, 0.1 / Math.sqrt(b.count));
  const radius = Math.max(a.outerRadius, b.outerRadius);
  const settled = radius <= 1e-12 || Math.abs(a.outerRadius - b.outerRadius) <= tolerance * radius;
  if (!settled && !final) return "refine";

  const first = classifyBokehBrightnessCharacter(a.radialProfile);
  const last = classifyBokehBrightnessCharacter(b.radialProfile);
  // Preserve both estimates even when the class settles. The shared
  // classifier's finite stand-in for a dark rim is not a measured ratio.
  const ratioA = first.centerToRimRatio === 999 ? Infinity : first.centerToRimRatio;
  const ratioB = last.centerToRimRatio === 999 ? Infinity : last.centerToRimRatio;
  const low = Math.min(ratioA, ratioB);
  const high = Math.max(ratioA, ratioB);
  const ratioRange = [low, high] as const;
  const disagreement = low === high ? 0 : (high - low) / low;
  // Sparse grids can agree by chance, especially with few center hits.
  // Expand BOTH ends of the interval and use the shared, unmodified cutoffs.
  const margin = Math.max(MIN_MARGIN, 2 * disagreement, 3 / Math.sqrt(a.count + b.count));
  const expansion = Math.max(1 / (1 - margin), 1 + 1 / Math.sqrt(Math.max(1, centerSamples(a) + centerSamples(b))));
  const sameClass = (ratio: number) =>
    classifyBokehBrightnessCharacter({ ...b.radialProfile, centerDensity: ratio, rimDensity: 1 })
      .brightnessCharacter === last.brightnessCharacter;
  if (
    settled &&
    first.brightnessCharacter === last.brightnessCharacter &&
    margin < 1 &&
    sameClass(low / expansion) &&
    sameClass(high * expansion)
  ) {
    return { ratioRange };
  }
  return {
    unavailableReason: !settled || disagreement > MIN_MARGIN ? "sampling-did-not-converge" : "class-boundary",
    ratioRange,
  };
}

export function foldedBrightnessProfile(
  request: AnalysisRequest,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  sensorZ: number,
  minSamples: number,
): {
  radialProfile: BokehRadialProfile;
  ratioRange?: readonly [number, number];
  unavailable?: BrightnessUncertainty | { unavailableReason: "too-few-profile-rays" };
} {
  const state = request.preparedGeometry;
  const stop = annularStopZoneForState(state, request.aperture.stopSemiDiameterMm);
  const insufficient = {
    radialProfile: emptyRadialProfile(),
    unavailable: { unavailableReason: "too-few-profile-rays" as const },
  };
  // A clear stop spans the full disk. A stopped-down annulus can instead
  // be entirely blocked, in which case there is no pupil to integrate.
  if (!stop && annularStopZoneForState(state)) return insufficient;
  const axial = geometry.fieldAngleDeg === 0 && !state.surfaces.some((s) => s.profile.kind === "tilted-plane");
  const span = stop && axial ? transmittedAnnulus(request) : null;
  const inner = span?.inner ?? (stop ? stop.blockedSemiDiameterMm / stop.stopSemiDiameterMm : 0);
  const outer = span?.outer ?? 1;
  const patterns = axial ? AXIAL_PATTERNS : OFF_AXIS_PATTERNS;
  for (const [i, [first, second]] of patterns.entries()) {
    // Share the field-reference solve, but generate each quadrature separately
    // and keep its centroid, outer radius and energy sums independent.
    const samples: CircularPupilSample[] = [];
    appendPattern(samples, inner, outer, first, false);
    const split = samples.length;
    appendPattern(samples, inner, outer, second, true);
    const bundle = traceOffAxisBundleFromSamples(request, samples, geometry);
    if (!bundle) return insufficient;
    const a: BokehPoint[] = [];
    const b: BokehPoint[] = [];
    for (const sample of bundle.samples) {
      const p = offAxisSensorIntercept(sample, geometry, state, sensorZ);
      if (!p) continue;
      const points = sample.index < split ? a : b;
      points.push({
        index: sample.index,
        sagittalOffset: p.x,
        tangentialOffset: p.y,
        pupilRadius: sample.radiusFraction ?? 0,
        pupilAzimuth: sample.azimuthRad ?? 0,
        weight: (sample.weight ?? 1) * (sample.trace.transmission ?? 1),
      });
    }
    const prior = integrate(a, axial, minSamples);
    const current = integrate(b, axial, minSamples);
    if (!prior || !current) continue;
    const final = i === patterns.length - 1;
    const assessment = assessBrightness(prior, current, final);
    if (assessment === "refine") continue;
    if (!("unavailableReason" in assessment)) return { radialProfile: current.radialProfile, ...assessment };
    if (final) return { radialProfile: current.radialProfile, unavailable: assessment };
  }
  return insufficient;
}
