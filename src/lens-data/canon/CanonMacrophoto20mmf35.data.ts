import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S54-94327 A, the sole example. The prescription is printed at f = 100 and
 * every length is multiplied by 0.2 for the 20 mm lens. Surface 1 faces the
 * subject and surface 7 faces the film.
 * The lens has no focusing mechanism: it moves as a whole on a bellows. The
 * slider covers Canon's bellows range, from 10.72x (far end) to 3.92x. The patent
 * plots the lens at 4x, 5x and 15x without printing any distance, so all
 * distances are calculated from the prescription. The 4x and 5x positions are the
 * patent's; the others are calculated for this model.
 * The patent does not print the iris. It sits at the middle of the d3 air space,
 * where the plotted spherical aberration and Canon's own section place it.
 * The glass outlines follow Figure 1. The clear openings on surfaces 1 and 5 come
 * from the patent's ray-fan plots, which end where the beam is cut off.
 * The image circle is twice the largest image height in the patent's plots,
 * 108.2 at f = 100.
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-macrophoto-20mm-f35",
  maker: "Canon",
  name: "CANON MACROPHOTO 20mm f/3.5",
  subtitle: "JP S54-94327 A, sole example — Canon / Kitagishi",
  visible: true,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.28,
    specs: ["4 ELEMENTS / 3 GROUPS", "ALL SPHERICAL", "3.92× TO 10.72× ON A BELLOWS"],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 20, design: 20 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "JP S54-94327 A",
    example: { label: "Sole example", id: null },
    patentYear: 1979,
    authors: ["Nozomu Kitagishi"],
    assignees: ["Canon Inc."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 6.11,
      glass: "S-LAH66 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Thick high-index element that supplies most of the converging power on the subject side.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.5927,
      vd: 35.3,
      focalLengthMm: -11.21,
      glass: "S-FTM16 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Thin flint cemented to L1 that offsets part of its axial color.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.59551,
      vd: 39.2,
      focalLengthMm: -6.58,
      glass: "PBM8 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Thick negative element behind the iris that flattens the field and balances spherical aberration.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 11.74,
      glass: "S-LAL14 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Rear positive element that converges the beam toward the film.",
    },
  ],

  surfaces: [
    { label: "1", R: 10.5484, d: 3.9124, sd: 4.05, clearSd: 2.42, medium: 1 },
    { label: "2", R: -7.1614, d: 0.9, sd: 4.05, medium: 2 },
    { label: "3", R: 96.411, d: 0.7231, sd: 4.05 },
    { label: "STO", R: "flat", d: 0.7231 },
    { label: "4", R: -6.653, d: 3.0342, sd: 2.56, rimExtensionSd: 3.32, medium: 3 },
    { label: "5", R: 11.1674, d: 1.6966, sd: 3.32, clearSd: 2.27 },
    { label: "6", R: 31.0638, d: 1.6682, sd: 4.05, medium: 4 },
    { label: "7", R: -10.8628, sd: 4.05 },
  ],

  sensorStack: {
    source: "none",
    note: "This bellows lens forms its image on film at finite conjugates. The source lists no sensor glass.",
  },

  focus: {
    closeFocusM: 0.12328,
    range: { kind: "finite", farFocusM: 0.25604 },
    keyframes: [0, 0.1922, 0.4469, 0.725, 0.9768, 1],
    description:
      "The whole lens moves on a bellows; it has no focusing ring. Travel follows Canon's Auto Bellows range, from 10.72× with 25.6 cm between subject and film to 3.92× with 12.3 cm, so the longer distance gives the higher magnification. The distances are calculated. The patent plots the 5× and 4× positions.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 3,
        objectDistanceMm: 19.38,
        distanceReference: "first-surface",
        sourceMagnification: "5:1",
        source:
          "JP S54-94327 A, second page: 5× is the example's reference magnification, and Figure 3 plots its aberrations there. No distance is printed; it is solved from the prescription at the 0.2 scale.",
      },
      {
        zoomStation: 0,
        keyframe: 4,
        objectDistanceMm: 20.38,
        distanceReference: "first-surface",
        sourceMagnification: "4:1",
        source:
          "JP S54-94327 A, second page: Figure 2 plots the example's aberrations at 4×. No distance is printed; it is solved from the prescription at the 0.2 scale.",
      },
    ],
  },

  gaps: {
    "7": { label: "BF", values: [[226.1327, 181.7337, 141.7346, 111.7353, 91.7357, 90.1358]] },
  },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },

  doublets: [{ text: "D1", fromSurface: "1", toSurface: "3" }],

  rays: { offAxisFieldFrac: 0.18 },
  layout: { scFill: 0.8, yScFill: 0.5, lensShiftFrac: 0.03 },
} satisfies LensDataV2Input;

export default LENS_DATA;
