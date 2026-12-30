/** A single conjugate plane and signed meridional chief solve for geometric MTF with lens tilt. */
import type { MtfOptions, MtfSupport, MtfTargetPlane } from "../../../types/mtf.js";
import type { PreparedGeometry, Ray3, Vec3 } from "../../types.js";
import { computeSystemMatrix } from "../../first-order/systemMatrix.js";
import { MAX_FIELD_LAUNCH_DEG } from "../../field/projection.js";
import { solveScalarRoot } from "../../math/rootSolve.js";
import { traceEngineRay } from "../../trace/rayAdapters.js";
import { prepareAimedPupilLaunchForState } from "../pupils/aimedPupil.js";
import type { MtfFieldTarget } from "./mtfFields.js";
import {
  mtfAimSpectrum,
  mtfIndexResolver,
  mtfTraceOptions,
  prepareMtfFieldLaunch,
  type MtfFieldLaunch,
} from "./mtfTracing.js";
import { mtfFiniteObjectPoint } from "./mtfConjugates.js";
import { mtfSensorLanding, type MtfSensorPlane } from "./mtfTiltPlane.js";

/**
 * Target plane through the chart's own axial object, so the lens-axis field matches the untilted chart
 * in every focus mode. A sensor-parallel target keeps the camera's orientation there. The Scheimpflug
 * target takes its orientation from the first-to-last vertex matrix: write the image transfer as
 * t = t0 - tan(tilt)*y', with t0 the paraxial image of the axial object, and eliminate y' from the
 * Gaussian imaging condition B + d*t = (A + c*t)*z and y' = (A + c*t)*y. The result is linear in
 * object coordinates y,z from the first vertex. At an infinite axial conjugate it is parallel to the
 * lens axis at f/tan(tilt).
 */
export function mtfObjectPlane(state: PreparedGeometry, support: MtfSupport, plane: MtfSensorPlane): MtfTargetPlane {
  const { mode, pivotOffsetMm } = support.tilt!;
  const first = state.z[0] - state.imgZ;
  const source = support.conjugate;
  const object = source ? mtfFiniteObjectPoint(state, source, 0) : undefined;
  if (object === null) return { kind: "unavailable" };
  if (mode === "sensor-parallel") {
    if (!object) return { kind: "infinity" };
    // Camera depth of the lens-axis object point after rotation about the pivot.
    const distanceMm = -(pivotOffsetMm + plane.cos * (object[2] - state.imgZ - pivotOffsetMm));
    return { kind: "plane", normalY: 0, normalZ: 1, distanceMm, angleDeg: 0 };
  }
  const index = mtfIndexResolver(state, support, support.spectralLines[0].wavelengthNm);
  const matrix = computeSystemMatrix(
    index
      ? { ...state, surfaces: state.surfaces.map((surface, i) => ({ ...surface, nd: index(i, surface.nd) })) }
      : state,
  );
  const { A, B, C, D, imageIndex } = matrix;
  const c = C / imageIndex;
  const d = D / imageIndex;
  const { sin, cos } = plane;
  // The sensor's own refocus is common to every height, as it is without tilt.
  const objectZ = object ? object[2] - state.z[0] : null;
  const t0 = objectZ === null ? -A / c : (A * objectZ - B) / (d - c * objectZ);
  if (!Number.isFinite(t0)) return { kind: "unavailable" };
  const ny = (sin / cos) * (A * d - B * c);
  const nz = objectZ === null ? 0 : A + c * t0;
  const norm = Math.hypot(ny, nz);
  if (!(norm > 1e-14) || !Number.isFinite(norm)) return { kind: "unavailable" };
  // Express the plane relative to the authored sensor center in camera coordinates.
  const y = (cos * ny - sin * nz) / norm;
  const z = (sin * ny + cos * nz) / norm;
  const vertexY = -support.shiftedSensor!.shiftMm - sin * (first - pivotOffsetMm);
  const vertexZ = pivotOffsetMm + cos * (first - pivotOffsetMm);
  const constant = (B + d * t0) / norm + y * vertexY + z * vertexZ;
  if (!Number.isFinite(constant)) return { kind: "unavailable" };
  const sign = constant > 0 ? -1 : 1;
  const angleDeg = (Math.atan2(-y, z) * 180) / Math.PI;
  return {
    kind: "plane",
    normalY: sign * y,
    normalZ: sign * z,
    distanceMm: Math.abs(constant),
    angleDeg: angleDeg > 90 ? angleDeg - 180 : angleDeg < -90 ? angleDeg + 180 : angleDeg,
    hingeDistanceMm: Math.abs(1 / (c * sin)),
    ...(objectZ === null ? { parallelToAxis: true as const } : {}),
  };
}

