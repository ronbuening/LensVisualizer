/**
 * Comparison partner — the lens pane B opens with when a reader enters comparison without having chosen one.
 *
 * The nearest catalog lens of the same image format and kind (prime or zoom), by focal length, then maximum aperture,
 * then patent year. The focal length is the marketed one, or the prescription's design focal length for a lens that
 * was never marketed. It reads the lens summaries only, so it costs no prescription fetch.
 */

import { LENS_SUMMARIES } from "./lensSummaries.js";
import type { LensSummary } from "./lensSummaries.js";

/* Penalties on a scale where 1 is a factor of e in focal length. A different format or kind outweighs any focal
 * length gap within the catalog's range of ratios that still makes a sensible pair, so they act as tie groups. */
const FORMAT_MISMATCH = 3;
const KIND_MISMATCH = 2;
const APERTURE_WEIGHT = 0.5;
/* A decade apart costs as much as 1 % in focal length: the year only orders otherwise equal candidates. */
const YEAR_WEIGHT = 0.001;

interface PartnerTraits {
  /** Geometric mean of the focal range, mm. */
  focal: number;
  /** Long end over short end; 1 for a prime. */
  zoomRatio: number;
  fNumber: number | undefined;
  format: LensSummary["imageFormat"];
  year: number | undefined;
  group: string | undefined;
}

function traitsOf(summary: LensSummary | undefined): PartnerTraits | null {
  const focalLength = summary?.focalLengthMarketing ?? summary?.focalLengthDesign;
  if (!summary || focalLength === undefined) return null;
  const [short, long] = typeof focalLength === "number" ? [focalLength, focalLength] : focalLength;
  if (!(short > 0) || !(long > 0)) return null;
  const nominal = Array.isArray(summary.nominalFno) ? summary.nominalFno[0] : summary.nominalFno;
  return {
    focal: Math.sqrt(short * long),
    zoomRatio: long / short,
    fNumber: summary.apertureMarketing ?? summary.apertureDesign ?? nominal,
    format: summary.imageFormat,
    year: summary.patentYear,
    group: summary.opticalConfiguration?.groupKey,
  };
}

function distance(a: PartnerTraits, b: PartnerTraits): number {
  const isZoom = (traits: PartnerTraits) => traits.zoomRatio > 1;
  let d = Math.abs(Math.log(a.focal / b.focal)) + Math.abs(Math.log(a.zoomRatio / b.zoomRatio));
  if (!a.format || a.format !== b.format) d += FORMAT_MISMATCH;
  if (isZoom(a) !== isZoom(b)) d += KIND_MISMATCH;
  if (a.fNumber && b.fNumber) d += APERTURE_WEIGHT * Math.abs(Math.log(a.fNumber / b.fNumber));
  if (a.year && b.year) d += YEAR_WEIGHT * Math.abs(a.year - b.year);
  return d;
}

/**
 * The closest lens among `candidateKeys`, or null when there is no other lens to offer.
 * A lens with no focal length on file gets its neighbor in catalog order, which is usually its maker's next lens.
 * Another configuration of the same lens (a built-in extender in or out) is never suggested.
 */
export function suggestComparisonPartner(
  lensKey: string,
  candidateKeys: readonly string[],
  summaries: Readonly<Record<string, LensSummary>> = LENS_SUMMARIES,
): string | null {
  const own = traitsOf(summaries[lensKey]);
  const ownGroup = summaries[lensKey]?.opticalConfiguration?.groupKey;
  const others = candidateKeys.filter((key) => {
    if (key === lensKey) return false;
    const group = summaries[key]?.opticalConfiguration?.groupKey;
    return ownGroup === undefined || group !== ownGroup;
  });
  if (others.length === 0) return null;

  let best: string | null = null;
  let bestDistance = Infinity;
  if (own) {
    for (const key of others) {
      const traits = traitsOf(summaries[key]);
      if (!traits) continue;
      const d = distance(own, traits);
      /* Strictly less: candidates come in catalog order, which settles a tie. */
      if (d < bestDistance) {
        best = key;
        bestDistance = d;
      }
    }
  }
  if (best !== null) return best;
  const index = candidateKeys.indexOf(lensKey);
  return others.find((key) => candidateKeys.indexOf(key) > index) ?? others[0];
}
