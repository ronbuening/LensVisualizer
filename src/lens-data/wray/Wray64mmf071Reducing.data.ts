import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * GB 696,902 A, the sole numerical example (table on page 2, printed again on page 4), by Charles Gorrie Wynne for
 * Wray (Optical Works) Limited. Seven spherical elements in four components.
 *
 * SCALE: the patent prints the lens at a focal length of 1. Every radius and thickness is multiplied by 64, the
 * engraved focal length in millimetres. The rounded table traces to 64.10 mm.
 * CONJUGATES: the example is corrected for a subject 15.8 times the size of its image. The printed distance of .036
 * from r11 to the image is kept (2.304 mm); exactly 15.8:1 would need 2.330 mm, inside the rounding of .036. The
 * subject distance is calculated from the printed ratio. Parallel light focuses inside the rear element, so the lens
 * has no infinity setting.
 * CONTACTS: d2 and d5 are printed as 0. Those faces touch on the axis only and are not cemented.
 * GLASS: the table is headed nD, so indices and V numbers are sodium D values.
 * STOP: the patent places it "immediately to the rear" of the thick meniscus C1/C2, and the drawing shows it at the
 * front vertex of D1. Its radius, 8.57 mm, follows from f/0.74 with parallel light. At the 15.8:1 working distance
 * the printed aperture needs about 11.7 mm.
 * RIMS: not printed; measured on the patent drawing, scaled on the axial distance from r1 to r11. The curved part of
 * S5 is drawn to about 33 mm and is set at 36 mm, because the printed f/0.74 beam needs 35.7 mm there at the 15.8:1
 * working distance. S8 is taken from the drawn depth of its curve. Flat lands complete the drawn outlines of S5 and
 * S8. S10 is almost a hemisphere at its rim, which is why the rim-angle limit is raised to 80 degrees.
 */
