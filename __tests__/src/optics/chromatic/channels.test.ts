import { describe, expect, it } from "vitest";
import {
  CHROMATIC_CHANNEL_WAVELENGTH_NM,
  E_LINE_CHANNEL_WAVELENGTH_NM,
  CHROMATIC_CHANNEL_ORDER,
  chromaticChannelIndexLabel,
  chromaticChannelLineList,
  lensChromaticReference,
} from "../../../../src/optics/chromatic/channels.js";

import { CHROMATIC_CHANNEL_WAVELENGTH_NM as publicWavelengths } from "../../../../src/optics/chromatic/channels.js";
import { CHROMATIC_CHANNEL_WAVELENGTH_NM as resolverWavelengths } from "../../../../src/optics/chromatic/channels.js";
import { LINE_NM } from "../../../../src/optics/chromatic/spectralLines.js";

describe("chromatic channel metadata", () => {
  it("keeps the public channel order and spectral-line labels stable", () => {
    expect(CHROMATIC_CHANNEL_ORDER).toEqual(["R", "G", "B", "V"]);
  });

  it("shares the trace wavelengths while retaining the native e-line material wavelengths", () => {
    expect(publicWavelengths).toBe(CHROMATIC_CHANNEL_WAVELENGTH_NM);
    expect(resolverWavelengths).toBe(CHROMATIC_CHANNEL_WAVELENGTH_NM);
    expect(Object.values(publicWavelengths)).toEqual([LINE_NM.C, LINE_NM.d, LINE_NM.F, LINE_NM.g]);
    expect(Object.values(E_LINE_CHANNEL_WAVELENGTH_NM)).toEqual([LINE_NM.CPrime, LINE_NM.e, LINE_NM.FPrime, LINE_NM.g]);
  });

  it("maps display channels to index labels used by inspector readouts", () => {
    expect(chromaticChannelIndexLabel("R")).toBe("nC");
    expect(chromaticChannelIndexLabel("G")).toBe("nd");
    expect(chromaticChannelIndexLabel("B")).toBe("nF");
    expect(chromaticChannelIndexLabel("V")).toBe("ng");
  });

  it("names the C′/e/F′ lines for a lens whose elements are all e-referenced", () => {
    expect(lensChromaticReference([{ indexReference: "e" }, { indexReference: "e" }])).toBe("e");
    // A lens that mixes references traces per element, so it keeps the d-line labels.
    expect(lensChromaticReference([{ indexReference: "e" }, {}])).toBe("d");
    expect(lensChromaticReference([{}, { indexReference: "d" }])).toBe("d");
    expect(lensChromaticReference([])).toBe("d");

    expect(chromaticChannelIndexLabel("R", "e")).toBe("nC′");
    expect(chromaticChannelIndexLabel("G", "e")).toBe("ne");
    expect(chromaticChannelIndexLabel("B", "e")).toBe("nF′");
    expect(chromaticChannelIndexLabel("V", "e")).toBe("ng");
    expect(chromaticChannelLineList("e")).toBe("C′, e, F′, and g");
    expect(chromaticChannelLineList()).toBe("C, d, F, and g");
  });
});

describe("native sodium D", () => {
  it("retains sodium D as the native C/D/F/g reference", () => {
    expect(LINE_NM.D).toBe(589.2938);
    expect(LINE_NM.D).not.toBe(LINE_NM.d);
    expect(lensChromaticReference([{ indexReference: "D" }])).toBe("D");
    expect(lensChromaticReference([{ indexReference: "D" }, {}])).toBe("d");
    expect(chromaticChannelLineList("D")).toBe("C, D, F, and g");
    expect(chromaticChannelIndexLabel("G", "D")).toBe("nD");
  });
});
