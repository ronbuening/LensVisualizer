/**
 * Teleconverter fit rules — whether a converter can be mounted on a host lens, and the axial spacing that results.
 *
 * Import-free on purpose: `scripts/generate-build-metadata.mjs` loads this file under plain Node (type stripping
 * only, no `.js` → `.ts` resolution) to precompute each converter's host list, so the runtime predicate and the
 * build-time list cannot diverge. Every import here must stay `import type`.
 *
 * All spacing is air-equivalent. A converter is positioned by its virtual object — the host's native image plane,
 * `masterImageDistanceMm` behind the converter's first vertex — so hosts that list a sensor cover plate and hosts
 * that fold it into their back focus resolve to the same junction.
 */

import type { CanonicalLens, CanonicalTeleconverter } from "./canonical.js";
import type { LensData, RearPlateData } from "../../types/optics.js";
import type {
  TeleconverterCompatibility,
  TeleconverterData,
  TeleconverterGeometry,
} from "../../types/teleconverter.js";

/** Prefix of every composed converter surface label; reserved in authored lens data. */
export const TELECONVERTER_LABEL_PREFIX = "TC";

export function rearPlateSurfaceLabels(index: number): [string, string] {
  return [`RP${index + 1}a`, `RP${index + 1}b`];
}

/** Smallest air gap accepted at the junction and behind the converter; below this the glass is in contact. */
export const MIN_TELECONVERTER_GAP_MM = 0.1;

/** Host fields the fit rules read; satisfied by both defaulted `LensData` and raw `LensDataInput` modules. */
export type TeleconverterHost = Pick<
  LensData,
  | "key"
  | "lensMounts"
  | "acceptsTeleconverters"
  | "attachedTeleconverter"
  | "opticalPath"
  | "projection"
  | "focusRange"
  | "perspectiveControl"
  | "nominalFno"
  | "surfaces"
  | "rearPlates"
  | "var"
  | "aberrationControl"
>;

/** Only fit facts cross this boundary; no source-preserving file view is constructed. */
function hostFacts(host: TeleconverterHost | CanonicalLens): TeleconverterHost {
  if (!("kind" in host)) return host;
  return {
    key: host.key,
    lensMounts: host.catalog.lensMounts,
    acceptsTeleconverters: host.catalog.acceptsTeleconverters,
    opticalPath: host.opticalPath,
    projection: host.projection,
    focusRange: host.focus.range,
    perspectiveControl: host.perspectiveControl,
    nominalFno: host.aperture.nominalFNumber ?? host.zoom?.stations.map((station) => station.nominalFNumber!),
    surfaces: host.surfaces as unknown as TeleconverterHost["surfaces"],
    rearPlates: host.rearPlates,
    var: Object.fromEntries(host.gaps.map((gap) => [gap.surface, gap.values])) as TeleconverterHost["var"],
    aberrationControl: host.aberrationControl
      ? {
          label: host.aberrationControl.label,
          var: Object.fromEntries(host.aberrationControl.gaps.map((gap) => [gap.surface, gap.values])),
        }
      : undefined,
  };
}
function converterFacts(
  tc: TeleconverterData | CanonicalTeleconverter,
): Pick<
  TeleconverterData,
  | "key"
  | "lensMounts"
  | "universal"
  | "minHostFno"
  | "incompatibleLensKeys"
  | "masterImageDistanceMm"
  | "surfaces"
  | "rearPlates"
> {
  return "kind" in tc
    ? {
        ...tc,
        lensMounts: tc.catalog.lensMounts,
        minHostFno: tc.minHostFNumber,
        surfaces: tc.surfaces as unknown as TeleconverterData["surfaces"],
      }
    : tc;
}

/**
 * Sum of the air-equivalent distances of a plate stack: Σ(t/n + gapAfter).
 *
 * Adding the physical gap before the first plate gives the legacy folded back-focus value, so migrations can check
 * that paraxial focus is unchanged.
 *
 * @param plates - authored rear plates
 * @returns air-equivalent length of the plates and trailing gaps in mm
 */
export function rearPlateAirEquivalentMm(plates: readonly RearPlateData[]): number {
  return plates.reduce((sum, plate) => sum + plate.thicknessMm / plate.nd + plate.gapAfterMm, 0);
}

/** Collect every finite thickness in a scalar, focus vector, or zoom table of focus vectors. */
function collectThicknesses(range: unknown, out: number[]): void {
  if (typeof range === "number") {
    if (Number.isFinite(range)) out.push(range);
  } else if (Array.isArray(range)) {
    for (const entry of range) collectThicknesses(entry, out);
  }
}

/**
 * Every authored thickness of the host's last gap: the scalar `d` plus each focus, zoom and aberration-control entry.
 *
 * @param host - host lens data
 * @returns authored last-gap thicknesses in mm; empty when the host has no surfaces
 */
function hostLastGapThicknesses(host: TeleconverterHost): number[] {
  const last = host.surfaces[host.surfaces.length - 1];
  if (!last) return [];
  const values: number[] = [];
  collectThicknesses(last.d, values);
  collectThicknesses(host.var?.[last.label], values);
  collectThicknesses(host.aberrationControl?.var?.[last.label], values);
  return values;
}

