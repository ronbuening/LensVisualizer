/**
 * Optics formatting helpers — small presentation strings for distance, f-number and Petzval values.
 *
 * Kept in the pure optics layer so analysis displays share unit conventions without importing React components.
 */

import { focusDistanceAt, isFiniteOnlyFocus, isInfinityFocus } from "../state/focusDistance.js";
import { modeledFocusDistanceAt } from "../state/fieldAdapters.js";
import type { CanonicalLens } from "../prescription/canonical.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { ParaxialWorkingFNumberResult } from "./fNumber.js";

/**
 * Format an f-number as the aperture control shows it: hundredth-stop patent apertures keep their
 * precision while whole stops stay compact.
 *
 * @param f - f-number
 * @returns number text without the "f/" prefix, e.g. "1.45", "2.8", "16"
 */
export function formatFNumber(f: number): string {
  const rounded = Math.round(f * 100) / 100;
  if (Number.isInteger(rounded)) return rounded < 10 ? rounded.toFixed(1) : String(rounded);
  return rounded.toFixed(2).replace(/0$/, "");
}

/** Difference from the marked f-number past which a readout names the paraxial working one. */
const PARAXIAL_WORKING_NOTE_DIFFERENCE = 0.05;

/**
 * Whether a readout should name the paraxial working f-number beside the marked one: it differs from it, or the
 * state has none, which is shown as such rather than as the marked f-number.
 *
 * @param result - paraxial working f-number result
 * @param fNumber - marked f-number
 * @returns true when the readout names it
 */
export function showsParaxialWorkingFNumber(result: ParaxialWorkingFNumberResult, fNumber: number): boolean {
  return result.status === "unavailable" || Math.abs(result.value - fNumber) > PARAXIAL_WORKING_NOTE_DIFFERENCE;
}

/** Share by which the design f-number may differ from the marketed one before the readout names both. */
const MARKETED_APERTURE_NOTE_FRACTION = 0.005;

/**
 * Marketed f-number to show beside the wide-open readout. The stop opens to the source's design f-number, which a
 * maker rounds for the name on the barrel; a variable-aperture zoom markets a range, so it gets no single note.
 *
 * @param data - lens data carrying `apertureMarketing` and `nominalFno`
 * @param fNumber - current f-number
 * @param wideOpen - wide-open f-number at the current zoom
 * @returns the f-number to name, e.g. "f/1.2"; empty when stopped down or when the two agree
 */
export function marketedApertureNote(
  data: Pick<CanonicalLens, "catalog" | "aperture" | "zoom">,
  fNumber: number,
  wideOpen: number,
): string {
  const marketed = data.catalog.fNumber?.marketing;
  if (marketed === undefined || (data.aperture.nominalFNumber === undefined && data.zoom !== undefined)) return "";
  if (Math.abs(fNumber - wideOpen) > 1e-6 * wideOpen) return "";
  if (Math.abs(wideOpen / marketed - 1) <= MARKETED_APERTURE_NOTE_FRACTION) return "";
  return `f/${formatFNumber(marketed)}`;
}

/**
 * The object distance a focus label reports: where the prepared state is paraxially in focus, or the slider
 * convention where no modeled distance is available.
 *
 * @param t - normalized focus slider, 0 at the far end and 1 at the close end
 * @param L - runtime lens object
 * @param zoomT - normalized zoom slider
 * @param aberrationT - normalized aberration control position
 * @returns object-to-image distance in metres; `Infinity` at or beyond infinity; `null` when none is defined
 */
export function focusLabelDistanceM(t: number, L: RuntimeLens, zoomT = 0, aberrationT = 0): number | null {
  if (isInfinityFocus(L, t)) return Infinity;
  const modeled = modeledFocusDistanceAt(t, L, zoomT, aberrationT);
  return isFiniteOnlyFocus(L) ? modeled : (modeled ?? focusDistanceAt(t, L, zoomT));
}

/**
 * Format an object distance as a focus label.
 *
 * @param distanceM - object-to-image distance in metres; `Infinity` for infinity
 * @returns compact distance string in kilometres, metres or centimetres, or infinity
 */
export function formatDistanceM(distanceM: number): string {
  if (distanceM === Infinity) return "\u221e";
  if (distanceM >= 1000) return `${(distanceM / 1000).toFixed(distanceM >= 10_000 ? 0 : 1)} km`;
  if (distanceM >= 100) return `${Math.round(distanceM)} m`;
  if (distanceM >= 10) return `${distanceM.toFixed(1)} m`;
  if (distanceM >= 1) return `${distanceM.toFixed(2)} m`;
  return `${(distanceM * 100).toFixed(0)} cm`;
}

/** A maker's figure for each end of a zoom, as text. */
export interface MarketedEnds {
  wide: string;
  tele: string;
}

/** Share by which the maker's minimum focus distance may differ from the close-focus label before the readout names it. */
const MARKETED_CLOSE_FOCUS_NOTE_FRACTION = 0.02;

