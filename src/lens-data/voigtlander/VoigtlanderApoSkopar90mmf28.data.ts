import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** Fresh F-mount source/rim/glass review: 2026-10-30. Exact sources, inferred contour dimensions and spectral qualifications are recorded in the audit sidecar. */

/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — VOIGTLÄNDER APO-SKOPAR 90mm f/2.8                           ║
 * ╠════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: JP 2023-049919 A, Example 1 (Cosina Co., Ltd.).             ║
 * ║ Production correlation: Voigtländer APO-SKOPAR 90mm F2.8 VM and SL IIs.  ║
 * ║ 7 elements / 7 groups, all spherical.                                    ║
 * ║ Focus status: PUBLISHED. The complete optical assembly extends as a unit; ║
 * ║ only the surface-15-to-image gap varies, from 39.64 mm at infinity to     ║
 * ║ 50.34 mm at the patent's ZD0 = 800 mm state.                              ║
 * ║                                                                            ║
 * ║ No scale factor is applied. Radii, thicknesses, indices, and focus gaps   ║
 * ║ preserve the patent table. The optional sensor/protective plate and       ║
 * ║ filters mentioned in paragraph 0041 are excluded.                         ║
 * ║                                                                            ║
 * ║ Semi-diameters are inferred because the patent publishes none. They are   ║
 * ║ constrained by the F/2.88 stop/pupil solution, the Figure 1 section       ║
 * ║ proportions, exact spherical edge thickness and rim slope, shared-gap     ║
 * ║ sag clearance, and representative LensVisualizer on/off-axis ray fans.    ║
 * ║ The stop radius is derived from the design f-number; it is not a          ║
 * ║ published stop dimension. The modeled F/2.880007 for nominalFno comes     ║
 * ║ from the rounded paraxial calibration to the modeled EFL and the patent's ║
 * ║ F/2.88.                                                                   ║
 * ║                                                                            ║
 * ║ The patent supplies only nd and νd. Glass vendor identities and           ║
 * ║ nC/nF/ng/dPgF are therefore not asserted; six-digit/class labels preserve ║
 * ║ the verified optical positions without inventing spectral data.           ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "voigtlander-apo-skopar-90f28",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER APO-SKOPAR 90mm f/2.8 VM / SL IIs",
  subtitle: "JP 2023-049919 A Example 1 — Cosina / Yuki Shibata",

  catalog: {
    lensMounts: ["leica-m", "nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "7 ELEMENTS / 7 GROUPS",
      "EFL 87.261 mm MODEL / 87.30 mm PATENT",
      "90 mm / f/2.8 MARKETED",
      "F/2.88 / 2ω = 27.44° PATENT",
      "27.4° VM / 27.5° SL IIs MARKETED AOV",
      "5 APD ELEMENTS (MANUFACTURER-MARKED)",
      "ALL-SPHERICAL UNIT FOCUS",
    ],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 90, design: 87.26085 },
    fNumber: { marketing: 2.8, design: 2.88 },
  },

  source: {
    patentNumber: "JP 2023-049919 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2023,
    authors: ["Yuki Shibata"],
    assignees: ["Cosina Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus (convex to object)",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 80.72666,
      glass: "TAC8 (HOYA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Front positive collector in the five-element positive front functional group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus (convex to object)",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 96.75289,
      glass: "FCD100 (HOYA optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote:
        "Cosina's production diagram marks L2 as abnormal partial dispersion; the patent supplies no line indices or dPgF.",
      role: "Very-low-index, high-Abbe positive element satisfying patent Conditions 1 and 2.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus (convex to object)",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 86.3251,
      glass: "FCD100 (HOYA optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote:
        "Cosina's production diagram marks L3 as abnormal partial dispersion; the patent supplies no line indices or dPgF.",
      role: "Second very-low-index, high-Abbe positive element satisfying patent Conditions 1 and 2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus (convex to object)",
      nd: 1.65412,
      vd: 39.68,
      focalLengthMm: -29.83801,
      glass: "N-KZFS5 (SCHOTT optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote:
        "Cosina's production diagram marks L4 as abnormal partial dispersion; the patent supplies no line indices or dPgF.",
      role: "Strong negative meniscus that begins the negative portion of the front functional group.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus (convex to object)",
      nd: 1.90366,
      vd: 31.32,
      focalLengthMm: -83.55088,
      glass: "N-LASF46B (SCHOTT optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote:
        "Cosina's production diagram marks L5 as abnormal partial dispersion; the patent supplies no line indices or dPgF.",
      role: "Compact high-index negative meniscus immediately ahead of the aperture stop.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.7859,
      vd: 43.94,
      focalLengthMm: 28.61083,
      glass: "NBFD11 (HOYA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Strong positive element of the separated rear functional group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus (convex to image)",
      nd: 1.788,
      vd: 47.35,
      focalLengthMm: -42.8487,
      glass: "J-LASF014 (Hikari optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote:
        "Cosina's production diagram marks L7 as abnormal partial dispersion; the patent supplies no line indices or dPgF.",
      role: "Rear negative meniscus completing the positive rear functional group.",
    },
  ],

  surfaces: [
    { label: "1", R: 40.74, d: 3.42, sd: 18.0, medium: 1 },
    { label: "2", R: 127.64, d: 0.15, sd: 18.0 },
    { label: "3", R: 31.12, d: 4.02, sd: 16.8, medium: 2 },
    { label: "4", R: 113.26, d: 0.23, sd: 16.8 },
    { label: "5", R: 22.57, d: 4.63, sd: 15.5, medium: 3 },
    { label: "6", R: 52.68, d: 2.32, sd: 15.5 },
    { label: "7", R: 115.61, d: 1.2, sd: 13.8, medium: 4 },
    { label: "8", R: 16.63, d: 3.64, rimCutDepthMm: 4.9, sd: 13.8 },
    { label: "9", R: 48.92, d: 1.2, sd: 11.3, medium: 5 },
    { label: "10", R: 29.34, d: 3.0, rimCutDepthMm: 1.76, sd: 11.3 },
    { label: "STO", R: "flat", d: 14.19 },
    { label: "12", R: 82.06, d: 5.49, sd: 14.3, medium: 6 },
    { label: "13", R: -30.06, d: 1.4, sd: 14.3 },
    { label: "14", R: -31.02, d: 1.3, sd: 14.4, medium: 7 },
    { label: "15", R: -388.64, sd: 14.4 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 39.640 mm air gap after surface 15 ends within 0.026 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.9,
    description:
      "PUBLISHED unit focus: the full optical assembly extends 10.70 mm; BF changes from 39.64 mm at infinity to 50.34 mm at the patent's ZD0 = 800 mm state.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 800,
        distanceReference: "first-surface",
        source:
          "JP 2023-049919 A, Example 1, Table 1, フォーカス可変間隔, finite column (PDF p. 8): ZD 0=800 mm is the object-to-first-surface gap (Table 1, OBJ row, PDF p. 8); ZD15=50.34 mm.",
      },
    ],
  },

  gaps: { "15": { label: "BF", values: [[39.64, 50.34]] } },

  aperture: { nominalFNumber: 2.88000737, fStops: [2.88000737, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "FRONT (101)", fromSurface: "1", toSurface: "10" },
    { text: "REAR (102)", fromSurface: "12", toSurface: "15" },
  ],
  doublets: [],

  layout: { scFill: 0.55, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