/** A plain ring in air: flat, not the iris, and with no optical or folded role. Reads canonical and file surfaces. */
function isAirStop(surface: TeleconverterHost["surfaces"][number], before: typeof surface): boolean {
  const opensIntoAir = (row: typeof surface) =>
    "medium" in row ? (row as { medium: unknown }).medium === null : row.nd === 1 && row.elemId === 0;
  /* A canonical flat is not a number; a file view's is a very large one. */
  const flat = typeof surface.R !== "number" || Math.abs(surface.R) > 1e10;
  return (
    flat &&
    surface.label !== "STO" &&
    surface.interaction === undefined &&
    surface.innerSd === undefined &&
    surface.diffractive === undefined &&
    opensIntoAir(surface) &&
    opensIntoAir(before)
  );
}

/**
 * Count the host's trailing air stops that a mounted converter passes through.
 *
 * A fixed ring near the mount can stand behind the converter's first vertex. When every converter rim is smaller than
 * its opening, the converter's glass sits inside the ring and the ring blocks nothing, so composition leaves it out.
 * A ring ahead of the converter stays. One the glass cannot pass also stays, and the pair then fails the clearance
 * rule. Only rings between fixed gaps qualify.
 *
 * @param host - host fit facts, with no rear plate ahead of the converter
 * @param tc - converter fit facts
 * @returns number of trailing host surfaces to leave out
 */
function countPassedAirStops(host: TeleconverterHost, tc: ReturnType<typeof converterFacts>): number {
  const { surfaces } = host;
  const varies = (label: string) => label in (host.var ?? {}) || label in (host.aberrationControl?.var ?? {});
  const widestRim = Math.max(...tc.surfaces.map((surface) => surface.rimExtensionSd ?? surface.sd));
  let toImage = rearPlateAirEquivalentMm(host.rearPlates ?? []);
  let count = 0;
  for (let i = surfaces.length - 1; i > 0; i--) {
    const stop = surfaces[i];
    const before = surfaces[i - 1];
    toImage += stop.d;
    if (!isAirStop(stop, before) || varies(stop.label) || varies(before.label)) break;
    if (toImage - tc.masterImageDistanceMm >= MIN_TELECONVERTER_GAP_MM || !(stop.sd > widestRim)) break;
    count++;
  }
  return count;
}

/**
 * Remove trailing air stops and close the space they stood in.
 *
 * @param surfaces - host surfaces, front to back
 * @param count - trailing surfaces to remove
 * @returns the remaining surfaces; the last one's gap now reaches where the removed ones' did
 */
export function withoutTrailingAirStops<Surface extends { d: number }>(
  surfaces: readonly Surface[],
  count: number,
): Surface[] {
  const kept = surfaces.slice(0, surfaces.length - count);
  const last = kept[kept.length - 1];
  kept[kept.length - 1] = { ...last, d: surfaces.slice(-count).reduce((sum, stop) => sum + stop.d, last.d) };
  return kept;
}

/**
 * Split a host's rear plates into those ahead of the converter and those behind it.
 *
 * `rearPlates` holds two kinds of plate. Camera-side cover glass sits within a few millimetres of the image and stays
 * behind the converter. A lens-side drop-in filter sits tens of millimetres ahead, belongs to the lens, and stays in
 * front of the converter. A plate is ahead when its rear face is at least `masterImageDistanceMm` (air-equivalent)
 * from the image, i.e. at or in front of the converter's first vertex; because that distance only shrinks toward the
 * image, the plates ahead are always a leading run.
 *
 * @param plates - host rear plates, ordered lens → image
 * @param masterImageDistanceMm - converter's virtual object distance
 * @returns the count ahead, the air-equivalent distance from the last one's rear face to the image, and the
 *   air-equivalent length of the plates behind
 */
function splitRearPlates(
  plates: readonly RearPlateData[],
  masterImageDistanceMm: number,
): { ahead: number; lastAheadRearFaceToImage: number; behindAirEq: number } {
  /* Walk image → lens accumulating each rear face's distance to the image. */
  let rearFaceToImage = 0;
  for (let i = plates.length - 1; i >= 0; i--) {
    const behindAirEq = rearFaceToImage;
    rearFaceToImage += plates[i].gapAfterMm;
    if (rearFaceToImage >= masterImageDistanceMm) {
      return { ahead: i + 1, lastAheadRearFaceToImage: rearFaceToImage, behindAirEq };
    }
    rearFaceToImage += plates[i].thicknessMm / plates[i].nd;
  }
  return { ahead: 0, lastAheadRearFaceToImage: 0, behindAirEq: rearFaceToImage };
}

/**
 * Axial spacing of a host + converter system.
 *
 * With every host plate behind the converter:
 *   junction gap = host back focus (air) − `masterImageDistanceMm`
 * With lens-side plates ahead, the host's last gap still ends at the first plate and the junction follows the last
 * plate ahead:
 *   junction gap = that plate's rear face to the image (air) − `masterImageDistanceMm`
 * Either way:
 *   final gap    = converter back focus (air) − host plates behind the converter (air)
 *
 * @param host - host lens data
 * @param tc - teleconverter data
 * @returns plate split, junction spacing, final gap and image-plane extension in mm
 */
