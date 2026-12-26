import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss DigiPrime 14mm T1.6: US 2003/0189767 A1, Example 3 (Table 3, Fig. 6), at the printed scale.
 *
 * Printed: every radius, spacing, index and Abbe number, the focal length of 13.98 mm, the iris at surface 17 and the
 * focus group, surfaces 11 to 16. Surface labels are the patent's; "STO" is its surface 17. The model gives 13.983 mm
 * and group focal lengths of -22.176, 78.679 and 38.441 mm (Table 7: -22.176, 78.679 and 38.442 mm).
 *
 * Product: the patent describes a series of six lenses, and Zeiss's own data for the DigiPrimes agree with the example
 * for each focal length. Only Example 3 is a 14 mm lens. No Zeiss document names the patent.
 *
 * Assignee: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung was recorded on
 * 9 June 2003, before publication.
 *
 * Image plane: the printed one, 218.880 mm behind the first lens vertex; the paraxial focus lies 0.008 mm behind it.
 *
 * Camera glass: surfaces 31 to 33 are two flat blocks in contact (33 mm and 13.2 mm) that stand for the beam-splitter
 * prism of a three-sensor camera. They are traced as rearPlates and not drawn. Surfaces 1, 30 and 34 are flat reference
 * planes in air and surface 35 is the image; the spacings beside 30 and 34 are added together (1.140 + 7.600 = 8.740 mm
 * and 0.860 + 1.000 = 1.860 mm).
 *
 * Aperture: the patent prints no f-number. A DigiPrime table of the period lists the lens as "Distagon 1.5". The axial
 * beam drawn in Fig. 6 meets the iris about 13.1 mm from the axis; f/1.5 needs 12.93 mm to first order and 13.37 mm
 * for an exactly traced ray. The iris is sized to first order for f/1.5. The T-number in the name is a transmission
 * rating.
 *
 * Focus: the patent names the focus group and a range from 0.5 m to infinity, and prints the infinity spacings only.
 * The two near positions are calculated: the group moves 1.631 mm toward the image, and the image stays within 0.015 mm
 * of the printed plane over the whole range.
 *
 * Clear semi-diameters: measured on Fig. 6 to about 0.15 mm. The curves of surfaces 5 and 19 end in flat lands out to
 * the edge of the element, as drawn. The figure also flattens the outer part of surface 6 (from about 11.7 mm) and of
 * surface 9 (from about 10 mm). Lands there would take up to 11 and 6 percentage points of light from the outer field,
 * so both curves run to the edge. The clear radii therefore do not all follow the figure, and no single origin is
 * recorded for them.
 *
 * Glass: every printed index equals the catalog curve of the named glass at 587.0 nm to within 0.000005, and every
 * printed Abbe number its catalog value to within 0.01. The d-line indices of the catalogs are 0.00002 to 0.0001 lower.
 * The printed values are kept and treated as d-line data. The names are matches by data; the patent names no glass and
 * no supplier, only the 1.49702 glass as a fluor crown.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-14mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 14mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 3 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,
  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "15 ELEMENTS / 12 GROUPS",
      "ALL SPHERICAL",
      "6 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 13.98 mm",
      "GEOMETRIC f/1.5",
      "43.4° FIELD",
    ],
    elementCount: 15,
    groupCount: 12,
    focalLengthMm: { marketing: 14, design: 13.98 },
    fNumber: { marketing: 1.5, design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },
  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 3", id: "3" },
    patentYear: 2003,
    authors: ["Bertram Achtner", "Jürgen Noffke", "Dietmar Gängler", "Elke Schmidt", "Bo Möller"],
    assignees: ["Carl-Zeiss-Stiftung"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.71304,
      vd: 53.83,
      indexReference: "d",
      glass: "N-LAK8 (Schott)",
      focalLengthMm: 174.54,
      role: "Weak positive front element; offsets part of the barrel distortion and lateral color of the negative elements behind it.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: -49.99,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Negative meniscus that spreads the beam; its steep rear face reduces the angle of the oblique rays to the axis.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: -25.95,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      cemented: "C1",
      role: "Fluor crown negative half of the front cemented pair.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.67276,
      vd: 32.21,
      indexReference: "d",
      glass: "SF5 (Schott)",
      focalLengthMm: 20.6,
      cemented: "C1",
      role: "Dense flint positive half of the front cemented pair, which is positive as a whole and corrects color inside the front group.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.80819,
      vd: 22.76,
      indexReference: "d",
      glass: "S-NPH1 (OHARA)",
      focalLengthMm: -23.73,
      role: "Strongest negative element; ends the fixed front group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.48751,
      vd: 70.4,
      indexReference: "d",
      glass: "N-FK5 (Schott)",
      focalLengthMm: 62.41,
      role: "Leading positive element of the focus group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.80617,
      vd: 33.27,
      indexReference: "d",
      glass: "NBFD15 (HOYA)",
      focalLengthMm: -37.71,
      role: "Negative element of the focus group; its spherical aberration balances that of the next element.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.75528,
      vd: 27.58,
      indexReference: "d",
      glass: "SF4 (Schott)",
      focalLengthMm: 48.2,
      role: "Thick positive element that ends the focus group and takes most of the spread out of the beam ahead of the iris.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.80819,
      vd: 22.76,
      indexReference: "d",
      glass: "S-NPH1 (OHARA)",
      focalLengthMm: 194.97,
      role: "Weak positive meniscus, the first element behind the iris.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.62044,
      vd: 60.32,
      indexReference: "d",
      glass: "N-SK16 (Schott)",
      focalLengthMm: -52.89,
      cemented: "C2",
      role: "Crown negative half of the first cemented pair behind the iris.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: 47.83,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      cemented: "C2",
      role: "Fluor crown positive half of the first cemented pair behind the iris.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.80106,
      vd: 34.97,
      indexReference: "d",
      glass: "S-LAM66 (OHARA)",
      focalLengthMm: -31.7,
      cemented: "C3",
      role: "High-index negative half of the second cemented pair behind the iris; its cemented face corrects spherical aberration, coma and color of the rear group.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: 43.57,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      cemented: "C3",
      role: "Fluor crown positive half of the second cemented pair behind the iris.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: 78.11,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "First of the two single positive elements that converge the beam into the camera.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      focalLengthMm: 72.57,
      apd: "patent",
      apdNote: "The patent calls its glass of index 1.49702 a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Last element; brings the chief rays nearly parallel to the axis before the camera's prism.",
    },
  ],
  surfaces: [
    { label: "2", R: 247.6, d: 6.24, sd: 29.65, medium: 1 },
    { label: "3", R: -247.6, d: 13.35, sd: 29.65 },
    { label: "4", R: 205.35, d: 2.7, sd: 18.45, medium: 2 },
    { label: "5", R: 22.067, d: 12.2, sd: 14, rimExtensionSd: 18.45 },
    { label: "6", R: -64.938, d: 4.1, sd: 14.05, medium: 3 },
    { label: "7", R: 16.43, d: 10.25, sd: 14.05, medium: 4 },
    { label: "8", R: -66.355, d: 2.82, sd: 12.8 },
    { label: "9", R: -28.592, d: 2.4, sd: 11.3, medium: 5 },
    { label: "10", R: 60.43, sd: 11.3 },
    { label: "11", R: 403.88, d: 4.6, sd: 11.3, medium: 6 },
    { label: "12", R: -32.781, d: 8.77, sd: 11.3 },
    { label: "13", R: -211.35, d: 6.5, sd: 10.6, medium: 7 },
    { label: "14", R: 35.996, d: 8.55, sd: 10.6 },
    { label: "15", R: 77.736, d: 9.3, sd: 13.25, medium: 8 },
    { label: "16", R: -64.938, sd: 13.25 },
    { label: "STO", R: "flat", d: 11.22 },
    { label: "18", R: 32.313, d: 3.5, sd: 15.35, medium: 9 },
    { label: "19", R: 38.681, d: 4.45, sd: 14.05, rimExtensionSd: 15.35 },
    { label: "20", R: -330.18, d: 2, sd: 15.1, medium: 10 },
    { label: "21", R: 36.517, d: 7.34, sd: 15.1, medium: 11 },
    { label: "22", R: -63.551, d: 0.94, sd: 15.1 },
    { label: "23", R: -97.171, d: 3, sd: 15.35, medium: 12 },
    { label: "24", R: 34.843, d: 8.25, sd: 15.35, medium: 13 },
    { label: "25", R: -52.708, d: 0.2, sd: 15.75 },
    { label: "26", R: 71.306, d: 5.75, sd: 16.2, medium: 14 },
    { label: "27", R: -82.937, d: 0.2, sd: 16.2 },
    { label: "28", R: 38.404, d: 6.05, sd: 16, medium: 15 },
    { label: "29", R: -562.34, d: 8.74, sd: 16 },
  ],
  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.55, 1],
    description:
      "Internal focus: the three-element group ahead of the iris moves toward the image; the front group, the iris, the rear group and the image plane stay fixed. The patent names the group and a range from 0.5 m to infinity but prints the infinity spacings only. The 1.63 mm travel to 0.5 m is calculated.",
  },
  gaps: {
    "10": { label: "D10", values: [[2.877, 3.634, 4.508]] },
    "16": { label: "D16", values: [[14.523, 13.766, 12.892]] },
  },
  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },
  projection: { kind: "rectilinear", fullFieldDeg: 43.4, maxTraceFieldDeg: 21.7 },
  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      indexReference: "d",
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 3, Table 3, surfaces 31-32",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent names the glass behind the last lens the beam splitter prism 5 of the HDTV camera, which separates the image into color channels (paragraph 0030). Table 3 lists it unfolded as two flat blocks in contact; this is the first.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      indexReference: "d",
      gapAfterMm: 1.86,
      glass: "N-BK7 (Schott)",
      source: "US 2003/0189767 A1, Example 3, Table 3, surfaces 32-33",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second block of the same glass path; numeral 5 in Fig. 6 covers both. EBU Tech 3294 (July 2002) gives 33 mm of prism glass and 13.2 mm of BK7 for 2/3-inch HDTV cameras and counts the BK7 as filters and other elements.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The two plates stand for the color-separating prism of a three-sensor camera. The patent lists no separate sensor cover glass.",
  },
  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "10" },
    { text: "FOCUS", fromSurface: "11", toSurface: "16" },
    { text: "REAR", fromSurface: "18", toSurface: "29" },
  ],
  doublets: [
    { text: "C1", fromSurface: "6", toSurface: "8" },
    { text: "C2", fromSurface: "20", toSurface: "22" },
    { text: "C3", fromSurface: "23", toSurface: "25" },
  ],
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
