import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** VOIGTLÄNDER NOKTON 35mm f/1.2 X-Mount: JP 2022-128635 A, Example 1 (Cosina; Moriyama, Shibata).
 * Table 1 is transcribed at patent scale: f = 34.45 mm, F/1.23, half field 22.81°, BF 15.879 mm. No optimization and no
 * rescaling to the retail 35 mm f/1.2. Paraxial trace gives EFL 34.454 mm and BFD 15.868 mm; the 0.011 mm BF residual is
 * within the rounding of the printed table and stays in place. The stop position is printed. Spherical surfaces only.
 * Unit focus: Table 1 prints the near state (magnification 0.1436, ZD0 240.11 mm, BF 20.826 mm).
 * The patent prints no clear apertures or iris opening, so the engine sizes the iris from F/1.23. Semi-diameters are estimated
 * from Fig. 1, true scale at 47.2 px/mm (the drawn arcs fit the printed radii within about 1 px), and floor-checked by real
 * rays at infinity and at the printed near state. S3 to S11 follow the figure; S5, S7 and S11 keep the drawn cap ends, with
 * rimExtensionSd lands to the element edges. gapSagFrac 0.93 is the smallest two-decimal limit that admits S5 at its drawn
 * land (combined sag 2.44 of the 2.63 mm gap; the faces stay 0.19 mm apart). L1, L6 and L7 are drawn to 14.0, 9.7 and 12.0 mm
 * but stay at 15.07, 10.2 and 12.39 mm: the drawn rims would cut corner transmission to about 14 %, and these hold it at 23 %.
 */
