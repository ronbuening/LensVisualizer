/**
 * Export model — one published position of a lens as plain rows that any file format can be written from.
 *
 * Every number comes from the prepared state, where gaps, cover plates, stop and clear radii are already resolved;
 * authored rows are never read. The writers beside this module only choose words and order.
 */

import type { RefractiveIndexReferenceLine, RuntimeLens } from "../../types/optics.js";
import { channelWavelengths } from "../chromatic/channels.js";
import { anchoredIndexAtWavelength } from "../chromatic/indexResolver.js";
import { LINE_NM } from "../chromatic/spectralLines.js";
import { eflAtPreparedState } from "../first-order/focusBreathing.js";
import { FLAT_R_THRESHOLD } from "../geometry/surfaceProfile.js";
import { wideOpenStopAtZoom } from "../state/apertureStop.js";
import { prepareRuntimeState } from "../state/runtimeAdapters.js";
import { halfFieldAtZoom } from "../state/stationTables.js";
import { evaluateAperture } from "../trace/aperture.js";
import type { CompiledLens, PreparedGeometry } from "../types.js";
import { publishedExportPosition } from "./exportPositions.js";
import type { ExportMedium, ExportModel, ExportNote, ExportPosition, ExportSurface } from "./exportTypes.js";
import { MAX_WRITTEN_FIELD_DEG } from "./text.js";

/** Lines a Zemax model glass and an Abbe number are defined at, whatever the primary wavelength is. */
const MODEL_LINES_NM = [LINE_NM.d, LINE_NM.F, LINE_NM.C, LINE_NM.g] as const;

/** A cement layer or a liquid ahead of the lens belongs to no element, and ingest numbers it rather than keep its name. */
const UNDRAWN_MEDIUM = "other medium";

/**
 * Spectral lines the elements state their indices for. A lens format has one primary wavelength, so more than one
 * line cannot be written there: an e or D index traced at d is another lens, off by up to 0.05 mm at the image.
 *
 * @param lens - compiled lens
 * @returns distinct lines in element order; `["d"]` for a lens without elements
 */
export function indexReferenceLines(lens: Pick<CompiledLens, "elements">): RefractiveIndexReferenceLine[] {
  const lines = new Set(lens.elements.map((element) => element.source.indexReference ?? "d"));
  return lines.size ? [...lines] : ["d"];
}

/**
 * Translate a published position into the neutral export model: wide open, aberration control at neutral.
 *
 * @param L - runtime lens
 * @param position - position from `exportPositions`, or its station indices
 * @param airApertures - keep only air apertures inside their gaps, as a lens file must, or all of them, which gives a
 *   table the same rows at every position
 * @returns rows in listed order, millimetres, with the notes that apply to this position
 * @throws RangeError when the source does not publish the position
 */
export function buildExportModel(
  L: RuntimeLens,
  position: Pick<ExportPosition, "zoomIndex" | "focusIndex">,
  airApertures: "inside-gap" | "all" = "inside-gap",
): ExportModel {
  const published = publishedExportPosition(L, position);
  const { zoomT, focusT } = published;
  const state = prepareRuntimeState(L, focusT, zoomT);
  const stopSemiDiameterMm = wideOpenStopAtZoom(zoomT, L);
  const lines = indexReferenceLines(state.lens);
  const { G, B, R, V } = channelWavelengths(lines[0]);
  const wavelengthsNm = [G, B, R, V];
  const halfFieldDeg = halfFieldAtZoom(zoomT, L);
  const outsideGap = (index: number) =>
    airApertures === "inside-gap" && airApertureOffset(state, index)?.inside === false;
  const surfaces = state.surfaces.flatMap((_, index) => {
    const row = surfaceRow(state, index, stopSemiDiameterMm, wavelengthsNm);
    return outsideGap(index) ? [row] : splitAtAirAperture(state, index, row);
  });
  const notes: ExportNote[] = [];
  if (state.lens.perspectiveControl) notes.push("movement-not-written");
  if (!published.distanceCertified) notes.push("estimated-object-distance");
  if (halfFieldDeg > MAX_WRITTEN_FIELD_DEG) notes.push("field-capped-at-89");
  if (state.surfaces.some((_, index) => outsideGap(index))) notes.push("air-aperture-not-written");
  return {
    state,
    position: published,
    stopSemiDiameterMm,
    name: L.source.name,
    wavelengthsNm,
    primaryLine: lines.length === 1 ? lines[0] : null,
    surfaces,
    focalLengthMm: eflAtPreparedState(state),
    halfFieldDeg,
    notes,
  };
}