/** Extend the incident chief back to the target. A parallel chief has a source
 * at infinity. An intersection beyond the first surface requires a virtual object. */
function sourceOnPlane(
  state: PreparedGeometry,
  support: MtfSupport,
  plane: MtfSensorPlane,
  target: MtfTargetPlane,
  chief: Ray3,
  launch: MtfFieldLaunch,
): MtfFieldLaunch | null {
  if (target.kind === "infinity") return launch;
  if (target.kind !== "plane") return null;
  const { normalY, normalZ, distanceMm } = target;
  const { sin, cos } = plane;
  const pivot = support.tilt!.pivotOffsetMm;
  const ny = normalY * cos + normalZ * sin;
  const nz = normalZ * cos - normalY * sin;
  const offset = distanceMm - normalY * support.shiftedSensor!.shiftMm + normalZ * pivot;
  const { origin, direction } = chief;
  const numerator = offset + ny * origin[1] + nz * (origin[2] - state.imgZ - pivot);
  const denominator = ny * direction[1] + nz * direction[2];
  if (Math.abs(denominator) < 1e-12) return Math.abs(numerator) > 1e-9 ? launch : null;
  const t = -numerator / denominator;
  const objectPoint: Vec3 = [0, origin[1] + t * direction[1], origin[2] + t * direction[2]];
  const first = state.surfaces[0];
  const front = first.z + Math.min(0, first.profile.sag(first.sd));
  if (!(objectPoint[2] < front) || !objectPoint.every(Number.isFinite)) return null;
  const leadZ = Math.max(launch.leadZ, (front + objectPoint[2]) / 2);
  const centerY = origin[1] + ((leadZ - origin[2]) * direction[1]) / direction[2];
  return {
    ...launch,
    objectPoint,
    centerY,
    leadZ,
    aim: { kind: "finite-object", objectPoint, leadZ, chiefLaunch: [0, centerY] },
  };
}

/** Solve the incoming line through the real stop center, then set its vergence.
 * The MTF reference wavelength places the field even when the chief itself clips. */