/**
 * Marketed minimum focus distance to show beside the focus readout at the close end. The label reports where the
 * model focuses, usually a source state; the maker's production figure can be nearer, so the readout names both.
 * A `[wide, tele]` figure is compared with its own end at the zoom extremes; between them the readout names both
 * ends only when the label falls outside them. It never joins them into a range: some zooms focus nearest in between.
 *
 * @param data - lens data carrying `catalog.closeFocusM.marketing`
 * @param focusT - current focus slider position
 * @param labelDistanceM - the close-focus label distance in metres, from `focusLabelDistanceM`
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @returns the distance to name, e.g. "10 cm", or both ends' distances; empty away from the close end or when the two
 *   agree
 */
export function marketedCloseFocusNote(
  data: Pick<CanonicalLens, "catalog">,
  focusT: number,
  labelDistanceM: number | null,
  zoomT = 0,
): string | MarketedEnds {
  const marketed = data.catalog.closeFocusM?.marketing;
  if (marketed === undefined || focusT < 1 - 1e-9 || labelDistanceM === null || !Number.isFinite(labelDistanceM))
    return "";
  const agrees = (value: number) => Math.abs(value / labelDistanceM - 1) <= MARKETED_CLOSE_FOCUS_NOTE_FRACTION;
  const note = (value: number) => (agrees(value) ? "" : formatDistanceM(value));
  if (!Array.isArray(marketed)) return note(marketed);
  const [wide, tele] = marketed;
  if (zoomT <= 1e-9) return note(wide);
  if (zoomT >= 1 - 1e-9) return note(tele);
  const low = Math.min(wide, tele) * (1 - MARKETED_CLOSE_FOCUS_NOTE_FRACTION);
  const high = Math.max(wide, tele) * (1 + MARKETED_CLOSE_FOCUS_NOTE_FRACTION);
  if (labelDistanceM >= low && labelDistanceM <= high) return "";
  return { wide: formatDistanceM(wide), tele: formatDistanceM(tele) };
}

/**
 * Format a normalized focus slider as user-facing object distance.
 *
 * @param t - normalized focus slider, 0 at the far end and 1 at the close end
 * @param L - runtime lens object
 * @param zoomT - normalized zoom slider
 * @param aberrationT - normalized aberration control position
 * @returns compact distance string, infinity, or a dash when no distance is defined
 */
export function formatDist(t: number, L: RuntimeLens, zoomT = 0, aberrationT = 0): string {
  const d = focusLabelDistanceM(t, L, zoomT, aberrationT);
  return d === null ? "\u2014" : formatDistanceM(d);
}

/** Petzval sums smaller than this (mm⁻¹) are shown as a flat field: a sum of 0 and an infinite radius. */
const PETZVAL_FLAT_THRESHOLD = 1e-6;
const SUPERSCRIPT_DIGITS = "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079";

/**
 * Format a signed Petzval sum to three significant figures.
 *
 * Catalog sums run from about 2e-6 to 6e-2 mm⁻¹, so a fixed number of decimals would show the flattest fields as zero.
 *
 * @param P - Petzval sum in reciprocal millimeters
 * @returns display string such as "+0.00529 mm⁻¹", in powers of ten below 0.001 ("−1.04×10⁻⁵ mm⁻¹")
 */
export function formatPetzvalSum(P: number): string {
  const unit = "mm\u207b\u00b9";
  const magnitude = Math.abs(P);
  if (magnitude < PETZVAL_FLAT_THRESHOLD) return `0 ${unit}`;
  const sign = P < 0 ? "\u2212" : "+";
  const decimals = magnitude.toPrecision(3);
  // Compare the rounded value, so that 0.0009996 reads 0.00100 and not 1.00×10⁻³.
  if (Number(decimals) >= 1e-3) return `${sign}${decimals} ${unit}`;
  const [mantissa, exponent] = magnitude.toExponential(2).split("e-");
  const power = [...exponent].map((digit) => SUPERSCRIPT_DIGITS[Number(digit)]).join("");
  return `${sign}${mantissa}\u00d710\u207b${power} ${unit}`;
}

/**
 * Format Petzval curvature as a signed radius.
 *
 * @param P - Petzval curvature in reciprocal millimeters
 * @param subscript - whether to use the R_petz label
 * @returns display string in millimeters, or infinity for near-zero curvature
 */
export function formatPetzvalRadius(P: number, subscript = true): string {
  const label = subscript ? "R\u209a\u209c\u2093" : "R";
  if (Math.abs(P) < PETZVAL_FLAT_THRESHOLD) return `${label} = \u221e`;
  const R = 1 / P;
  const absR = Math.abs(R);
  const formatted = absR < 10 ? absR.toFixed(1) : Math.round(absR).toString();
  return `${label} = ${R < 0 ? "\u2212" : ""}${formatted} mm`;
}
