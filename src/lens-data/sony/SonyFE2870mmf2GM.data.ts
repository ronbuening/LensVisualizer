import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SONY FE 28-70mm F2 GM (SEL2870GM)            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO 2025/263124 A1, Example 1 (Sony Group Corp.)      ║
 * ║  Positive-lead 7-group zoom, constant F/2.06 aperture.             ║
 * ║  20 elements / 14 groups, 10 aspherical surfaces on 5 elements.    ║
 * ║  Focus: Dual-group floating inner focus (G5 neg + G6 pos).         ║
 * ║                                                                    ║
 * ║  Extending zoom (L grows from 155.40 to 170.88 mm, W→T).          ║
 * ║  Zoom variable gaps: d5, d12, d18 (zoom only).                    ║
 * ║  Focus variable gaps: d26, d28, d30 (zoom + focus).               ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent-listed effective diameters (φi) divided by 2. Non-stop   ║
 * ║    sd = φi / 2 directly from [表1].                                ║
 * ║                                                                    ║
 * ║  NOTE ON THE INDEX COLUMN AND GLASS LABELS:                        ║
 * ║    [表1] heads the index column "ndi" and ¶0059 defines it at the  ║
 * ║    d line (587.6 nm), but the printed values are e-line indices    ║
 * ║    paired with d-line Abbe numbers: 17 of the 20 equal a catalog   ║
 * ║    ne to five decimals with that glass's vd, and none equals a     ║
 * ║    catalog nd. The printed values are stored unchanged and all     ║
 * ║    20 elements are e-referenced (indexReference "e"). 17 carry     ║
 * ║    the catalog name and trace on its curve anchored to the         ║
 * ║    printed index: 14 on HOYA rows, and the aspheres L31, L45 and   ║
 * ║    L61 on HIKARI moulding glasses Q-LASFH58S and Q-PSKH4S. L21,    ║
 * ║    L51 and L73 match no vendor row and stay Unmatched on the       ║
 * ║    Abbe estimate. The vd slot                                      ║
 * ║    keeps the printed d-line Abbe number (catalog ve is 0.1 to      ║
 * ║    0.5 lower). The table lists no cover glass or filter, so        ║
 * ║    there are no rearPlates.                                        ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sony-fe-28-70mm-f2-gm",
  maker: "Sony",
  name: "SONY FE 28-70mm f/2 GM",
  subtitle: "WO 2025/263124 A1 Example 1 — Sony Group / Yamasaki, Yamada",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "20 ELEMENTS / 14 GROUPS",
      "f = 28.86–67.87 mm",
      "F/2.06",
      "2ω = 73.71–35.36°",
      "10 ASPHERICAL SURFACES (5 elements)",
    ],
    elementCount: 20,
    groupCount: 14,
    focalLengthMm: { marketing: [28, 70], design: [28.86, 67.87] },
    fNumber: { marketing: 2.0, design: 2.06 },
  },

  source: {
    patentNumber: "WO 2025/263124 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2025,
    authors: ["Takashi Yamasaki", "Iwao Yamada"],
    assignees: ["Sony Group Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // ── G1 — Front Collector ──
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.95825,
      vd: 18.0,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -611.1,
      glass: "FDS18 (HOYA; catalog ne 1.95825 as printed, vd 17.98 for the printed 18.0; supplier unconfirmed)",
      apd: false,
      role: "Ultra-high-index dense flint; chromatic counterweight for L12 in front collector doublet",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.59489,
      vd: 68.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +242.8,
      glass: "FCD515 (HOYA; catalog ne 1.59489 as printed, vd 68.62 for the printed 68.6; supplier unconfirmed)",
      apd: false,
      role: "Fluorophosphate crown; low-dispersion partner in D1, probable ED element (νd = 68.6)",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.59561,
      vd: 67.0,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +136.6,
      glass: "PCD51 (HOYA; catalog ne 1.59561 as printed, vd 67.00 for the printed 67.0; supplier unconfirmed)",
      apd: false,
      role: "Phosphate crown; bulk positive power of G1 front collector",
    },
    // ── G2 — Variator ──
    {
      id: 4,
      name: "L21",
      label: "Element 4",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.77373,
      vd: 49.4,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -32.3,
      glass:
        "Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line rows are 0.0004 or more away)",
      apd: false,
      role: "Dual-aspherical variator front; controls SA and coma across zoom range. Probable XA element.",
    },
    {
      id: 5,
      name: "L22",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7766,
      vd: 29.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -23.3,
      glass: "NBFD29 (HOYA; catalog ne 1.77660 as printed, vd 29.74 for the printed 29.7; supplier unconfirmed)",
      apd: false,
      role: "Dense flint; strong divergence in variator doublet D2",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L23",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.93024,
      vd: 24.0,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +20.6,
      glass: "FDS24 (HOYA; catalog ne 1.93024 as printed, vd 23.96 for the printed 24.0; supplier unconfirmed)",
      apd: false,
      role: "Ultra-high-index dense flint; partial compensator in net-negative D2 doublet",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L24",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.6998,
      vd: 55.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -63.0,
      glass: "LAC14 (HOYA; catalog ne 1.69980 as printed, vd 55.46 for the printed 55.5; supplier unconfirmed)",
      apd: false,
      role: "Lanthanum crown field flattener at G2 rear; Petzval compensation",
    },
    // ── G3 — Aperture Stop + Front Relay ──
    {
      id: 8,
      name: "L31",
      label: "Element 8",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.85612,
      vd: 40.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +39.7,
      glass:
        "Q-LASFH58S (HIKARI moulding glass; catalog ne 1.85612 as printed, vd 40.12 for the printed 40.1; supplier unconfirmed)",
      apd: false,
      role: "Dual-aspherical post-stop element; primary on-axis wavefront correction at F/2. Probable XA element.",
    },
    {
      id: 9,
      name: "L32",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +200.9,
      glass: "FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate; FCD100 catalog PgF 0.5336, about +0.050 above the engine's normal line",
      role: "First of three Super ED elements; axial color correction in relay section",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L33",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.57125,
      vd: 56.0,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -53.6,
      glass: "BAC4 (HOYA; catalog ne 1.57125 as printed, vd 56.04 for the printed 56.0; supplier unconfirmed)",
      apd: false,
      role: "Barium crown; achromatizing partner for Super ED L32, secondary spectrum correction",
      cemented: "D3",
    },
    // ── G4 — Central Relay ──
    {
      id: 11,
      name: "L41",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 2.00912,
      vd: 29.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -71.8,
      glass: "TAFD55 (HOYA; catalog ne 2.00912 as printed, vd 29.13 for the printed 29.1; supplier unconfirmed)",
      apd: false,
      role: "Highest-index glass in design (printed ne 2.009); dispersive partner for Super ED L42",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L42",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +68.2,
      glass: "FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate; FCD100 catalog PgF 0.5336, about +0.050 above the engine's normal line",
      role: "Second Super ED element; cemented to ultra-dense flint for efficient achromatization",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L43",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +50.7,
      glass: "FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate; FCD100 catalog PgF 0.5336, about +0.050 above the engine's normal line",
      role: "Third Super ED element; second chromatic correction stage in G4",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L44",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.86252,
      vd: 25.2,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -35.4,
      glass: "NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 for the printed 25.2; supplier unconfirmed)",
      apd: false,
      role: "Dense flint; dispersive counterbalance for Super ED L43 (Δνd = 69.9)",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L45",
      label: "Element 15",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.85612,
      vd: 40.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +23.4,
      glass:
        "Q-LASFH58S (HIKARI moulding glass; catalog ne 1.85612 as printed, vd 40.12 for the printed 40.1; supplier unconfirmed)",
      apd: false,
      role: "Strongest positive singlet in design; largest aspherical departure (A4 = −1.044e-5). Probable XA element.",
    },
    // ── G5 — First Focus Group (GMF1) ──
    {
      id: 16,
      name: "L51",
      label: "Element 16",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.85659,
      vd: 40.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -41.9,
      glass:
        "Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line row is HOYA M-TAFD305 at 1.85639, 0.00020 below)",
      apd: false,
      role: "Single-element focus group GMF1; translates toward image at close focus. Driven by dual XD linear motors.",
    },
    // ── G6 — Second Focus Group (GMF2 = GMR) ──
    {
      id: 17,
      name: "L61",
      label: "Element 17",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.59456,
      vd: 66.9,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +68.3,
      glass:
        "Q-PSKH4S (HIKARI moulding glass; catalog ne 1.59456 as printed, vd 66.92 for the printed 66.9; supplier unconfirmed)",
      apd: false,
      role: "Single-element focus group GMF2; translates toward object at close focus. Floating partner to G5.",
    },
    // ── G7 — Rear Group (GR, fixed) ──
    {
      id: 18,
      name: "L71",
      label: "Element 18",
      type: "Positive Meniscus",
      nd: 2.00009,
      vd: 16.5,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: +39.8,
      glass: "FDS16-W (HOYA; catalog ne 2.00009 as printed, vd 16.48 for the printed 16.5; supplier unconfirmed)",
      apd: false,
      role: "Second-highest index (printed ne 2.000), lowest νd in design; lateral color correction at image periphery",
      cemented: "D6",
    },
    {
      id: 19,
      name: "L72",
      label: "Element 19",
      type: "Negative Meniscus",
      nd: 1.86252,
      vd: 25.2,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -43.2,
      glass: "NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 for the printed 25.2; supplier unconfirmed)",
      apd: false,
      role: "Dense flint; completes lateral chromatic corrector pair with L71",
      cemented: "D6",
    },
    {
      id: 20,
      name: "L73",
      label: "Element 20",
      type: "Negative Meniscus",
      nd: 1.85659,
      vd: 40.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column ndi and states the d line, but 17 of its 20 indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -71.9,
      glass:
        "Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line row is HOYA M-TAFD305 at 1.85639, 0.00020 below)",
      apd: false,
      role: "Final element; field curvature correction, maintains short BFD",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ──
   *  Patent sag equation (¶0061): standard even-polynomial form with K = 0 for all surfaces.
   *  Coefficients from [表4]. Patent provides up to A12; A14 set to 0.
   */
  surfaces: [
    // ── G1 — Front Collector (L11+L12 cemented, L13 singlet) ──
    { label: "1", R: 177.085, d: 2.2, sd: 35.475, medium: 1 },
    { label: "2", R: 135.141, d: 5.89, sd: 34.52, medium: 2 },
    { label: "3", R: 2066.572, d: 0.24, sd: 34.085 },
    { label: "4", R: 56.538, d: 7.81, sd: 30.41, medium: 3 },
    { label: "5", R: 175.851, sd: 29.695 }, // d5 variable (zoom only)

    // ── G2 — Variator (L21 2×asph, L22+L23 cemented, L24 singlet) ──
    {
      label: "6A",
      R: 120.462,
      d: 1.3,
      sd: 20.92,
      medium: 4,
      asphere: { K: 0, A4: 9.62187e-7, A6: -2.70673e-9, A8: 2.10673e-11, A10: -4.19378e-14, A12: 3.32196e-17, A14: 0 },
    },
    { label: "7A", R: 20.583, d: 10.2, sd: 15.805, asphere: { K: 0, A4: -2.94633e-6, A6: -9.14106e-9, A8: 1.69071e-11, A10: 0, A12: 0, A14: 0 } },
    { label: "8", R: -59.408, d: 1.05, sd: 15.13, medium: 5 },
    { label: "9", R: 26.235, d: 7.37, sd: 13.985, medium: 6 },
    { label: "10", R: -61.353, d: 1.74, sd: 13.64 },
    { label: "11", R: -33.119, d: 1.0, sd: 13.495, medium: 7 },
    { label: "12", R: -134.707, sd: 14.165 }, // d12 variable (zoom only)

    // ── G3 — Aperture Stop + Front Relay (STO, L31 2×asph, L32+L33 cemented) ──
    // Patent Table 1 [表1] prints a 30.12 mm effective diameter at the stop.
    { label: "STO", R: "flat", d: 0.65 },
    {
      label: "14A",
      R: 36.963,
      d: 5.63,
      sd: 16.3,
      medium: 8,
      asphere: { K: 0, A4: -3.91536e-6, A6: 2.86546e-9, A8: -1.68068e-11, A10: 1.92541e-14, A12: 0, A14: 0 },
    },
    {
      label: "15A",
      R: -387.72,
      d: 0.2,
      sd: 16.215,
      asphere: { K: 0, A4: -1.69211e-6, A6: 6.44242e-9, A8: -1.6449e-11, A10: 1.96892e-14, A12: 0, A14: 0 },
    },
    { label: "16", R: 318.226, d: 2.63, sd: 16.085, medium: 9 },
    { label: "17", R: -121.356, d: 1.1, sd: 15.96, medium: 10 },
    { label: "18", R: 41.063, sd: 15.505 }, // d18 variable (zoom only)

    // ── G4 — Central Relay (L41+L42 cemented, L43+L44 cemented, L45 2×asph) ──
    { label: "19", R: 31.55, d: 1.1, sd: 16.135, medium: 11 },
    { label: "20", R: 21.594, d: 6.48, sd: 15.385, medium: 12 },
    { label: "21", R: 70.882, d: 0.2, sd: 15.44 },
    { label: "22", R: 39.91, d: 7.81, sd: 15.7, medium: 13 },
    { label: "23", R: -47.001, d: 1.1, sd: 15.645, medium: 14 },
    { label: "24", R: 88.218, d: 0.3, sd: 15.945 },
    {
      label: "25A",
      R: 37.15,
      d: 8.77,
      sd: 16.485,
      medium: 15,
      asphere: { K: 0, A4: -1.04403e-5, A6: 5.80346e-10, A8: -8.40867e-12, A10: 1.49302e-14, A12: 0, A14: 0 },
    },
    { label: "26A", R: -38.637, sd: 16.49, asphere: { K: 0, A4: 5.26576e-6, A6: -1.01818e-8, A8: 4.33812e-12, A10: 0, A12: 0, A14: 0 } }, // d26 variable (zoom + focus)

    // ── G5 — First Focus Group / GMF1 (L51 2×asph) ──
    {
      label: "27A",
      R: 179.932,
      d: 1.05,
      sd: 15.03,
      medium: 16,
      asphere: { K: 0, A4: 9.67086e-6, A6: -3.48204e-8, A8: 6.39413e-11, A10: -6.13814e-14, A12: 0, A14: 0 },
    },
    {
      label: "28A",
      R: 29.861,
      sd: 14.535,
      asphere: { K: 0, A4: 9.65105e-6, A6: -2.55505e-8, A8: 3.0368e-11, A10: -5.50418e-14, A12: 0, A14: 0 },
    }, // d28 variable (zoom + focus)

    // ── G6 — Second Focus Group / GMF2 = GMR (L61 2×asph) ──
    {
      label: "29A",
      R: 54.311,
      d: 6.32,
      sd: 17.18,
      medium: 17,
      asphere: { K: 0, A4: 9.91829e-7, A6: -3.28976e-9, A8: 3.42617e-11, A10: -3.69859e-14, A12: 0, A14: 0 },
    },
    {
      label: "30A",
      R: -153.712,
      sd: 17.255,
      asphere: { K: 0, A4: -3.674e-6, A6: -7.32926e-9, A8: 5.31073e-11, A10: -5.80714e-14, A12: 0, A14: 0 },
    }, // d30 variable (zoom + focus)

    // ── G7 — Rear Group / GR (L71+L72 cemented, L73 singlet) ──
    { label: "31", R: -165.491, d: 5.33, sd: 16.93, medium: 18 },
    { label: "32", R: -32.588, d: 1.1, sd: 16.985, medium: 19 },
    { label: "33", R: -264.824, d: 5.14, sd: 16.97 },
    { label: "34", R: -59.168, d: 1.2, sd: 16.925, medium: 20 },
    // Table 1 ends at 36 (IMG, diameter 43.66 mm). The image plane is implicit after the last air gap.
    { label: "35", R: -1500.0, d: 15.53, sd: 17.99 },
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom positions ──
     *  Three positions from [表2]: Wide 28.86 mm, Mid 44.39 mm, Tele 67.87 mm.
     *  Zoom ratio 2.35×. Lens extends ~15 mm from wide to tele.
     */
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 28.86, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 44.39, published: true, publishedFocus: [1] },
      { focalLengthMm: 67.87, label: "Tele", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.38,
    description:
      "Dual-group floating inner focus: G5 (L51, negative) moves toward image, " +
      "G6 (L61, positive) moves toward object. Four XD linear motors (two per group).",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 222.83,
        distanceReference: "first-surface",
        source:
          "WO 2025/263124 A1, Example 1, Table 3, Wide finite column, d0 row (PDF p. 27): d0 = 222.83; D5=0.8 mm; D12=23.32 mm; D18=8.07 mm; D26=4.79 mm; D28=5.9 mm; BF=2.07 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 218.28,
        distanceReference: "first-surface",
        source:
          "WO 2025/263124 A1, Example 1, Table 3, Mid finite column, d0 row (PDF p. 27): d0 = 218.28; D5=13.82 mm; D12=10.61 mm; D18=6.53 mm; D26=6.65 mm; D28=5.39 mm; BF=6.51 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 207.35,
        distanceReference: "first-surface",
        source:
          "WO 2025/263124 A1, Example 1, Table 3, Tele finite column, d0 row (PDF p. 27): d0 = 207.35; D5=26.1 mm; D12=2.24 mm; D18=5.13 mm; D26=7.1 mm; D28=5.54 mm; BF=14.31 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings ──
   *  From [表3]. Format: [[d_inf, d_close], ...] per zoom position.
   *  d5, d12, d18 = zoom-only gaps (identical inf/close values).
   *  d26, d28, d30 = zoom + focus gaps (focus groups G5, G6 translate).
   *  Close focus at 378 mm object distance (production spec 0.38 m).
   */
  gaps: {
    // Zoom-only gaps
    "5": {
      label: "D5",
      values: [
        [0.8, 0.8],
        [13.82, 13.82],
        [26.1, 26.1],
      ],
    },
    "12": {
      label: "D12",
      values: [
        [23.32, 23.32],
        [10.61, 10.61],
        [2.24, 2.24],
      ],
    },
    "18": {
      label: "D18",
      values: [
        [8.07, 8.07],
        [6.53, 6.53],
        [5.13, 5.13],
      ],
    },
    // Zoom + focus gaps
    "26A": {
      label: "D26",
      values: [
        [3.38, 4.79],
        [3.86, 6.65],
        [2.28, 7.1],
      ],
    },
    "28A": {
      label: "D28",
      values: [
        [7.38, 5.9],
        [8.44, 5.39],
        [11.98, 5.54],
      ],
    },
    "30A": {
      label: "BF",
      values: [
        [2.0, 2.07],
        [6.25, 6.51],
        [12.7, 14.31],
      ],
    },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.06, fStops: [2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  sensorStack: {
    source: "air",
    note: "Table 1 gives 15.53 mm of air from surface 35 to the image plane (36). It lists no filter or cover glass.",
  },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "5" },
    { text: "G2", fromSurface: "6A", toSurface: "12" },
    { text: "G3", fromSurface: "STO", toSurface: "18" },
    { text: "G4", fromSurface: "19", toSurface: "26A" },
    { text: "G5", fromSurface: "27A", toSurface: "28A" },
    { text: "G6", fromSurface: "29A", toSurface: "30A" },
    { text: "G7", fromSurface: "31", toSurface: "35" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
    { text: "D4", fromSurface: "19", toSurface: "21" },
    { text: "D5", fromSurface: "22", toSurface: "24" },
    { text: "D6", fromSurface: "31", toSurface: "33" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.45, yScFill: 0.32 },
} satisfies LensDataV2Input;

export default LENS_DATA;
