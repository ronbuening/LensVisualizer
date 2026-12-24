/**
 * Export model — one prepared lens state as plain rows that any file format can be written from.
 *
 * Every number comes from the prepared state, where gaps, cover plates, stop and clear radii are already resolved;
 * authored rows are never read. The writers beside this module only choose words and order.
 */

import type { RefractiveIndexReferenceLine } from "../../types/optics.js";
import { mtfFiniteConjugate } from "../analysis/mtf/mtfConjugates.js";
import { channelWavelengths } from "../chromatic/channels.js";
import { anchoredIndexAtWavelength } from "../chromatic/indexResolver.js";
import { LINE_NM } from "../chromatic/spectralLines.js";
import { eflAtPreparedState } from "../first-order/focusBreathing.js";
import { focusLabelDistanceM } from "../first-order/format.js";
import { FLAT_R_THRESHOLD } from "../geometry/surfaceProfile.js";
import { runtimeView } from "../prescription/runtimeView.js";
import { isInfinityFocus } from "../state/focusDistance.js";
import { halfFieldAtZoom } from "../state/stationTables.js";
import { evaluateAperture } from "../trace/aperture.js";
import type { PreparedGeometry } from "../types.js";
import type { ExportMedium, ExportModel, ExportNote, ExportRequest, ExportSurface } from "./exportTypes.js";
import { MAX_WRITTEN_FIELD_DEG } from "./text.js";

/** Lines a Zemax model glass and an Abbe number are defined at, whatever the primary wavelength is. */
const MODEL_LINES_NM = [LINE_NM.d, LINE_NM.F, LINE_NM.C, LINE_NM.g] as const;

/** A cement layer or a liquid ahead of the lens belongs to no element, and ingest numbers it rather than keep its name. */
const UNDRAWN_MEDIUM = "other medium";

/**
 * An object this far away is written at infinity. OSLO treats 1e8 lens units and beyond so, and the lens data marks an
 * unmodeled close focus with a distance of 1e6 m or more; the farthest real one in the catalog is 29 m.
 */
const INFINITE_OBJECT_MM = 1e8;

/**
 * Spectral lines the elements state their indices for. A lens format has one primary wavelength, so more than one
 * line cannot be written there: an e or D index traced at d is another lens, off by up to 0.05 mm at the image.
 *
 * @param state - prepared geometry
 * @returns distinct lines in element order; `["d"]` for a lens without elements
 */
export function indexReferenceLines(state: PreparedGeometry): RefractiveIndexReferenceLine[] {
  const lines = new Set(state.lens.elements.map((element) => element.source.indexReference ?? "d"));
  return lines.size ? [...lines] : ["d"];
}

/**
 * Translate a prepared state into the neutral export model.
 *
 * @param request - prepared state with the current stop radius and f-number
 * @returns rows in listed order, millimetres, with the notes that apply to this state
 */
export function buildExportModel(request: ExportRequest): ExportModel {
  const { state } = request;
  const lines = indexReferenceLines(state);
  const { G, B, R, V } = channelWavelengths(lines[0]);
  const wavelengthsNm = [G, B, R, V];
  const airApertures = { dropped: false };
  const surfaces = state.surfaces.flatMap((_, index) => exportSurfaces(request, index, wavelengthsNm, airApertures));
  const object = objectDistance(state);
  const halfFieldDeg = halfFieldAtZoom(state.zoomT, runtimeView(state.lens));
  const notes: ExportNote[] = [];
  if (state.lens.perspectiveControl) notes.push("movement-not-written");
  if (object.estimated) notes.push("estimated-object-distance");
  if (halfFieldDeg > MAX_WRITTEN_FIELD_DEG) notes.push("field-capped-at-89");
  if (airApertures.dropped) notes.push("air-aperture-not-written");
  return {
    request,
    name: state.lens.source.name,
    wavelengthsNm,
    primaryLine: lines.length === 1 ? lines[0] : null,
    surfaces,
    objectDistanceMm: object.distanceMm,
    focalLengthMm: eflAtPreparedState(state),
    halfFieldDeg,
    notes,
  };
}

/**
 * Abbe number and g partial dispersion of a medium at the d, F, C and g lines.
 *
 * @param medium - exported medium
 * @returns `vd` and `pgF`, or null for a medium stated without dispersion
 */
export function mediumDispersion(medium: ExportMedium): { vd: number; pgF: number } | null {
  const [nd, nF, nC, ng] = medium.modelIndices;
  return nF === nC ? null : { vd: (nd - 1) / (nF - nC), pgF: (ng - nF) / (nF - nC) };
}

/* ── Surfaces ── */

