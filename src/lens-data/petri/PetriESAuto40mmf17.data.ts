import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. 40mm f/1.7, the fixed lens of the Petri ES Auto rangefinder camera.
 * Petri's optical data sheet headed "F No 1.7, f = 40 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog, and from Sumita's
 * for BaSF8 and SF15. BaSF8, SF15 and F2 use the rows of discontinued leaded glasses, the kind made when the lens was
 * designed. The values give a focal length of 40.0254 mm, a back focus of 22.5839 mm and a front focus of
 * 17.6203 mm, against the printed 40.025, 22.584 and 17.620 mm. LaK08 is nd 1.6935, not LaK8 with 1.713. The name of
 * the second glass runs into the table border. LaK10 gives the printed values and LaK12 does not.
 * The iris position is inferred. A small red mark on the sheet shows the gap between surfaces 5 and 6. The small lens
 * section in the ES Auto instruction book, page 12, puts the iris about 5.7 mm behind surface 5.
 * Clear semi-diameters at the air-facing surfaces are half the printed clear diameters. The curves are drawn out to the
 * printed glass diameters, as on the sheet. The concave faces beside the iris end at Ø17 and Ø14.2, measured on the
 * sheet's section, where cones begin. The two cemented faces open to the glass edge (Ø21.15 and Ø20.35), because a
 * glass-to-glass face cannot stop light.
 * The printed clear diameters of surfaces 3 and 6 pass an axial beam of f/1.74.
 * The whole lens moves to focus. Its travel to the camera's 0.8 m minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-es-auto-40mm-f17",
  maker: "Petri",
  name: "PETRI C.C. 40mm f/1.7 (Petri ES Auto)",
  subtitle: "Petri factory data sheet, F No 1.7, f = 40 mm; f 40.025 mm, back focus 22.584 mm",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 4 GROUPS", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 40, design: 40.025 },
    fNumber: { marketing: 1.7, design: 1.7 },
    closeFocusM: { marketing: 0.8 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72342,
      vd: 38.0,
      focalLengthMm: 48.09,
      glass: "BaSF8 (catalog row BASF8, Sumita)",
      role: "Front collector of the double-Gauss layout.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 50.2,
      focalLengthMm: 22.32,
      glass: "LaK10 (catalog row S-LAL10, Ohara)",
      role: "Strong lanthanum crown of the front doublet.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.0,
      focalLengthMm: -15.05,
      glass: "SF15 (catalog row SF15, Sumita)",
      role: "Thin flint with the deep concave face ahead of the iris.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.62004,
      vd: 36.3,
      focalLengthMm: -24.4,
      glass: "F2 (catalog row F2, Schott)",
      role: "Thin flint with the concave face behind the iris.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 32.15,
      glass: "LaK14 (catalog row S-LAL14, Ohara)",
      role: "Lanthanum crown of the rear doublet.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 50.8,
      focalLengthMm: 40.13,
      glass: "LaK08 (catalog row S-LAL58, Ohara)",
      role: "Rear converging element.",
    },
  ],

  surfaces: [
    { label: "1", R: 22.36, d: 3.94, sd: 13.4, clearSd: 13, medium: 1 },
    { label: "2", R: 57.96, d: 0.09, sd: 13.4, clearSd: 12.5 },
    { label: "3", R: 14.69, d: 4.73, sd: 10.6, clearSd: 10.2, medium: 2 },
    { label: "4", R: 147.9, d: 0.69, sd: 10.575, medium: 3 },
    { label: "5", R: 9.8, d: 5.69, sd: 8.5, clearSd: 7.8 },
    { label: "STO", R: "flat", d: 4.86 },
    { label: "6", R: -12.24, d: 0.98, sd: 7.1, clearSd: 6.7, medium: 4 },
    { label: "7", R: -66.02, d: 4.93, sd: 10.175, medium: 5 },
    { label: "8", R: -17.24, d: 0.35, sd: 10.2, clearSd: 9.7 },
    { label: "9", R: 126.83, d: 4.73, sd: 13.8, clearSd: 13.35, medium: 6 },
    { label: "10", R: -35.11, sd: 13.8, clearSd: 13.4 },
  ],

  gaps: { "10": { label: "BF", values: [[22.584, 23.6855, 24.7888]] } },

  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.8,
    keyframes: [0, 0.524, 1],
    description:
      "The whole lens moves forward on a helicoid. The factory sheet gives the infinity spacings only. The travel to the camera's 0.8 m minimum distance is calculated.",
  },

  aperture: { nominalFNumber: 1.7, fStops: [1.7, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
