/** Chromatic channel order and the spectral line each channel is traced at; `chromaticChannelText.ts` words them. */

import type { ChromaticChannel, RefractiveIndexReferenceLine } from "../../types/optics.js";
import { LINE_NM } from "./spectralLines.js";

export interface ChromaticChannelMetadata {
  id: ChromaticChannel;
  displayLabel: ChromaticChannel;
  spectralLine: "C" | "d" | "F" | "g";
  wavelengthNm: number;
  eLine: ChromaticChannelLine;
}

export const CHROMATIC_CHANNEL_ORDER = Object.freeze(["R", "G", "B", "V"] as const);

const VIOLET_CHANNEL = Object.freeze({
  spectralLine: "g" as const,
  wavelengthNm: LINE_NM.g,
});

export const CHROMATIC_CHANNEL_METADATA: Readonly<Record<ChromaticChannel, ChromaticChannelMetadata>> = Object.freeze({
  R: Object.freeze({
    id: "R",
    displayLabel: "R",
    spectralLine: "C",
    wavelengthNm: LINE_NM.C,
    eLine: Object.freeze({
      spectralLine: "C′",
      wavelengthNm: LINE_NM.CPrime,
    }),
  }),
  G: Object.freeze({
    id: "G",
    displayLabel: "G",
    spectralLine: "d",
    wavelengthNm: LINE_NM.d,
    eLine: Object.freeze({
      spectralLine: "e",
      wavelengthNm: LINE_NM.e,
    }),
  }),
  B: Object.freeze({
    id: "B",
    displayLabel: "B",
    spectralLine: "F",
    wavelengthNm: LINE_NM.F,
    eLine: Object.freeze({
      spectralLine: "F′",
      wavelengthNm: LINE_NM.FPrime,
    }),
  }),
  V: Object.freeze({
    id: "V",
    displayLabel: "V",
    ...VIOLET_CHANNEL,
    eLine: VIOLET_CHANNEL,
  }),
});

export interface ChromaticChannelLine {
  spectralLine: string;
  wavelengthNm: number;
}

/** The spectral line and wavelength a channel is traced at in the authored reference convention. */
export function chromaticChannelLine(
  channel: ChromaticChannel,
  reference: RefractiveIndexReferenceLine = "d",
): ChromaticChannelLine {
  const metadata = CHROMATIC_CHANNEL_METADATA[channel];
  if (reference === "D" && channel === "G") {
    return {
      spectralLine: "D",
      wavelengthNm: LINE_NM.D,
    };
  }
  return reference === "e" ? metadata.eLine : metadata;
}

/** Physical wavelengths of the four channels in the authored reference convention. */
export function channelWavelengths(
  reference: RefractiveIndexReferenceLine,
): Readonly<Record<ChromaticChannel, number>> {
  return Object.freeze(
    Object.fromEntries(
      CHROMATIC_CHANNEL_ORDER.map((channel) => [channel, chromaticChannelLine(channel, reference).wavelengthNm]),
    ),
  ) as Readonly<Record<ChromaticChannel, number>>;
}

/** The trace channel remains keyed to C/d/F/g even in a lens with native e-line elements. */
export const CHROMATIC_CHANNEL_WAVELENGTH_NM = channelWavelengths("d");
/** Native e-line material resolution uses C′/e/F′/g, preserving its authored reference index. */
export const E_LINE_CHANNEL_WAVELENGTH_NM = channelWavelengths("e");
/** Historical sodium-reference elements use C/D/F/g. */
export const D_LINE_CHANNEL_WAVELENGTH_NM = channelWavelengths("D");

/**
 * Reference line a lens's chromatic channels are traced at.
 *
 * @param elements - the lens's glass elements
 * @returns the shared reference, or d-line labels for a lens that mixes references
 */
export function lensChromaticReference(
  elements: readonly { indexReference?: RefractiveIndexReferenceLine }[],
): RefractiveIndexReferenceLine {
  const reference = elements[0]?.indexReference ?? "d";
  return elements.every((element) => (element.indexReference ?? "d") === reference) ? reference : "d";
}

/** Spectral-line names of the four channels in trace order, e.g. "C, d, F, and g" or "C′, e, F′, and g". */
export function chromaticChannelLineList(reference: RefractiveIndexReferenceLine = "d"): string {
  const [first, second, third, last] = CHROMATIC_CHANNEL_ORDER.map(
    (channel) => chromaticChannelLine(channel, reference).spectralLine,
  );
  return `${first}, ${second}, ${third}, and ${last}`;
}

export function chromaticChannelIndexLabel(
  channel: ChromaticChannel,
  reference: RefractiveIndexReferenceLine = "d",
): string {
  return `n${chromaticChannelLine(channel, reference).spectralLine}`;
}