const LENS_DATA = {
  schema: 2,
  key: "wray-64mm-f071-reducing",
  maker: "Wray",
  name: "WRAY 64mm f/0.71 (16:1 REDUCING)",
  subtitle: "GB 696,902 A, sole example — Wray / Wynne",
  visible: true,

  catalog: {
    specs: ["7 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "DESIGN F/0.74", "15.8:1 REDUCTION"],
    elementCount: 7,
    groupCount: 4,
    focalLengthMm: { marketing: 64, design: 64 },
    fNumber: { marketing: 0.71, design: 0.74 },
  },

  source: {
    patentNumber: "GB 696,902 A",
    patentYear: 1953,
    example: { label: "Sole example", id: null },
    authors: ["Charles Gorrie Wynne"],
    assignees: ["Wray Optical Works Limited"],
  },

  elements: [
    {
      id: 1,
      name: "A",
      diagramLabel: "A",
      label: "Element 1",
      type: "Biconvex Positive",
      role: "Weak positive front element; starts the convergence of the beam from the subject",
      nd: 1.717,
      vd: 47.9,
      indexReference: "D",
      glass: "S-LAM3 (spectral proxy; patent nD 1.717 / ν 47.9; supplier and melt unspecified)",
      focalLengthMm: 193.36,
    },
    {
      id: 2,
      name: "B1",
      diagramLabel: "B1",
      label: "Element 2",
      type: "Biconvex Positive",
      role: "Main positive element of the front part",
      nd: 1.691,
      vd: 54.8,
      indexReference: "D",
      glass: "S-LAL9 (spectral proxy; patent nD 1.691 / ν 54.8; supplier and melt unspecified)",
      cemented: "B",
      focalLengthMm: 79.25,
    },
    {
      id: 3,
      name: "B2",
      diagramLabel: "B2",
      label: "Element 3",
      type: "Biconcave Negative",
      role: "Thin dense-flint negative cemented to B1; offsets the colour of the front part",
      nd: 1.748,
      vd: 27.8,
      indexReference: "D",
      glass: "DEDF748278 (Chance, discontinued; agrees with patent nD 1.748 / ν 27.8 at printed precision; supplier and melt unspecified)",
      cemented: "B",
      focalLengthMm: -114.47,
    },
    {
      id: 4,
      name: "C1",
      diagramLabel: "C1",
      label: "Element 4",
      type: "Positive Meniscus",
      role: "Thick positive front member of the intermediate meniscus; continues the convergence",
      nd: 1.651,
      vd: 58.6,
      indexReference: "D",
      glass: "S-LAL7 (spectral proxy; patent nD 1.651 / ν 58.6; supplier and melt unspecified)",
      cemented: "C",
      focalLengthMm: 64.09,
    },
    {
      id: 5,
      name: "C2",
      diagramLabel: "C2",
      label: "Element 5",
      type: "Negative Meniscus",
      role: "Dense-flint negative whose deep rear face corrects field curvature and astigmatism",
      nd: 1.748,
      vd: 27.8,
      indexReference: "D",
      glass: "DEDF748278 (Chance, discontinued; agrees with patent nD 1.748 / ν 27.8 at printed precision; supplier and melt unspecified)",
      cemented: "C",
      focalLengthMm: -22.29,
    },
    {
      id: 6,
      name: "D1",
      diagramLabel: "D1",
      label: "Element 6",
      type: "Negative Meniscus",
      role: "Thin negative front member of the back part; its front face closes the correcting air lens",
      nd: 1.572,
      vd: 57.7,
      indexReference: "D",
      glass: "S-BAL11 (spectral proxy; patent nD 1.572 / ν 57.7; supplier and melt unspecified)",
      cemented: "D",
      focalLengthMm: -43.83,
    },
    {
      id: 7,
      name: "D2",
      diagramLabel: "D2",
      label: "Element 7",
      type: "Plano-Convex Positive",
      role: "Thick positive rear element; restores the convergence just ahead of the image",
      nd: 1.744,
      vd: 44.7,
      indexReference: "D",
      glass: "S-LAM2 (spectral proxy; patent nD 1.744 / ν 44.7; supplier and melt unspecified)",
      cemented: "D",
      focalLengthMm: 19.55,
    },
  ],

  surfaces: [
    { label: "1", R: 151.68, d: 14.5472, sd: 45.6, medium: 1 },
    { label: "2", R: -1547.52, d: 0, sd: 45.6 },
    { label: "3", R: 69.8048, d: 18.1632, sd: 42, medium: 2 },
    { label: "4", R: -227.136, d: 1.888, sd: 42, medium: 3 },
    { label: "5", R: 137.92, d: 0, sd: 36, rimExtensionSd: 42 },
    { label: "6", R: 35.4624, d: 25.2736, sd: 31.3, medium: 4 },
    { label: "7", R: 169.984, d: 9.088, sd: 31.3, medium: 5 },
    { label: "8", R: 14.8352, d: 7.6352, sd: 12.8, rimExtensionSd: 31.3 },
    { label: "STO", R: "flat", d: 0 },
    { label: "9", R: 38.4128, d: 4.3328, sd: 14.3, medium: 6 },
    { label: "10", R: 14.5472, d: 20.9024, sd: 14.3, medium: 7 },
    { label: "11", R: "flat", d: 2.304, sd: 14.3 },
  ],

  sensorStack: {
    source: "none",
    note: "This finite-conjugate reducing lens has no sensor assembly in the source.",
  },

  focus: {
    closeFocusM: 1.175,
    range: { kind: "fixed" },
    description:
      "Fixed focus at the patent's 15.8:1 reduction, with the subject on the long side. The subject distance is calculated from the printed ratio; the patent describes no focusing movement.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 1070.95,
        distanceReference: "first-surface",
        sourceMagnification: "5:79",
        source:
          "GB 696,902 A, page 2: corrected for finite conjugates giving a ratio of size of subject to size of image of 15.8 (5:79), with the image .036 behind r11 at a focal length of 1 (2.304 mm after scaling by 64). The patent prints no object distance; it is solved from the printed ratio.",
      },
    ],
  },

  aperture: { nominalFNumber: 0.74, fStops: [0.74, 1, 1.4, 2], maxFNumber: 2, blades: 12, bladeRoundedness: 1 },

  checks: { maxRimAngleDeg: 80 },

  groups: [
    { text: "FRONT PART", fromSurface: "1", toSurface: "5" },
    { text: "MENISCUS", fromSurface: "6", toSurface: "8" },
    { text: "BACK PART", fromSurface: "9", toSurface: "11" },
  ],
  doublets: [
    { text: "B", fromSurface: "3", toSurface: "5" },
    { text: "C", fromSurface: "6", toSurface: "8" },
    { text: "D", fromSurface: "9", toSurface: "11" },
  ],

  layout: { yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