export function teleconverterGeometry(
  input: TeleconverterHost | CanonicalLens,
  converter: TeleconverterData | CanonicalTeleconverter,
): TeleconverterGeometry {
  const facts = hostFacts(input);
  const tc = converterFacts(converter);
  const hostPlates = facts.rearPlates ?? [];
  const split = splitRearPlates(hostPlates, tc.masterImageDistanceMm);
  const passedAirStops = split.ahead > 0 ? 0 : countPassedAirStops(facts, tc);
  const host =
    passedAirStops > 0 ? { ...facts, surfaces: withoutTrailingAirStops(facts.surfaces, passedAirStops) } : facts;
  const lastGaps = hostLastGapThicknesses(host);

  let lastGapShiftMm = 0;
  let plateJunctionGapMm: number | null = null;
  let minJunctionGapMm: number;
  if (split.ahead > 0) {
    plateJunctionGapMm = split.lastAheadRearFaceToImage - tc.masterImageDistanceMm;
    const plateGap = hostPlates[split.ahead - 1].gapAfterMm;
    const gaps = [plateGap];
    collectThicknesses(host.var?.[rearPlateSurfaceLabels(split.ahead - 1)[1]], gaps);
    minJunctionGapMm = plateJunctionGapMm + (Math.min(...gaps) - plateGap);
  } else {
    lastGapShiftMm = rearPlateAirEquivalentMm(hostPlates) - tc.masterImageDistanceMm;
    minJunctionGapMm = lastGaps.length > 0 ? Math.min(...lastGaps) + lastGapShiftMm : -Infinity;
  }

  const tcLast = tc.surfaces[tc.surfaces.length - 1];
  const tcAirBackFocus = (tcLast?.d ?? 0) + rearPlateAirEquivalentMm(tc.rearPlates ?? []);
  let tcVertexLength = 0;
  for (let i = 0; i < tc.surfaces.length - 1; i++) tcVertexLength += tc.surfaces[i].d;

  return {
    platesAhead: split.ahead,
    lastGapShiftMm,
    plateJunctionGapMm,
    minJunctionGapMm,
    finalGapMm: tcAirBackFocus - split.behindAirEq,
    extensionMm: tcVertexLength + tcAirBackFocus - tc.masterImageDistanceMm,
    ...(passedAirStops > 0 ? { passedAirStops } : {}),
  };
}

/**
 * Decide whether a converter can be mounted on a host lens.
 *
 * Fit needs a shared mount and either a universal converter or a host that declares acceptance. The remaining rules
 * reject systems the engine cannot compose faithfully: finite-only hosts, folded paths, fisheye projections, perspective-control
 * movement (the converter is camera-fixed while the movement model poses the whole prescription), and any state
 * where the glass would touch — including a host plate the converter's body would have to occupy.
 *
 * @param host - host lens data (defaulted or raw)
 * @param tc - teleconverter data
 * @returns the composed spacing when compatible, otherwise the first failing rule
 */
export function teleconverterCompatibility(
  input: TeleconverterHost | CanonicalLens,
  converter: TeleconverterData | CanonicalTeleconverter,
): TeleconverterCompatibility {
  const host = hostFacts(input);
  const tc = converterFacts(converter);
  if (host.focusRange !== undefined) return { ok: false, reason: "finite-focus-host" };
  const hostMounts: readonly string[] = host.lensMounts ?? [];
  if (!tc.lensMounts.some((mount) => hostMounts.includes(mount))) return { ok: false, reason: "mount" };
  if (host.attachedTeleconverter) return { ok: false, reason: "stacked" };
  if (tc.universal !== true && host.acceptsTeleconverters !== true) return { ok: false, reason: "not-declared" };
  if (tc.incompatibleLensKeys?.includes(host.key)) return { ok: false, reason: "excluded" };

  const folded =
    host.opticalPath !== undefined ||
    host.surfaces.some((surface) => surface.interaction !== undefined && surface.interaction.type !== "refract");
  if (folded) return { ok: false, reason: "folded-host" };
  if (host.projection !== undefined && host.projection.kind !== "rectilinear") {
    return { ok: false, reason: "projection" };
  }
  if (host.perspectiveControl !== undefined) return { ok: false, reason: "perspective-control" };

  if (tc.minHostFno !== undefined) {
    const fastest = Array.isArray(host.nominalFno) ? Math.min(...host.nominalFno) : host.nominalFno;
    /* A tiny tolerance keeps a host at exactly the limit from failing on float noise. */
    if (typeof fastest === "number" && fastest < tc.minHostFno - 1e-9) return { ok: false, reason: "host-too-fast" };
  }

  const geometry = teleconverterGeometry(input, converter);
  if (!(geometry.minJunctionGapMm >= MIN_TELECONVERTER_GAP_MM) || !(geometry.finalGapMm >= MIN_TELECONVERTER_GAP_MM)) {
    return { ok: false, reason: "clearance" };
  }
  return { ok: true, geometry };
}
