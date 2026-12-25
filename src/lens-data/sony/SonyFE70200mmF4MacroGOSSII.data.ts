import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — SONY FE 70-200mm f/4 MACRO G OSS II                  ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Data source: WO 2024/247472 A1, Example 2 (Sony Group).           ║
 * ║ Research correlation to SEL70200G2; Sony does not identify the    ║
 * ║ patent as the production prescription.                             ║
 * ║ 19 physical elements / 13 air-separated components, organized     ║
 * ║ into seven functional zoom groups G1-G7; four aspherical surfaces.║
 * ║                                                                    ║
 * ║ Source normalization: Table 6 S2 is an inactive zero-thickness    ║
 * ║ duplicate of the L11/L12 cemented interface. It is omitted; S3    ║
 * ║ becomes the direct L11 -> L12 junction at R = 67.753 mm.          ║
 * ║ No uniform scaling is applied.                                     ║
 * ║                                                                    ║
 * ║ Zoom-only gaps: D6, D14, D18, D22. D18 reverses between Mid/Tele. ║
 * ║ Zoom + published focus gaps: D27/D30; their sum is conserved at   ║
 * ║ each zoom state, translating G6 imageward by 0.55/0.76/1.10 mm.   ║
 * ║ D27 also reverses over the zoom range. The patent prose says G3   ║
 * ║ and G6 move integrally during zoom, but Table 8 does not preserve ║
 * ║ their separation; this model follows the selected numerical table.║
 * ║                                                                    ║
 * ║ Focus status: PUBLISHED. Table 8 supplies one finite-focus state  ║
 * ║ at each zoom position: 2.289 m Wide, 3.709 m Mid, 5.814 m Tele.  ║
 * ║ zoomCloseFocusM retains all three published distance labels.       ║
 * ║ No production 0.26-0.42 m macro endpoint is reconstructed.         ║
 * ║                                                                    ║
 * ║ Aperture: Table 7 Fno = 4.12/4.36/4.14 is the modeled zoom-state   ║
 * ║ target and is stored in nominalFno. The stop radius is derived     ║
 * ║ from the design f-number at each zoom station. Originally,         ║
 * ║ the verifier recomputed Mid/Tele openings. That calibration        ║
 * ║ is not evidence of a published physical iris diameter; source      ║
 * ║ phi15 = 25.23 mm is explicitly not used as one.                    ║
 * ║                                                                    ║
 * ║ Rear S31-S34 use Table 6 effective diameters divided by two.      ║
 * ║ Other semi-diameters retain ray-envelope modeling allowances.     ║
 * ║ They were derived from exact meridional ray envelopes over the    ║
 * ║ six published zoom/focus endpoints plus representative            ║
 * ║ intermediate zoom/focus geometries, then given >=0.20 mm radial  ║
 * ║ clearance and rounded upward to 0.05 mm. The final verified SDs    ║
 * ║ cover dense intermediate zoom/focus sampling in addition to the    ║
 * ║ published endpoints; edge thickness, rim slope, conic domain, and ║
 * ║ cross-gap intrusion. Repository checks are in the audit log.      ║
 * ║                                                                    ║
 * ║ Index column: Table 6 heads it ndi and paragraph 0064 states the  ║
 * ║ d line (587.6 nm), but the printed values are e-line indices      ║
 * ║ paired with d-line Abbe numbers. 18 of the 19 equal a HOYA or     ║
 * ║ OHARA catalog ne to all five printed decimals, each with that     ║
 * ║ glass's vd at the printed one decimal; none equals a catalog      ║
 * ║ glass at the d line. The patent's own Tables 36-37 agree: they    ║
 * ║ give L61's d-line index as 1.81 with vd 22.76 and L31's index as  ║
 * ║ 1.76, the catalog nd of FD225 (1.80809) and S-LAH96 (1.76385),    ║
 * ║ where Table 6 prints 1.81643 and 1.76760. The printed values are  ║
 * ║ stored unchanged and all 19 elements are e-referenced             ║
 * ║ (indexReference "e").                                             ║
 * ║                                                                    ║
 * ║ Glass labels: the 18 carry their catalog names and trace on       ║
 * ║ catalog curves anchored to the printed index (HOYA FCD1 x2,       ║
 * ║ E-CF6, TAFD45, TAC8, FDS24, TAFD35, TAF5, FCD705, TAFD40, PCD51,  ║
 * ║ FD225, TAFD5G; OHARA S-NBH51, S-LAH96 x2, L-LAH91, S-NBH52V). L72 ║
 * ║ (1.77373 / 49.4) matches no vendor row at either line and stays   ║
 * ║ Unmatched on the Abbe estimate. The vd slot keeps the printed     ║
 * ║ d-line Abbe number (catalog ve is 0.2 to 0.4 lower). The names    ║
 * ║ select dispersion curves; they do not identify Sony's supplier.   ║
 * ║                                                                    ║
 * ║ Table 6 lists no cover glass or filter row, so there are no rear  ║
 * ║ plates. No nC/nF/ng or dPgF is authored; the APD tags are display ║
 * ║ inferences from the catalog curves, not patent designations.      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sony-fe-70-200mm-f4-macro-g-oss-ii",
  maker: "Sony",
  name: "SONY FE 70-200mm f/4 Macro G OSS II",
  subtitle: "WO 2024/247472 A1 Example 2 — strong production match; not maker-confirmed",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "19 ELEMENTS / 13 AIR-SEPARATED COMPONENTS / 7 FUNCTIONAL GROUPS",
      "DESIGN f = 72.105-192.992 mm",
      "DESIGN F/4.12 / 4.36 / 4.14",
      "4 ASPHERICAL SURFACES",
      "PUBLISHED G6 INNER FOCUS",
    ],
    elementCount: 19,
    groupCount: 13,
    acceptsTeleconverters: true, // Sony lists SEL14TC and SEL20TC for the Macro G OSS II.
    focalLengthMm: { marketing: [70, 200], design: [72.105394, 192.992121] },
    fNumber: { marketing: 4 },
  },

  source: {
    patentNumber: "WO 2024/247472 A1",
    example: { label: "Example 2", id: "2" },
    patentYear: 2024,
    authors: ["Naoki Itoku", "Takumu Yamada"],
    assignees: ["Sony Group Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Negative Meniscus, convex to object",
      nd: 1.75453,
      vd: 35.3,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -314.824,
      glass: "S-NBH51 (OHARA; catalog ne 1.75453 as printed, vd 35.33 for the printed 35.3; supplier unconfirmed)",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Positive Meniscus, convex to object",
      nd: 1.49845,
      vd: 81.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 182.295,
      glass: "FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 for the printed 81.6; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "Low-dispersion family inferred from patent coordinates and the compatible FCD1 curve (catalog ΔPgF ≈ +0.0312); not a patent APD designation or supplier identification.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Positive Meniscus, convex to object",
      nd: 1.49845,
      vd: 81.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 305.707,
      glass: "FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 for the printed 81.6; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "Low-dispersion family inferred from patent coordinates and the compatible FCD1 curve (catalog ΔPgF ≈ +0.0312); not a patent APD designation or supplier identification.",
    },
    {
      id: 4,
      name: "L21",
      label: "Element L21",
      type: "Positive Meniscus, concave to object",
      nd: 1.51978,
      vd: 52.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 65.591,
      glass: "E-CF6 (HOYA; catalog ne 1.51978 as printed, vd 52.15 for the printed 52.1; supplier unconfirmed)",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L22",
      label: "Element L22",
      type: "Negative Meniscus, concave to object",
      nd: 1.96073,
      vd: 32.3,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -126.051,
      glass: "TAFD45 (HOYA; catalog ne 1.96073 as printed, vd 32.32 for the printed 32.3; supplier unconfirmed)",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L23",
      label: "Element L23",
      type: "Negative Meniscus, convex to object",
      nd: 1.7676,
      vd: 48.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -74.827,
      glass: "S-LAH96 (OHARA; catalog ne 1.76760 as printed, vd 48.49 for the printed 48.5; supplier unconfirmed)",
    },
    {
      id: 7,
      name: "L24",
      label: "Element L24",
      type: "Biconcave Negative",
      nd: 1.73234,
      vd: 54.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -23.397,
      glass: "TAC8 (HOYA; catalog ne 1.73234 as printed, vd 54.67 for the printed 54.7; supplier unconfirmed)",
      cemented: "D3",
    },
    {
      id: 8,
      name: "L25",
      label: "Element L25",
      type: "Biconvex Positive",
      nd: 1.93024,
      vd: 24,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 43.588,
      glass: "FDS24 (HOYA; catalog ne 1.93024 as printed, vd 23.96 for the printed 24.0; supplier unconfirmed)",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L31",
      label: "Element L31",
      type: "Biconvex Positive",
      nd: 1.7676,
      vd: 48.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 30.484,
      glass: "S-LAH96 (OHARA; catalog ne 1.76760 as printed, vd 48.49 for the printed 48.5; supplier unconfirmed)",
      cemented: "D4",
    },
    {
      id: 10,
      name: "L32",
      label: "Element L32",
      type: "Negative Meniscus, concave to object",
      nd: 1.91695,
      vd: 35.2,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -85.665,
      glass: "TAFD35 (HOYA; catalog ne 1.91695 as printed, vd 35.25 for the printed 35.2; supplier unconfirmed)",
      cemented: "D4",
    },
    {
      id: 11,
      name: "L41",
      label: "Element L41",
      type: "Negative Meniscus, concave to object",
      nd: 1.82017,
      vd: 46.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -48.516,
      glass: "TAF5 (HOYA; catalog ne 1.82017 as printed, vd 46.57 for the printed 46.6; supplier unconfirmed)",
    },
    {
      id: 12,
      name: "L42",
      label: "Element L42",
      type: "Biconvex Positive",
      nd: 1.55206,
      vd: 75.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 60.485,
      glass: "FCD705 (HOYA; catalog ne 1.55206 as printed, vd 75.50 for the printed 75.5; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "Low-dispersion family inferred from patent coordinates and the compatible FCD705 curve (catalog ΔPgF ≈ +0.0232); not a patent APD designation or supplier identification.",
    },
    {
      id: 13,
      name: "L51",
      label: "Element L51",
      type: "Negative Meniscus, concave to object",
      nd: 2.00996,
      vd: 25.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -34.644,
      glass: "TAFD40 (HOYA; catalog ne 2.00996 as printed, vd 25.46 for the printed 25.5; supplier unconfirmed)",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L52",
      label: "Element L52",
      type: "Positive Meniscus, concave to object",
      nd: 1.59561,
      vd: 67,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 67.02,
      glass: "PCD51 (HOYA; catalog ne 1.59561 as printed, vd 67.00 for the printed 67.0; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "Low-dispersion family inferred from patent coordinates and the matched PCD51 curve (catalog ΔPgF ≈ +0.0055); not a patent APD designation or supplier identification.",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L53",
      label: "Element L53",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.76821,
      vd: 49.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 32.412,
      glass: "L-LAH91 (OHARA; catalog ne 1.76821 as printed, vd 49.10 for the printed 49.1; supplier unconfirmed)",
    },
    {
      id: 16,
      name: "L61",
      label: "Element L61",
      type: "Biconvex Positive",
      nd: 1.81643,
      vd: 22.8,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 75.627,
      glass: "FD225 (HOYA; catalog ne 1.81643 as printed, vd 22.76 for the printed 22.8; supplier unconfirmed)",
      cemented: "D6",
    },
    {
      id: 17,
      name: "L62",
      label: "Element L62",
      type: "Biconcave Negative",
      nd: 1.83945,
      vd: 42.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -30.889,
      glass: "TAFD5G (HOYA; catalog ne 1.83945 as printed, vd 42.72 for the printed 42.7; supplier unconfirmed)",
      cemented: "D6",
    },
    {
      id: 18,
      name: "L71",
      label: "Element L71",
      type: "Biconvex Positive",
      nd: 1.67717,
      vd: 38.3,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 76.819,
      glass: "S-NBH52V (OHARA; catalog ne 1.67717 as printed, vd 38.26 for the printed 38.3; supplier unconfirmed)",
    },
    {
      id: 19,
      name: "L72",
      label: "Element L72",
      type: "Biconcave Negative (2x Asph)",
      nd: 1.77373,
      vd: 49.4,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 18 of its 19 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -48.399,
      glass: "MC-TAF115 spectral proxy (catalog ne=1.77418 versus source 1.77373; supplier and annealing unconfirmed)",
    },
  ],

  surfaces: [
    { label: "1", R: 95.872, d: 1.8, sd: 31.35, medium: 1 },
    { label: "3", R: 67.753, d: 6.43, sd: 30.65, medium: 2 },
    { label: "4", R: 257.963, d: 0.25, sd: 30.5 },
    { label: "5", R: 129.946, d: 4.1, sd: 30.25, medium: 3 },
    { label: "6", R: 873.381, sd: 30.05 },
    { label: "7", R: -419.42, d: 4.09, sd: 13.1, medium: 4 },
    { label: "8", R: -31.635, d: 0.9, sd: 13, medium: 5 },
    { label: "9", R: -43.418, d: 0.51, sd: 13.05 },
    { label: "10", R: 70.11, d: 0.9, sd: 12.3, medium: 6 },
    { label: "11", R: 31.396, d: 6.5, sd: 11.9 },
    { label: "12", R: -29.081, d: 1, sd: 11.8, medium: 7 },
    { label: "13", R: 42.315, d: 3.03, sd: 12.6, medium: 8 },
    { label: "14", R: -937.228, sd: 12.7 },
    // Patent Table 6 prints a 25.23 mm effective diameter at the stop (phi15).
    { label: "STO", R: "flat", d: 1.1 },
    { label: "16", R: 110.448, d: 6.02, sd: 13.45, medium: 9 },
    { label: "17", R: -28.987, d: 1, sd: 13.55, medium: 10 },
    { label: "18", R: -46.698, sd: 13.75 },
    { label: "19", R: -35.404, d: 1, sd: 12.75, medium: 11 },
    { label: "20", R: -325.206, d: 0.2, sd: 13.05 },
    { label: "21", R: 37.654, d: 3.93, sd: 13.6, medium: 12 },
    { label: "22", R: -284.031, sd: 13.55 },
    { label: "23", R: -29.962, d: 1, sd: 13.35, medium: 13 },
    { label: "24", R: -212.031, d: 3.73, sd: 14.05, medium: 14 },
    { label: "25", R: -33.814, d: 1.05, sd: 14.35 },
    {
      label: "26A",
      R: 65.112,
      d: 7.67,
      sd: 15.15,
      medium: 15,
      asphere: { K: 0, A4: -7.00843e-6, A6: 4.45006e-9, A8: -4.06177e-11, A10: 1.32801e-13, A12: -1.27343e-16 },
    },
    {
      label: "27A",
      R: -38.254,
      sd: 15.35,
      asphere: { K: 0, A4: 3.41791e-6, A6: 6.73792e-10, A8: -3.44963e-11, A10: 1.1479e-13, A12: -1.07093e-16 },
    },
    { label: "28", R: 173.841, d: 2.51, sd: 13.55, medium: 16 },
    { label: "29", R: -95.133, d: 1, sd: 13.4, medium: 17 },
    { label: "30", R: 35.816, sd: 12.8 },
    { label: "31", R: 710.461, d: 4.33, sd: 16.48, medium: 18 },
    { label: "32", R: -55.991, d: 18.24, sd: 16.575 },
    {
      label: "33A",
      R: -64.017,
      d: 1.1,
      sd: 14.465,
      medium: 19,
      asphere: { K: 0, A4: -1.218e-5, A6: 1.13098e-7, A8: -4.11278e-10, A10: 7.11522e-13, A12: -3.86505e-16 },
    },
    {
      label: "34A",
      R: 90.905,
      d: 31.32,
      sd: 14.6,
      asphere: { K: 0, A4: -9.61981e-6, A6: 1.04374e-7, A8: -3.40042e-10, A10: 4.95178e-13, A12: -1.31978e-16 },
    },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      {
        focalLengthMm: 72.15,
        nominalFNumber: 4.12,
        closeFocusM: 2.289,
        label: "Wide",
        published: true,
        publishedFocus: [1],
      },
      { focalLengthMm: 119.7, nominalFNumber: 4.36, closeFocusM: 3.709, published: true, publishedFocus: [1] },
      {
        focalLengthMm: 192.89,
        nominalFNumber: 4.14,
        closeFocusM: 5.814,
        label: "Tele",
        published: true,
        publishedFocus: [1],
      },
    ],
  },

  focus: {
    closeFocusM: 2.289,
    description:
      "Published G6 inner focus: 0.55 / 0.76 / 1.10 mm imageward at Wide / Mid / Tele, reaching 2.289 / 3.709 / 5.814 m respectively. Production macro focus is not modeled.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 2119.38,
        distanceReference: "first-surface",
        source:
          "WO 2024/247472 A1, Example 2, Table 8 (PDF p. 36), near Wide column: d0 = 2119.38 mm; 撮影距離 = 2289mm; d6=2.08, d14=16.82, d18=7.75, d22=9.60, d27=5.84, d30=13.21 mm. Table 6 (PDF p. 35) lists d0 as the object-to-first-surface gap.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 3513.49,
        distanceReference: "first-surface",
        source:
          "WO 2024/247472 A1, Example 2, Table 8 (PDF p. 36), near Mid column: d0 = 3513.49 mm; 撮影距離 = 3709mm; d6=27.85, d14=2.61, d18=10.79, d22=6.12, d27=9.09, d30=24.61 mm. Table 6 (PDF p. 35) lists d0 as the object-to-first-surface gap.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 5570.44,
        distanceReference: "first-surface",
        source:
          "WO 2024/247472 A1, Example 2, Table 8 (PDF p. 36), near Tele column: d0 = 5570.44 mm; 撮影距離 = 5814mm; d6=75.53, d14=1.50, d18=9.59, d22=5.81, d27=3.90, d30=32.42 mm. Table 6 (PDF p. 35) lists d0 as the object-to-first-surface gap.",
      },
    ],
  },

  gaps: {
    "6": {
      label: "D6",
      values: [
        [2.08, 2.08],
        [27.85, 27.85],
        [75.53, 75.53],
      ],
    },
    "14": {
      label: "D14",
      values: [
        [16.82, 16.82],
        [2.61, 2.61],
        [1.5, 1.5],
      ],
    },
    "18": {
      label: "D18",
      values: [
        [7.75, 7.75],
        [10.79, 10.79],
        [9.59, 9.59],
      ],
    },
    "22": {
      label: "D22",
      values: [
        [9.6, 9.6],
        [6.12, 6.12],
        [5.81, 5.81],
      ],
    },
    "27A": {
      label: "D27",
      values: [
        [5.29, 5.84],
        [8.33, 9.09],
        [2.8, 3.9],
      ],
    },
    "30": {
      label: "D30",
      values: [
        [13.76, 13.21],
        [25.37, 24.61],
        [33.52, 32.42],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16] },

  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7", toSurface: "14" },
    { text: "G3", fromSurface: "16", toSurface: "18" },
    { text: "G4", fromSurface: "19", toSurface: "22" },
    { text: "G5", fromSurface: "23", toSurface: "27A" },
    { text: "G6 / FOCUS", fromSurface: "28", toSurface: "30" },
    { text: "G7", fromSurface: "31", toSurface: "34A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "4" },
    { text: "D2", fromSurface: "7", toSurface: "9" },
    { text: "D3", fromSurface: "12", toSurface: "14" },
    { text: "D4", fromSurface: "16", toSurface: "18" },
    { text: "D5", fromSurface: "23", toSurface: "25" },
    { text: "D6", fromSurface: "28", toSurface: "30" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
