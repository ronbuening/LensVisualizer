import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — FUJIFILM FUJINON GF 63mm f/2.8 R WR                                           ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2017/0242219 A1, Example 1 (FUJIFILM Corporation / Masato Kondo).          ║
 * ║  10 elements / 8 air-separated physical groups; all-spherical prescription.                 ║
 * ║                                                                                              ║
 * ║  Marketing/design separation:                                                               ║
 * ║    Production: 63 mm, f/2.8, 46.9° diagonal angle of view on 43.8 × 32.9 mm, 0.50 m MFD.   ║
 * ║    Patent model: EFL 62.1249821 mm, f/2.87, maximum full field 51.6°.                        ║
 * ║    nominalFno therefore uses the modeled 2.87 value that controls stop/pupil geometry.       ║
 * ║                                                                                              ║
 * ║  Focus status: CONSTRAINED_RECONSTRUCTION.                                                  ║
 * ║    Patent ¶0054 fixes G1 + STO + G2 as one rigid front-focus assembly moving objectward,     ║
 * ║    with G3 fixed to the image plane, but publishes no close-focus spacing table.             ║
 * ║    Solving the 0.50 m manufacturer MFD gives 12.9074477062 mm front-assembly travel,         ║
 * ║    represented here as D14 = 1.2600 → 14.1674477062 mm. This predicts 0.17119×.             ║
 * ║                                                                                              ║
 * ║  Rear plate:                                                                                ║
 * ║    Patent PP (Table 1 S20–S21: 3.2500 mm, nd 1.51680, νd 64.20; optional filter/protective  ║
 * ║    plate) is modeled in `rearPlates` (traced, not drawn) with its 0.8182 mm gap to IMG.     ║
 * ║    S19 keeps the patent's 30.0000 mm gap to PP (air-equivalent Bf 32.9608687764 mm).        ║
 * ║                                                                                              ║
 * ║  Semi-diameters:                                                                             ║
 * ║    No source SDs are published. The stop radius is reconstructed from the patent f/2.87.     ║
 * ║    Optical rims are estimated from Fig. 1 at 600 dpi (33.38 µm/px), excluding flanges.
 * ║    The second viewer pass refines the front assembly and rear doublet rim progression.
 * ║    Surface clearance and image-circle bounds constrain the inferred apertures.
 * ║                                                                                              ║
 * ║  Glass discipline:                                                                           ║
 * ║    The patent publishes nd/νd only. Six-digit/class labels are used where supplier identity  ║
 * ║    is not source-proven. nC/nF/ng/dPgF are intentionally not authored because the patent     ║
 * ║    does not publish them and most supplier assignments are non-unique. L21 is the ED element ║
 * ║    shown in Fujifilm's official production cross-section; FCD505 is a class-level match.     ║
 * ║                                                                                              ║
 * ║  Scaling: none (s = 1.0).                                                                    ║
 * ╚══════════════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "fujifilm-fujinon-gf-63mm-f28-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON GF 63mm f/2.8 R WR",
  subtitle: "US 2017/0242219 A1 Example 1 — constrained production-focus reconstruction",

  catalog: {
    lensMounts: ["fujifilm-g"],
    imageFormat: "44x33",
    specs: [
      "10 ELEMENTS / 8 GROUPS / 1 ED",
      "63mm marketed / 62.125mm design",
      "f/2.8 marketed / f/2.87 design",
      "46.9° production diagonal angle of view",
      "0.50m MFD / 0.17× max magnification",
    ],
    elementCount: 10,
    groupCount: 8,
    /* ── Product and patent metadata ── */
    focalLengthMm: { marketing: 63, design: 62.1249820968 },
    fNumber: { marketing: 2.8, design: 2.87 },
  },

  source: {
    patentNumber: "US 2017/0242219 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2017,
    authors: ["Masato Kondo"],
    assignees: ["Fujifilm Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Positive Meniscus",
      nd: 1.95375,
      vd: 32.32,
      focalLengthMm: 61.91184,
      glass: "954323 — high-index flint class",
      apd: false,
      role: "Front positive meniscus of G1.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.24,
      focalLengthMm: 53.685298,
      glass: "487702 — low-dispersion crown class",
      apd: false,
      role: "Second positive meniscus of G1.",
      diagramLabel: "L12",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.13,
      focalLengthMm: -26.776688,
      glass: "699301 — dense-flint class",
      apd: false,
      role: "Negative rear meniscus of G1.",
      diagramLabel: "L13",
    },
    {
      id: 4,
      name: "L21",
      label: "L21",
      type: "Positive Meniscus",
      nd: 1.59282,
      vd: 68.62,
      focalLengthMm: 139.997886,
      glass: "593686 — FCD505-class ED crown (supplier unproven)",
      // Compatible catalog curve supports APD; production glass identity is unresolved.
      apd: "inferred",
      role: "Object-side member of the L21+L22 cemented pair; production ED element.",
      diagramLabel: "L21",
      cemented: "L21+L22",
    },
    {
      id: 5,
      name: "L22",
      label: "L22",
      type: "Negative Meniscus",
      nd: 1.5927,
      vd: 35.31,
      focalLengthMm: -44.01419,
      glass: "593353 — flint class",
      apd: false,
      role: "Negative cemented partner to L21.",
      diagramLabel: "L22",
      cemented: "L21+L22",
    },
    {
      id: 6,
      name: "L23",
      label: "L23",
      type: "Positive Meniscus",
      nd: 1.788,
      vd: 47.37,
      focalLengthMm: 86.630579,
      glass: "788474 — lanthanum high-index class",
      apd: false,
      role: "Positive meniscus in G2.",
      diagramLabel: "L23",
    },
    {
      id: 7,
      name: "L24",
      label: "L24",
      type: "Positive Meniscus",
      nd: 1.816,
      vd: 46.62,
      focalLengthMm: 59.211458,
      glass: "816466 — lanthanum high-index class",
      apd: false,
      role: "Positive rear meniscus of G2.",
      diagramLabel: "L24",
    },
    {
      id: 8,
      name: "L31",
      label: "L31",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.53,
      focalLengthMm: 50.448806,
      glass: "697555 — lanthanum crown class",
      apd: false,
      role: "Positive object-side member of the fixed G3 cemented pair.",
      diagramLabel: "L31",
      cemented: "L31+L32",
    },
    {
      id: 9,
      name: "L32",
      label: "L32",
      type: "Plano-Concave Negative",
      nd: 1.60342,
      vd: 38.03,
      focalLengthMm: -69.619834,
      glass: "603380 — F5/TIM5 flint class",
      apd: false,
      role: "Negative plano-concave cemented partner to L31.",
      diagramLabel: "L32",
      cemented: "L31+L32",
    },
    {
      id: 10,
      name: "L33",
      label: "L33",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.14,
      focalLengthMm: -222.939993,
      glass: "516641 — crown class",
      apd: false,
      role: "Rear negative meniscus of fixed G3.",
      diagramLabel: "L33",
    },
  ],

  /* ── Surface prescription: Example 1 (PP plate S20–S21 in `rearPlates`) ── */
  surfaces: [
    { label: "1", R: 32.3262, d: 4.23, sd: 16.6, medium: 1 },
    { label: "2", R: 66.8687, d: 0.13, sd: 16.6 },
    { label: "3", R: 21.5069, d: 5.21, sd: 13.4, medium: 2 },
    { label: "4", R: 111.0969, d: 0.05, sd: 13.4 },
    { label: "5", R: 92.4044, d: 1.6, sd: 13.15, medium: 3 },
    { label: "6", R: 15.4525, d: 7.908, sd: 9.0 },
    { label: "STO", R: "flat", d: 10.211 },
    { label: "8", R: -18.1789, d: 2.36, sd: 10.4, medium: 4 },
    { label: "9", R: -15.633, d: 1.05, sd: 10.4, medium: 5 },
    { label: "10", R: -39.9853, d: 0.68, sd: 12.0 },
    { label: "11", R: -59.5014, d: 2.96, sd: 13.6, medium: 6 },
    { label: "12", R: -32.4883, d: 0.1, sd: 13.6 },
    { label: "13", R: -93.3949, d: 3.65, sd: 14.9, medium: 7 },
    { label: "14", R: -32.4022, sd: 14.9 },
    { label: "15", R: 200.7689, d: 6.93, sd: 18.9, medium: 8 },
    { label: "16", R: -42.01, d: 1.47, sd: 18.9, medium: 9 },
    { label: "17", R: "flat", d: 4.87, sd: 20.8 },
    { label: "18", R: -85.0921, d: 1.44, sd: 21.0, medium: 10 },
    // Last surface: patent gap to the PP plate
    { label: "19", R: -328.1791, d: 30.0, sd: 21.0 },
  ],

  focus: {
    closeFocusM: 0.5,
    description:
      "Front-group focus: G1, the stop, and G2 move together toward the object; G3 stays fixed. The 0.50 m endpoint is a constrained reconstruction: D14 increases from 1.26 to 14.167 mm, giving 12.907 mm travel and approximately 0.171× magnification.",
  },

  /* (moved from var) ── Focus: constrained one-degree-of-freedom reconstruction ── */
  gaps: { "14": { label: "D14", values: [[1.26, 14.1674477062]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.87, fStops: [2.87, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  /* ── Filter/protective plate PP (patent Table 1 surfaces 20–21): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 3.25,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 0.8182,
      source: "US 2017/0242219 A1, Example 1 Table 1 surfaces 20–21",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "8", toSurface: "14" },
    { text: "G3", fromSurface: "15", toSurface: "19" },
  ],
  doublets: [
    { text: "L21+L22", fromSurface: "8", toSurface: "10" },
    { text: "L31+L32", fromSurface: "15", toSurface: "17" },
  ],

  /* ── Layout ── */
  layout: { yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
