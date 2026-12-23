import { describe, expect, it } from "vitest";
import {
  chromaticChannelName,
  chromaticChannelWavelengthLabel,
  chromaticLineList,
} from "../../../../src/components/display/chromaticChannelText.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../../../src/optics/chromatic.js";

describe("chromatic channel text", () => {
  it("names each channel's line and wavelength in the lens's reference convention", () => {
    expect(CHROMATIC_CHANNEL_ORDER.map((channel) => chromaticChannelWavelengthLabel(channel))).toEqual([
      "C-line 656.3 nm",
      "d-line 587.6 nm",
      "F-line 486.1 nm",
      "g-line 435.8 nm",
    ]);
    expect(CHROMATIC_CHANNEL_ORDER.map((channel) => chromaticChannelWavelengthLabel(channel, "e"))).toEqual([
      "C′-line 643.8 nm",
      "e-line 546.1 nm",
      "F′-line 480.0 nm",
      "g-line 435.8 nm",
    ]);
    expect(chromaticChannelWavelengthLabel("G", "D")).toBe("D-line 589.3 nm");
  });

  it("lists the lines of a reference convention", () => {
    expect(chromaticLineList()).toBe("C, d, F, and g");
    expect(chromaticLineList("e")).toBe("C′, e, F′, and g");
    expect(chromaticLineList("D")).toBe("C, D, F, and g");
  });

  it("adds the color, which for the sodium line is the lamp", () => {
    expect(chromaticChannelName("G")).toBe("green d-line (d-line 587.6 nm)");
    expect(chromaticChannelName("G", "e")).toBe("green e-line (e-line 546.1 nm)");
    expect(chromaticChannelName("G", "D")).toBe("sodium D-line (D-line 589.3 nm)");
    expect(chromaticChannelName("V")).toBe("violet g-line secondary-spectrum probe (g-line 435.8 nm)");
  });
});
