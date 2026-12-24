import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** WO2019229849A1 Example 1; original table pp.21–23, equation p.20, Figure1 p.46.
 * Source surfaces/aspheres retained; filter FL rows29–30 are modeled in `rearPlates`
 * (traced, not drawn): S28 = 14.50 mm to FL, then 1.60 mm nd1.5168 and 1.00 mm to image.
 * Rim cuts (2026-10-27): Figure 1 draws flat lands at the rims of the concave faces 3 (L12 rear),
 * 4 (L13 front), 13 (L24 rear) and 22 (L29 rear). 13's sd rises to the drawn 29.5 mm edge and
 * rimCutDepthMm ends its cap at the former 25.00 mm rim. 3, 4 and 22 keep their 28.7 / 28.7 / 19.5 mm
 * clear radii. The 2026-10-29 Figure 1 review restores their drawn 33 / 33 / 22.8 mm
 * rims with rimExtensionSd, preserving optical apertures (13.12 native px/mm).
 * Catalog names identify inferred coordinate counterparts, not production suppliers.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-z-58f095-noct",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 58mm f/0.95 S Noct",
  subtitle: "WO2019/229849 A1 EXAMPLE 1 — NIKON / TSUBONOYA, HARADA, TAKE",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["17 ELEMENTS / 10 GROUPS", "f = 59.62 mm", "F/0.98", "2ω = 39.96°", "3 ASPHERICAL SURFACES"],
    elementCount: 17,
    groupCount: 10,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 58, design: 59.62 },
    fNumber: { marketing: 0.95, design: 0.98 },
  },

  source: {
    patentNumber: "WO 2019/229849 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2019,
    authors: ["Keisuke Tsubonoya", "Hiroki Harada", "Toshinori Take"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.90265,
      vd: 35.77,
      focalLengthMm: 106.97,
      glass:
        "903358 class; J-LASFH9 catalog spectral proxy (production supplier unspecified) (inferred coordinate counterpart)",
      apd: false,
      role: "Front positive member of cemented Da with an aspheric object-side surface.",
      cemented: "Da",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.552981,
      vd: 55.07,
      focalLengthMm: -85.70,
      glass: "553551 class; J-KZFH4 catalog spectral proxy (patent dPgF retained) (inferred coordinate counterpart)",
      apd: "patent",
      apdNote: "Patent PgF=0.54467; deviation from runtime normal line 0.6438−0.001682νd is −0.00650226",
      role: "Negative member of Da; source partial dispersion lies below the runtime normal line.",
      cemented: "Da",
      dPgF: -0.00650226,
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.46,
      focalLengthMm: -96.72,
      glass: "613445 class; J-KZFH1 catalog spectral proxy (patent dPgF retained; production supplier unspecified)",
      apd: "patent",
      apdNote: "Patent PgF=0.56396; deviation from runtime normal line is −0.00505828",
      role: "Negative member of Db; shares source glass coordinates and partial dispersion with L25.",
      cemented: "Db",
      dPgF: -0.00505828,
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 126.47,
      glass: "593679 class; J-PSKH1 catalog spectral proxy (production supplier unspecified)",
      apd: false,
      role: "Positive member of Db; shares source coordinates with L22 and L23.",
      cemented: "Db",
    },
    {
      id: 5,
      name: "L21",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.8485,
      vd: 43.79,
      focalLengthMm: 83.24,
      glass: "J-LASFH22 (Hikari, patent nd/vd match) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive singlet at the entrance to G2.",
    },
    {
      id: 6,
      name: "L22",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 115.19,
      glass:
        "593679 class; J-PSKH1 catalog spectral proxy (production supplier unspecified) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive singlet with a weak but finite rear curvature.",
    },
    {
      id: 7,
      name: "L23",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 123.54,
      glass:
        "593679 class; J-PSKH1 catalog spectral proxy (production supplier unspecified) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive member of cemented Jc before the stop.",
      cemented: "Jc",
    },
    {
      id: 8,
      name: "L24",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.738,
      vd: 32.33,
      focalLengthMm: -42.61,
      glass: "High-dispersion flint (near S-NBH53V; used ×2) (inferred coordinate counterpart)",
      apd: false,
      apdNote: "Patent PgF=0.58997; deviation from runtime normal line is +0.00054906, near normal",
      role: "Negative member of Jc; source partial dispersion is near the runtime normal line.",
      cemented: "Jc",
      dPgF: 0.00054906,
    },
    {
      id: 9,
      name: "L25",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.46,
      focalLengthMm: -46.66,
      glass: "613445 class; J-KZFH1 catalog spectral proxy (patent dPgF retained) (inferred coordinate counterpart)",
      apd: "patent",
      apdNote: "Patent PgF=0.56396; deviation from runtime normal line is −0.00505828",
      role: "Negative member of Jd after the stop; shares source coordinates with L13.",
      cemented: "Jd",
      dPgF: -0.00505828,
    },
    {
      id: 10,
      name: "L26",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 72.81,
      glass: "498826 class; J-FKH1 catalog spectral proxy (production supplier unspecified)",
      apd: false,
      role: "Positive member of Jd with the highest source Abbe number in this example.",
      cemented: "Jd",
    },
    {
      id: 11,
      name: "L27",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 50.56,
      glass: "S-LAH58 (OHARA); used ×3 (inferred coordinate counterpart)",
      apd: false,
      role: "Positive singlet in G2; shares source glass coordinates with L31 and L33.",
    },
    {
      id: 12,
      name: "L28",
      label: "Element 12",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.95375,
      vd: 32.33,
      focalLengthMm: 51.79,
      glass: "S-LAH98 (OHARA) / TAFD45 (HOYA) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive member of De with an aspheric front face and the highest source index.",
      cemented: "De",
    },
    {
      id: 13,
      name: "L29",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.738,
      vd: 32.33,
      focalLengthMm: -40.94,
      glass: "738323 class; J-KZFH9 catalog spectral proxy (patent dPgF retained) (inferred coordinate counterpart)",
      apd: false,
      apdNote: "Patent PgF=0.58997; deviation from runtime normal line is +0.00054906, near normal",
      role: "Negative member of De; its rear face bounds the variable D22 focus gap.",
      cemented: "De",
      dPgF: 0.00054906,
    },
    {
      id: 14,
      name: "L31",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 50.71,
      glass: "S-LAH58 (OHARA; same as L27) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive member of the first fixed rear doublet Df.",
      cemented: "Df",
    },
    {
      id: 15,
      name: "L32",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.13,
      focalLengthMm: -47.48,
      glass: "E-FD15 (HOYA, patent nd/vd match) (inferred coordinate counterpart)",
      apd: false,
      role: "Negative member of Df with the lowest source Abbe number in this example.",
      cemented: "Df",
    },
    {
      id: 16,
      name: "L33",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 46.23,
      glass: "S-LAH58 (OHARA; same as L27) (inferred coordinate counterpart)",
      apd: false,
      role: "Positive member of the final fixed doublet Dg.",
      cemented: "Dg",
    },
    {
      id: 17,
      name: "L34",
      label: "Element 17",
      type: "Biconcave Negative (1× Asph)",
      nd: 1.765538,
      vd: 46.76,
      focalLengthMm: -50.18,
      glass: "Q-LASFPH2S (Hikari, patent nd/vd match) (inferred coordinate counterpart)",
      apd: false,
      role: "Final negative member with a fourteenth-order aspheric exit surface; fabrication method is unspecified.",
      cemented: "Dg",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── G1 (front corrector, negative): doublet Da (L11+L12), doublet Db (L13+L14) ──
    {
      label: "1A",
      R: 108.488,
      d: 7.65,
      sd: 33.5,
      medium: 1,
      asphere: {
        K: 0,
        A4: -3.82177e-7,
        A6: -6.06486e-11,
        A8: -3.80172e-15,
        A10: -1.32266e-18,
      },
    }, // L11 front [asph]
    { label: "2", R: -848.55, d: 2.8, sd: 33, medium: 2 }, // L11→L12 junction
    { label: "3", R: 50.252, d: 18.12, sd: 28.7, rimExtensionSd: 33 }, // L12 rear → air
    { label: "4", R: -60.72, d: 2.8, sd: 28.7, rimExtensionSd: 33, medium: 3 }, // L13 front
    { label: "5", R: 2497.5, d: 9.15, sd: 33, medium: 4 }, // L13→L14 junction
    { label: "6", R: -77.239, d: 0.4, sd: 33 }, // L14 rear → air
    // ── G2 (master group, positive): L21, L22, Jc (L23+L24), [STO], Jd (L25+L26), L27, De (L28+L29) ──
    { label: "7", R: 113.763, d: 10.95, sd: 35.3, medium: 5 }, // L21 front
    { label: "8", R: -178.06, d: 0.4, sd: 35.3 }, // L21 rear → air
    { label: "9", R: 70.659, d: 9.74, sd: 32.3, medium: 6 }, // L22 front
    { label: "10", R: -1968.5, d: 0.2, sd: 32.3 }, // L22 rear → air
    { label: "11", R: 289.687, d: 8.0, sd: 29.5, medium: 7 }, // L23 front
    { label: "12", R: -97.087, d: 2.8, sd: 29.5, medium: 8 }, // L23→L24 junction
    { label: "13", R: 47.074, d: 8.7, sd: 29.5, rimCutDepthMm: 7.19 }, // L24 rear → air
    { label: "STO", R: "flat", d: 5.29 }, // Aperture stop (patent surface 14)
    { label: "15", R: -95.23, d: 2.2, sd: 24.8, medium: 9 }, // L25 front
    { label: "16", R: 41.204, d: 11.55, sd: 24.8, medium: 10 }, // L25→L26 junction
    { label: "17", R: -273.092, d: 0.2, sd: 24.8 }, // L26 rear → air
    { label: "18", R: 76.173, d: 9.5, sd: 25.5, medium: 11 }, // L27 front
    { label: "19", R: -101.575, d: 0.2, sd: 25.5 }, // L27 rear → air
    {
      label: "20A",
      R: 176.128,
      d: 7.45,
      sd: 23.3,
      medium: 12,
      asphere: {
        K: 0,
        A4: -1.15028e-6,
        A6: -4.51771e-10,
        A8: 2.7267e-13,
        A10: -7.66812e-17,
      },
    }, // L28 front [asph]
    { label: "21", R: -67.221, d: 1.8, sd: 22.8, medium: 13 }, // L28→L29 junction
    { label: "22", R: 55.51, sd: 19.5, rimExtensionSd: 22.8 }, // L29 rear → D22 [variable]
    // ── GR (rear corrector, weakly positive): doublet Df (L31+L32), doublet Dg (L33+L34) ──
    { label: "23", R: 71.413, d: 6.35, sd: 19.5, medium: 14 }, // L31 front
    { label: "24", R: -115.025, d: 1.81, sd: 19.5, medium: 15 }, // L31→L32 junction
    { label: "25", R: 46.943, d: 0.8, sd: 19.5 }, // L32 rear → air
    { label: "26", R: 55.281, d: 9.11, sd: 19.2, medium: 16 }, // L33 front
    { label: "27", R: -144.041, d: 3.0, sd: 19.2, medium: 17 }, // L33→L34 junction
    {
      label: "28A",
      R: 52.858,
      d: 14.5,
      sd: 19.2,
      asphere: {
        K: 0,
        A4: 3.18645e-6,
        A6: -1.14718e-8,
        A8: 7.74567e-11,
        A10: -2.24225e-13,
        A12: 3.3479e-16,
        A14: -1.7047e-19,
      },
    }, // L34 rear [asph] → gap to the FL plate
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.4999126452981072,
    description:
      "Source near station beta−0.194 corresponds to about 49.99 cm object-to-image, including the FL plate. GF and stop move 18.61 mm objectward; GR stays fixed. Intermediate motion is interpolated.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 320.55,
        distanceReference: "first-surface",
        sourceMagnification: "0.194",
        source: "WO 2019/229849 A1, Example 1 (PDF p. 23): prints “β −0.194” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.19426.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  /* (moved from var) ── Variable air spacings (focus mechanism) ──
   *  Unit focus: entire GF (surfaces 1A–22) translates toward object.
   *  GR (surfaces 23–28A) remains fixed.
   *  D22 = GF→GR air gap; increases from 2.68 mm (∞) to 21.29 mm (0.5 m).
   */
  gaps: { "22": { label: "D22", values: [[2.68, 21.29]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 0.98, fStops: [0.98, 1.0, 1.1, 1.2, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Filter FL (patent surfaces 29–30): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 64.14,
      glass: "J-BK7A",
      gapAfterMm: 1.0,
      source: "WO 2019/229849 A1, Example 1 Table 1 surfaces 29–30",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists a filter FL between the last lens group and the image plane without saying whose it is. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (−)", fromSurface: "1A", toSurface: "6" },
    { text: "G2 (+)", fromSurface: "7", toSurface: "22" },
    { text: "GR (+)", fromSurface: "23", toSurface: "28A" },
  ],
  doublets: [
    { text: "Da", fromSurface: "1A", toSurface: "3" },
    { text: "Db", fromSurface: "4", toSurface: "6" },
    { text: "Jc", fromSurface: "11", toSurface: "13" },
    { text: "Jd", fromSurface: "15", toSurface: "17" },
    { text: "De", fromSurface: "20A", toSurface: "22" },
    { text: "Df", fromSurface: "23", toSurface: "25" },
    { text: "Dg", fromSurface: "26", toSurface: "28A" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.55, yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
