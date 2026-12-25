import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Canon Macrophoto20mm f/3.5 — fixed5× scalar-index        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-macrophoto20-jps5494327-fixed5x-reference",
  maker: "Canon",
  name: "Canon Macrophoto20mm f/3.5 — fixed5× scalar-index reference",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.28,
    specs: [
      "Provisional patent-family association, not exact manufactured prescription",
      "Uniform scale0.2 of literal normalizedf100 prescription, no forced focal power or finite motion",
      "Only published reference magnification magnitude5×; real-image inversion−5 and conjugates derived, not printed distances",
      "No infinity or inferred finite law; source4×/15× drawings not implemented",
      "Iris inferred at midpoint ofD3 from bounded source-curve controls; clear radii estimated from original Figure1",
      "Source n spectral line unspecified. Native d coordinate is explicitly assumed for scalar reference calculations, not borrowed from Macrophoto35",
      "No dispersion model, photopic/factory MTF or historical glass identity. Any diffraction result is conditional at587.5618nm",
      "Source max image height108.2 scaled to21.64mm. No unprescribed plate or sensor glass",
    ],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 20, design: 19.99954453382357 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "JP S54-094327 A",
    example: { label: "Sole example", id: null },
    patentYear: 1979,
    authors: ["Nozomi Kitagishi"],
    assignees: ["Canon"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Literal scalar source index 1",
      type: "Unmatched source glass",
      nd: 1.7725,
      indexReference: "d",
      indexReferenceNote: "The original defines n/v without naming the spectral line. d here is an explicit computational coordinate assumption at587.5618nm, not a declaration about the historical source, material or melt. No vd/partial-dispersion curve is attached. Printed v retained separately in audit; use reference spectrum only. Diffraction wavelength is conditional, not factory/source MTF.",
      glass: "Unmatched (source scalar n; reference spectral line unspecified)",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Literal scalar source index 2",
      type: "Unmatched source glass",
      nd: 1.5927,
      indexReference: "d",
      indexReferenceNote: "The original defines n/v without naming the spectral line. d here is an explicit computational coordinate assumption at587.5618nm, not a declaration about the historical source, material or melt. No vd/partial-dispersion curve is attached. Printed v retained separately in audit; use reference spectrum only. Diffraction wavelength is conditional, not factory/source MTF.",
      glass: "Unmatched (source scalar n; reference spectral line unspecified)",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Literal scalar source index 3",
      type: "Unmatched source glass",
      nd: 1.59551,
      indexReference: "d",
      indexReferenceNote: "The original defines n/v without naming the spectral line. d here is an explicit computational coordinate assumption at587.5618nm, not a declaration about the historical source, material or melt. No vd/partial-dispersion curve is attached. Printed v retained separately in audit; use reference spectrum only. Diffraction wavelength is conditional, not factory/source MTF.",
      glass: "Unmatched (source scalar n; reference spectral line unspecified)",
    },
    {
      id: 4,
      name: "L4",
      label: "Literal scalar source index 4",
      type: "Unmatched source glass",
      nd: 1.6968,
      indexReference: "d",
      indexReferenceNote: "The original defines n/v without naming the spectral line. d here is an explicit computational coordinate assumption at587.5618nm, not a declaration about the historical source, material or melt. No vd/partial-dispersion curve is attached. Printed v retained separately in audit; use reference spectrum only. Diffraction wavelength is conditional, not factory/source MTF.",
      glass: "Unmatched (source scalar n; reference spectral line unspecified)",
    },
  ],
  surfaces: [
    { label: "S1", R: 10.5484, d: 3.9124000000000003, sd: 4.1, medium: 1 },
    { label: "S2", R: -7.1614, d: 0.9, sd: 4.1, medium: 2 },
    { label: "S3", R: 96.411, d: 0.7231000000000001, sd: 4.1 },
    { label: "STO", R: "flat", d: 0.7231000000000001 },
    { label: "S4", R: -6.6530000000000005, d: 3.0342000000000002, sd: 3.3, medium: 3 },
    { label: "S5", R: 11.1674, d: 1.6966, sd: 3.3 },
    { label: "S6", R: 31.0638, d: 1.6682, sd: 4, medium: 4 },
    { label: "S7", R: -10.8628, d: 111.73527271969006, sd: 4 },
  ],

  focus: {
    closeFocusM: 0.1437737513574412,
    range: { kind: "fixed" },
    description: "Fixed published5× reference only. Real image orientation−5 is derived. Object/image distances derived from literal matrix and source magnification. No infinity, motion law or factory MFD claim.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 19.38,
        distanceReference: "first-surface",
        sourceMagnification: "5:1",
        source: "Original JP S54-094327 A p2 explicitly identifies5× reference magnification. For the real inverted image the derived signed beta is−5, not a separately printed source sign. Literal powered matrix determines object19.38087864mm and rear image111.73527272mm under disclosed scale0.2; object rounded19.38mm per native sourceMagnification protocol. Registration frozen before source performance. These distances are derived, not printed or borrowed from OEM working distance.",
      },
    ],
  },
  gaps: {},

  aperture: { nominalFNumber: 3.5, fStops: [3.5], maxFNumber: 3.5 },

  sensorStack: { source: "unresolved", note: "No plate prescribed; no generic glass added" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
