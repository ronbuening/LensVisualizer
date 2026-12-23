/** Reader-facing names of the wavelengths the color channels are traced at. */
import { chromaticChannelLine } from "../../optics/chromatic.js";
import type { ChromaticChannel, RefractiveIndexReferenceLine } from "../../types/optics.js";
import { msg } from "../../i18n/msg.js";

function lineValues(channel: ChromaticChannel, reference: RefractiveIndexReferenceLine) {
  const { spectralLine, wavelengthNm } = chromaticChannelLine(channel, reference);
  return { line: spectralLine, wavelength: wavelengthNm.toFixed(1) };
}

/** Name a channel's spectral line and wavelength, e.g. "C-line 656.3 nm". */
export function chromaticChannelWavelengthLabel(
  channel: ChromaticChannel,
  reference: RefractiveIndexReferenceLine = "d",
): string {
  return msg("diagram.channel.line", lineValues(channel, reference));
}

/** Name a channel's color, spectral line and wavelength, e.g. "red C-line (C-line 656.3 nm)". */
export function chromaticChannelName(channel: ChromaticChannel, reference: RefractiveIndexReferenceLine = "d"): string {
  const values = lineValues(channel, reference);
  switch (channel) {
    case "R":
      return msg("diagram.channel.red", values);
    case "G":
      return reference === "D" ? msg("diagram.channel.sodium", values) : msg("diagram.channel.green", values);
    case "B":
      return msg("diagram.channel.blue", values);
    case "V":
      return msg("diagram.channel.violet", values);
  }
}