const LENS_DATA = {
  schema: 2,
  key: "voigtlander-nokton-x-35f12",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER NOKTON 35mm f/1.2 X-Mount",
  subtitle: "JP 2022-128635 A — Example 1; matches Cosina's published 8/6 construction",
  catalog: {
    imageFormat: "aps-c",
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: {
      marketing: 35,
      design: 34.45,
    },
    fNumber: {
      marketing: 1.2,
      design: 1.23,
    },
    specs: ["8 ELEMENTS / 6 GROUPS", "DESIGN f = 34.45 mm", "DESIGN F/1.23", "ALL SPHERICAL"],
    lensMounts: ["fujifilm-x"],
  },
  source: {
    patentNumber: "JP 2022-128635 A",
    example: {
      label: "Example 1",
      id: "1",
    },
    patentYear: 2022,
    authors: ["Tatsuya Moriyama", "Yuki Shibata"],
    assignees: ["Cosina Co., Ltd."],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      diagramLabel: "L1",
      type: "Positive Meniscus",
      nd: 2.001,
      vd: 29.13,
      indexReference: "d",
      glass: "TAFD55 (HOYA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 54.28790940386602,
      role: "Front positive meniscus of group G1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      diagramLabel: "L2",
      type: "Positive Meniscus",
      nd: 1.883,
      vd: 40.69,
      indexReference: "d",
      glass: "J-LASF08A (Hikari catalog equivalent; production supplier unspecified)",
      focalLengthMm: 24.685983095981147,
      role: "Thick positive meniscus of the front cemented pair",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      diagramLabel: "L3",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.78,
      indexReference: "d",
      glass: "S-TIH53 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: -15.188238916069011,
      role: "Negative meniscus of the front cemented pair, deeply concave toward the stop",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      diagramLabel: "L4",
      type: "Positive Meniscus",
      nd: 1.85883,
      vd: 30.0,
      indexReference: "d",
      glass: "NBFD30 (HOYA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 300.0487147741041,
      role: "Weak aberration-correcting meniscus just ahead of the stop",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      diagramLabel: "L5",
      type: "Positive Meniscus",
      nd: 2.001,
      vd: 29.13,
      indexReference: "d",
      glass: "TAFD55 (HOYA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 91.34416754835232,
      role: "First element of group G2, nearly plano on the stop side",
      apd: "inferred",
      apdNote:
        "Cosina's section marks this element as anomalous partial dispersion, but Example 1 prints 2.00100/29.13 for L1, L5 and L7 alike, so the production L5 material may differ from the example.",
    },
    {
      id: 6,
      name: "L6f",
      label: "Element 6",
      diagramLabel: "L6f",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.78,
      indexReference: "d",
      glass: "S-TIH53 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: -11.97112742133673,
      role: "Biconcave negative of the rear cemented pair",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L6r",
      label: "Element 7",
      diagramLabel: "L6r",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      indexReference: "d",
      glass: "J-LASF08A (Hikari catalog equivalent; production supplier unspecified)",
      focalLengthMm: 15.298206544031704,
      role: "Thick biconvex positive of the rear cemented pair",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 8",
      diagramLabel: "L7",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      indexReference: "d",
      glass: "TAFD55 (HOYA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 37.821601081243166,
      role: "Final biconvex positive, the largest element in group G2",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 28.272,
      d: 3.55,
      sd: 15.07,
      medium: 1,
    },
    {
      label: "2",
      R: 55.23,
      d: 0.15,
      sd: 15.07,
    },
    {
      label: "3",
      R: 17.92,
      d: 6.31,
      sd: 12.6,
      medium: 2,
    },
    {
      label: "4",
      R: 84.1,
      d: 1.0,
      sd: 12.6,
      medium: 3,
    },
    {
      label: "5",
      R: 11.093,
      d: 2.63,
      sd: 8.9,
      rimExtensionSd: 12.6,
    },
    {
      label: "6",
      R: 20.47,
      d: 1.78,
      sd: 8.9,
      medium: 4,
    },
    {
      label: "7",
      R: 21.343,
      d: 3.86,
      sd: 8.5,
      rimExtensionSd: 8.9,
    },
    {
      label: "STO",
      R: "flat",
      d: 1.79,
    },
    {
      label: "9",
      R: -2082.087,
      d: 1.52,
      sd: 8.0,
      medium: 5,
    },
    {
      label: "10",
      R: -87.621,
      d: 2.26,
      sd: 8.0,
    },
    {
      label: "11",
      R: -14.872,
      d: 1.0,
      sd: 7.9,
      rimExtensionSd: 10.2,
      medium: 6,
    },
    {
      label: "12",
      R: 32.805,
      d: 8.44,
      sd: 10.2,
      medium: 7,
    },
    {
      label: "13",
      R: -20.194,
      d: 0.15,
      sd: 10.2,
    },
    {
      label: "14",
      R: 56.158,
      d: 3.51,
      sd: 12.39,
      medium: 8,
    },
    {
      label: "15",
      R: -112.557,
      sd: 12.39,
    },
  ],
  focus: {
    closeFocusM: 0.2989,
    description:
      "PUBLISHED unit focus: the whole optical assembly extends 4.947 mm toward the object, the mechanism Cosina states, and only the back gap changes. The close endpoint is the patent's printed state (Table 1: magnification 0.1436, ZD0 = 240.11 mm from surface 1, BF 20.826 mm, 298.886 mm object-to-image); the production specification is 0.3 m at 1:6.7.",
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 240.11,
        distanceReference: "first-surface",
        source:
          "JP 2022-128635 A, Example 1, Table 1, フォーカス可変間隔, 撮影倍率 0.1436 column (PDF p. 6): ZD 0=240.11 mm is the object-to-first-surface gap (Table 1, OBJ row, PDF p. 6); ZD15=20.826 mm.",
      },
    ],
  },
  gaps: { "15": { label: "BF", values: [[15.879, 20.826]] } },
  aperture: {
    nominalFNumber: 1.23,
    fStops: [1.23, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16],
    maxFNumber: 16,
    blades: 12,
  },
  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "9", toSurface: "15" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "11", toSurface: "13" },
  ],
  checks: { gapSagFrac: 0.93 },
  layout: {
    yScFill: 0.43,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