export function tiltedMtfTargets(
  state: PreparedGeometry,
  options: MtfOptions,
  support: MtfSupport,
  plane: MtfSensorPlane,
  target: MtfTargetPlane,
  fractions: readonly number[],
): { targets: MtfFieldTarget[]; targetSpan?: { min: number; max: number } } {
  const collimated = { ...support, conjugate: undefined };
  const line = support.spectralLines[0];
  const spectrum = mtfAimSpectrum(state, support, line);
  const traceOptions = {
    ...mtfTraceOptions(state, options, support, line),
    checkSemiDiameter: false,
    stopOnClip: false,
  };
  const aperture = { stopSemiDiameterMm: options.stopSemiDiameterMm, launchScaleMm: options.pupilSemiDiameterMm };
  const solve = (angle: number) => {
    const launch = prepareMtfFieldLaunch(state, options, collimated, angle);
    if (!launch?.aim) return null;
    const chief = prepareAimedPupilLaunchForState(state, aperture, [], launch.aim, spectrum)?.chief;
    if (chief?.status !== "aimed") return null;
    const trace = traceEngineRay(state, chief, traceOptions);
    const hit = trace.status === "ok" && mtfSensorLanding(plane, trace);
    return hit ? { y: hit.y, launch, chief } : null;
  };
  const scale = solve(1)?.y;
  const bound = MAX_FIELD_LAUNCH_DEG - 1e-6;
  const half = support.shiftedSensor!.halfHeightMm;
  // The limiting chief runs parallel to the target. For a rectilinear launch
  // dy/dz = -tan(angle). Trace this direction to place infinity on the sensor.
  const horizon = () => {
    if (target.kind !== "plane" || support.tilt?.mode !== "scheimpflug") return null;
    const ny = target.normalY * plane.cos + target.normalZ * plane.sin;
    const nz = target.normalZ * plane.cos - target.normalY * plane.sin;
    if (Math.abs(ny) < 1e-12) return null;
    const angle = (Math.atan(nz / ny) * 180) / Math.PI;
    const hit = Math.abs(angle) < bound && solve(angle);
    if (!hit || !sourceOnPlane(state, support, plane, target, hit.chief, hit.launch)) return null;
    return { angle, height: plane.axisHeightMm + hit.y, launch: hit.launch };
  };
  const limit = horizon();
  const sample = (fraction: number): MtfFieldTarget => {
    const sensorHeightMm = fraction * half;
    const y = sensorHeightMm - plane.axisHeightMm;
    const base = { fraction, sensorHeightMm, targetImageHeightMm: Math.abs(y), outsideModel: false };
    if (target.kind === "unavailable") return { ...base, fieldAngleDeg: null, targetFailure: "target-undefined" };
    // Inverting the limit again can put a collimated source just across infinity.
    if (limit && Math.abs(sensorHeightMm - limit.height) < 1e-9)
      return { ...base, fieldAngleDeg: limit.angle, launch: limit.launch };
    const guess = scale ? (Math.atan(((y / scale) * Math.PI) / 180) * 180) / Math.PI : 0;
    const solution = solveScalarRoot(
      (angle) => {
        const hit = solve(angle);
        return hit ? hit.y - y : null;
      },
      {
        initialGuess: Math.max(-bound, Math.min(bound, guess)),
        initialHalfWidth: Math.max(1, Math.abs(guess) * 0.1),
        min: -bound,
        max: bound,
        maxExpansions: 7,
        scanSamples: 12,
        residualTolerance: 1e-7,
      },
    );
    const hit = solution.status === "converged" && solution.root !== null ? solve(solution.root) : null;
    if (!hit || Math.abs(hit.y - y) > 1e-5) return { ...base, fieldAngleDeg: null };
    const launch = sourceOnPlane(state, support, plane, target, hit.chief, hit.launch);
    return launch
      ? { ...base, fieldAngleDeg: solution.root, launch }
      : { ...base, fieldAngleDeg: null, targetFailure: "target-unreachable" };
  };
  const targets = fractions.map(sample);
  if (!limit || !options.sampleTargetBoundary || Math.abs(limit.height) >= half - 1e-6) return { targets };
  const top = targets.find((field) => field.fraction === -1);
  const bottom = targets.find((field) => field.fraction === 1);
  const realTop = top?.launch && bottom?.targetFailure === "target-unreachable";
  const realBottom = bottom?.launch && top?.targetFailure === "target-unreachable";
  if (!realTop && !realBottom) return { targets };
  const targetSpan = realTop ? { min: -half, max: limit.height } : { min: limit.height, max: half };

  // Keep every requested position. Bisect the largest real interval until a
  // sliver narrower than the normal field step has five actual measurements.
  const add = (fraction: number) => {
    if (targets.some((field) => Math.abs(field.fraction - fraction) < 1e-10)) return false;
    const point = sample(fraction);
    if (!point.launch) return false;
    targets.push(point);
    return true;
  };
  add(limit.height / half);
  const real = targets.filter((field) => field.launch).map((field) => field.fraction);
  while (real.length >= 2 && real.length < 5) {
    real.sort((a, b) => a - b);
    let widest = 1;
    for (let i = 2; i < real.length; i++) {
      if (real[i] - real[i - 1] > real[widest] - real[widest - 1]) widest = i;
    }
    const midpoint = (real[widest - 1] + real[widest]) / 2;
    if (!add(midpoint)) break;
    real.push(midpoint);
  }
  targets.sort((a, b) => a.fraction - b.fraction);
  return { targets, targetSpan };
}
