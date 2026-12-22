/** Weighted axial best focus, preserving its own full layout coordinate system. */

import { assertFiniteFocusAnalysisAvailable } from "../analysisMovementSupport.js";
import type { LayoutResult } from "../../../types/optics.js";
import { doLayout } from "../../state/layout.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import type { AnalysisRequest } from "../request.js";
import {
  computeRealRayHit,
  PROFILE_FRACS,
  prepareAxialFocusZones,
  prepareAxialZoneLaunch,
  symmetricZoneFractions,
} from "./shared.js";
import type { TransverseFocusHit } from "./shared.js";

/** Least-squares focus, weighted by each ray's surviving optical intensity. */
function photometricBestFocusPlane(
  hits: readonly (TransverseFocusHit & { transmission?: number })[],
  lastSurfZ: number,
): number {
  const denom = hits.reduce((sum, hit) => sum + (hit.transmission ?? 1) * hit.slope * hit.slope, 0);
  if (!Number.isFinite(denom) || denom <= 1e-12) return lastSurfZ;

  const numer = hits.reduce((sum, hit) => {
    const referenceZ = hit.referenceZ ?? lastSurfZ;
    return sum + (hit.transmission ?? 1) * (hit.slope * hit.slope * referenceZ - hit.coordinate * hit.slope);
  }, 0);
  return Number.isFinite(numer) ? numer / denom : lastSurfZ;
}

/**
 * Compute the absolute image-plane Z position for a given focusT by performing
 * a full layout pass for a sequential lens or reading the prepared folded plane.
 *
 * @param request - current prepared geometry
 * @returns nominal image vertex in mm
 */
export function computeImagePlaneZAtFocus(request: AnalysisRequest): number {
  const { focusT, zoomT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  return L.isFoldedOptics ? request.preparedGeometry.imgZ : doLayout(focusT, zoomT, L).imgZ;
}

/**
 * Keep Bokeh's full-stop grid and transmission weights. Only physical design
 * encounters contribute to its line fit. This coordinate can be extrapolated
 * for focus drift, but any actual preview sensor requires a forward landing.
 *
 * @param request - folded tracing state and aperture
 * @returns fitted z or nominal landing vertex in mm, fit availability and final axial sign
 */
export function foldedBokehFocus(request: AnalysisRequest) {
  const state = request.preparedGeometry;
  const zones = prepareAxialFocusZones(request, state.imgZ);
  const samples = zones?.traceZones(PROFILE_FRACS) ?? [];
  const hits = samples.flatMap((zone) => zone.hits ?? []);
  return {
    bestFocusZ: hits.length < 4 ? state.imgZ : photometricBestFocusPlane(hits, state.imgZ),
    focusFitAvailable: hits.length >= 4,
    direction: samples.find((zone) => zone.direction)?.direction ?? 0,
  };
}

/**
 * Bokeh shares its layout so each preview keeps its own focus coordinates.
 *
 * @param request - tracing state and aperture
 * @param layout - matching current layout
 * @returns weighted best focus in global mm
 */
export function computeBestFocusZFromLayout(request: AnalysisRequest, layout: LayoutResult): number {
  assertFiniteFocusAnalysisAvailable("spherical-aberration", request.preparedGeometry.lens);
  const L = runtimeView(request.preparedGeometry.lens);
  const lastSurfZ = layout.z[L.N - 1];
  const imagePlaneZ = layout.imgZ;

  const zones = prepareAxialZoneLaunch(request, symmetricZoneFractions(PROFILE_FRACS));
  if (zones === null) return imagePlaneZ;
  const hits = PROFILE_FRACS.flatMap((fraction) => {
    const plusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, fraction, zones);
    const minusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, -fraction, zones);
    return [plusHit, minusHit].filter((h): h is NonNullable<typeof h> => h !== null);
  });

  if (hits.length < 4) return imagePlaneZ;
  return photometricBestFocusPlane(hits, lastSurfZ);
}

/**
 * Find the RMS-best-focus Z for on-axis infinity light traced through the lens
 * at a given focus setting. This is the Z plane that minimises the weighted
 * ray-intercept spread across the full aperture — the circle of least confusion.
 *
 * Using the best-focus plane (instead of the paraxial convergence) ensures that
 * the bokeh defocus grows monotonically with the focus slider, even for fast
 * lenses with significant spherical aberration whose paraxial and marginal foci
 * differ substantially.
 *
 * Falls back to the image vertex if insufficient rays survive.
 *
 * @param request - prepared lens state and active aperture
 * @returns absolute fitted z coordinate in mm
 */
export function computeBestFocusZ(request: AnalysisRequest): number {
  const { focusT, zoomT, aberrationT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  if (L.isFoldedOptics) {
    assertFiniteFocusAnalysisAvailable("spherical-aberration", request.preparedGeometry.lens);
    return foldedBokehFocus(request).bestFocusZ;
  }
  const layout = doLayout(focusT, zoomT, L, aberrationT);
  return computeBestFocusZFromLayout(request, layout);
}