/** One row for the surface, and a flat air row after it where its gap holds an extra aperture. */
function exportSurfaces(
  { state, stopSemiDiameterMm }: ExportRequest,
  index: number,
  wavelengthsNm: readonly number[],
  airApertures: { dropped: boolean },
): ExportSurface[] {
  const surface = state.surfaces[index];
  const isStop = index === state.lens.stop.surfaceIndex;
  // A folded path has its own image plane; elsewhere the last gap ends on it.
  const reachesImage = state.lens.flags.isFoldedOptics && index === state.surfaces.length - 1;
  const thickness = reachesImage ? state.imgZ - surface.z : surface.d;
  const { semiDiameter } = evaluateAperture(state.traceGeometry, surface, 0, isStop ? stopSemiDiameterMm : undefined);
  const asphere = Object.entries(surface.asphere ?? {});
  const row: ExportSurface = {
    label: surface.label,
    radius: Math.abs(surface.R) > FLAT_R_THRESHOLD ? null : surface.R,
    conic: surface.asphere?.K ?? 0,
    terms: asphere
      .filter(([key, coefficient]) => key !== "K" && coefficient)
      .map(([key, coefficient]) => ({ power: Number(key.slice(1)), coefficient }))
      .sort((a, b) => a.power - b.power),
    thickness,
    semiDiameter: semiDiameter ?? surface.sd,
    clips: semiDiameter !== null,
    isStop,
    ...exportMedium(state, index, wavelengthsNm),
    interaction: surface.diffractive ? "diffract" : surface.interaction.type,
    innerSemiDiameter: surface.innerSd ?? 0,
  };
  const { airAperture } = surface;
  if (!airAperture) return [row];
  const offset = airAperture.offsetMm + (airAperture.from === "current" ? 0 : thickness);
  // The tracer also tests a plane just outside its gap, where a concave rim crosses it. A file has no such surface.
  if (!(offset >= 0 && offset <= thickness)) {
    airApertures.dropped = true;
    return [row];
  }
  return [
    { ...row, thickness: offset },
    {
      label: airAperture.label,
      radius: null,
      conic: 0,
      terms: [],
      thickness: thickness - offset,
      semiDiameter: airAperture.sd,
      clips: true,
      isStop: false,
      medium: null,
      statedIndex: 1,
      statedLine: null,
      interaction: "refract",
      innerSemiDiameter: 0,
    },
  ];
}

function exportMedium(
  state: PreparedGeometry,
  index: number,
  wavelengthsNm: readonly number[],
): Pick<ExportSurface, "medium" | "statedIndex" | "statedLine"> {
  const surface = state.surfaces[index];
  if (surface.nd === 1) return { medium: null, statedIndex: 1, statedLine: null };
  const at = (nm: number) => anchoredIndexAtWavelength(state, index, nm);
  const element = state.lens.elements.find(({ id }) => id === surface.elemId)?.source;
  const [d, F, C, g] = MODEL_LINES_NM.map(at);
  return {
    medium: {
      name: element?.name ?? UNDRAWN_MEDIUM,
      glass: element?.glass ?? null,
      indices: wavelengthsNm.map(at),
      modelIndices: [d, F, C, g],
    },
    statedIndex: surface.nd,
    statedLine: element?.indexReference ?? "d",
  };
}

/* ── Object ── */

/**
 * Where the object of this state lies: infinity at infinity focus, the distance the source certifies for an authored
 * station, else the distance the focus slider shows. Where no focus travel is modeled that distance can be a
 * placeholder or end inside the lens; the gaps are then still at their infinity values, so the object is too.
 */
function objectDistance(state: PreparedGeometry): { distanceMm: number | null; estimated: boolean } {
  if (isInfinityFocus(state.lens, state.focusT)) return { distanceMm: null, estimated: false };
  const first = state.surfaces[0];
  const firstToImage = state.imgZ - first.z;
  const certified = mtfFiniteConjugate(state);
  if (certified) {
    const { objectDistanceMm, distanceReference } = certified;
    const distanceMm = distanceReference === "image-plane" ? objectDistanceMm - firstToImage : objectDistanceMm;
    return { distanceMm, estimated: false };
  }
  const { focusT, zoomT, aberrationT } = state;
  const labelM = focusLabelDistanceM(focusT, runtimeView(state.lens), zoomT, aberrationT);
  const distanceMm = labelM === null ? Infinity : labelM * 1000 - firstToImage;
  const clearsFront = distanceMm > -Math.min(0, first.profile.sag(first.sd));
  return { distanceMm: clearsFront && distanceMm < INFINITE_OBJECT_MM ? distanceMm : null, estimated: true };
}