/**
 * Abbe number and g partial dispersion of a medium at the d, F, C and g lines.
 *
 * @param medium - exported medium
 * @returns `vd` and Zemax's `dPgF`, the distance of P_gF from its normal line; null for a medium without dispersion
 */
export function mediumDispersion(medium: ExportMedium): { vd: number; dPgF: number } | null {
  const [nd, nF, nC, ng] = medium.modelIndices;
  if (nF === nC) return null;
  const vd = (nd - 1) / (nF - nC);
  return { vd, dPgF: (ng - nF) / (nF - nC) - (0.6438 - 0.001682 * vd) };
}

/* ── Surfaces ── */

/**
 * Station arithmetic leaves noise in the last digits of a published gap, 0.5550000000000002 for a printed 0.555.
 * Thirteen significant digits are more than any source prints and give the printed number back.
 */
function printedGap(mm: number): number {
  return Number(mm.toPrecision(13));
}

/** Axial step after a surface. A folded path has its own image plane; elsewhere the last gap ends on it. */
function gapAfter(state: PreparedGeometry, index: number): number {
  const surface = state.surfaces[index];
  const reachesImage = state.lens.flags.isFoldedOptics && index === state.surfaces.length - 1;
  return printedGap(reachesImage ? state.imgZ - surface.z : surface.d);
}

function surfaceRow(
  state: PreparedGeometry,
  index: number,
  stopSemiDiameterMm: number,
  wavelengthsNm: readonly number[],
): ExportSurface {
  const surface = state.surfaces[index];
  const isStop = index === state.lens.stop.surfaceIndex;
  const { semiDiameter } = evaluateAperture(state.traceGeometry, surface, 0, isStop ? stopSemiDiameterMm : undefined);
  return {
    label: surface.label,
    radius: Math.abs(surface.R) > FLAT_R_THRESHOLD ? null : surface.R,
    conic: surface.asphere?.K ?? 0,
    terms: Object.entries(surface.asphere ?? {})
      .filter(([key, coefficient]) => key !== "K" && coefficient)
      .map(([key, coefficient]) => ({ power: Number(key.slice(1)), coefficient }))
      .sort((a, b) => a.power - b.power),
    thickness: gapAfter(state, index),
    semiDiameter: semiDiameter ?? surface.sd,
    clips: semiDiameter !== null,
    isStop,
    ...exportMedium(state, index, wavelengthsNm),
    interaction: surface.diffractive ? "diffract" : surface.interaction.type,
    innerSemiDiameter: surface.innerSd ?? 0,
  };
}

/**
 * Where an extra aperture sits after its host surface. The tracer also tests a plane just outside its gap, where a
 * curved rim crosses it; a file of surfaces in order has no such place.
 */
function airApertureOffset(state: PreparedGeometry, index: number): { offset: number; inside: boolean } | null {
  const { airAperture } = state.surfaces[index];
  if (!airAperture) return null;
  const gap = gapAfter(state, index);
  const offset = printedGap(airAperture.offsetMm + (airAperture.from === "current" ? 0 : gap));
  return { offset, inside: offset >= 0 && offset <= gap };
}

/** The surface alone, or with a flat air row after it that splits its gap at an extra aperture. */
function splitAtAirAperture(state: PreparedGeometry, index: number, row: ExportSurface): ExportSurface[] {
  const { airAperture } = state.surfaces[index];
  const placed = airApertureOffset(state, index);
  if (!airAperture || !placed) return [row];
  return [
    { ...row, thickness: placed.offset },
    {
      label: airAperture.label,
      radius: null,
      conic: 0,
      terms: [],
      thickness: printedGap(row.thickness - placed.offset),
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
      indexAt: at,
    },
    statedIndex: surface.nd,
    statedLine: element?.indexReference ?? "d",
  };
}
