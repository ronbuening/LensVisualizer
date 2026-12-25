import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri/GAF Anscomatic 626/436 34mm f/2.8 — factory        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-gaf-anscomatic626-436-34mm-f28-factory",
  maker: "Petri",
  name: "Petri/GAF Anscomatic 626/436 34mm f/2.8 — factory reference",
  subtitle: "One 126-camera Tessar design, actual35.14mm/f2.9, signed26.5mm square field",
  visible: false,

  catalog: {
    imageCircleMm: 37.47665940288702,
    specs: [
      "Original factory img208 right, four elements/three groups, one shared626/436 design; not the unproduced Petri-brandedPI3",
      "Signed126 frame26.5x26.5mm, half-diagonal18.7383297mm; no full-frame substitution",
      "Every signed radius, gap, clear cap and27.796mm image interval retained; physical blank diameters separate",
      "Source header nominalf2.8 versus explicit actualf2.9 retained; no scaling to34mm or nominal-aperture forcing",
      "Iris inferred2.0mm after negative rear surface in2.8mm gap, chosen for physical blank clearance; original memo says iris diameter unmeasured due to EE operation",
      "Nominal Sumita d-line reference only; no exact historical melt, full-spectrum or measured MTF parity",
      "Infinity only; front-cell focusing is not an inferred finite law; no unsigned plate or generic sensor stack",
    ],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 34, design: 35.1406 },
    fNumber: { marketing: 2.8, design: 2.9 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.6968,
      vd: 55.6,
      indexReference: "d",
      glass: "LaK14 — nominal Sumita d-line reference, no exact historical melt or spectral identity",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.6398,
      vd: 34.6,
      indexReference: "d",
      glass: "SF7 — nominal Sumita d-line reference, no exact historical melt or spectral identity",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.51742,
      vd: 52.2,
      indexReference: "d",
      glass: "KF6 — nominal Sumita d-line reference, no exact historical melt or spectral identity",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory spherical glass",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      glass: "LaK8 (ordinary, not leading-zero LaK08) — nominal Sumita d-line reference, no exact historical melt or spectral identity",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "S1", R: 12.94, d: 3.44, sd: 6.2, clearSd: 6.2, medium: 1 },
    { label: "S2", R: 134.67, d: 1.94, sd: 5.65, clearSd: 5.65 },
    { label: "S3", R: -32.7, d: 1.18, sd: 5.15, clearSd: 5.15, medium: 2 },
    { label: "S4", R: 11.66, d: 2, sd: 4.81, clearSd: 4.81 },
    { label: "STO", R: "flat", d: 0.7999999999999998 },
    { label: "S5", R: 123.6, d: 0.88, sd: 5, clearSd: 5, medium: 3 },
    { label: "S6", R: 17.24, d: 3.34, sd: 5, clearSd: 5, medium: 4 },
    { label: "S7", R: -22.83, d: 27.796, sd: 5.5, clearSd: 5.5 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; no signed finite distances or front-cell travel schedule.",
  },

  aperture: {
    nominalFNumber: 2.840404215075117,
    fStops: [
      2.840404215075117,
      3.917798917344989,
      5.484918484282985,
      7.835597834689978,
      10.77394702269872,
      15.671195669379957,
    ],
    maxFNumber: 15.671195669379957,
  },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
