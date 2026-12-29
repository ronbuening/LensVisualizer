import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — FUJIFILM FUJINON XF 50mm f/2 R WR                     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Source: US 10,168,507 B2, Example 4 (FUJIFILM Corporation).       ║
 * ║ 9 elements / 7 air-separated groups; 2 aspherical surfaces.       ║
 * ║ Focus: only G2/L21 moves imageward toward near focus.             ║
 * ║                                                                    ║
 * ║ Rear plate: Table 10 surfaces 18-19 (plane-parallel member PP,    ║
 * ║ 2.85 mm, nd 1.51742, vd 52.4) and the 1.10 mm air gap to IMG are  ║
 * ║ modeled in `rearPlates` (traced, not drawn). Surface 17 keeps the ║
 * ║ patent's 20.28 mm gap to PP. No uniform focal-length scaling is   ║
 * ║ applied.                                                          ║
 * ║                                                                    ║
 * ║ Focus status: CONSTRAINED_RECONSTRUCTION. Infinity and 1 m are    ║
 * ║ patent-published states. The 0.39 m endpoint is reconstructed     ║
 * ║ from FUJIFILM's sensor-plane MFD with the patent mechanism        ║
 * ║ constraint DD[12]+DD[14]=11.53 mm and only G2 moving. The solved ║
 * ║ endpoint is DD[12]=7.464571581644397 mm and                       ║
 * ║ DD[14]=4.065428418355603 mm. It is not a patent-published state. ║
 * ║ `focusPositions` keeps the published 1 m row as a keyframe; its   ║
 * ║ normalized 0.39 UI coordinate follows the source distance label  ║
 * ║ and does not assert identical patent/product distance datums.     ║
 * ║                                                                    ║
 * ║ Stop: the patent gives the axial stop plane but not its diameter. ║
 * ║ The stop radius is derived from the design f-number (published    ║
 * ║ infinity FNo=2.06). Agreement with f/2.06 therefore is not        ║
 * ║ independent proof of a physical diaphragm diameter.               ║
 * ║                                                                    ║
 * ║ Semi-diameters: modeled from exact meridional ray envelopes over  ║
 * ║ infinity, 1 m, reconstructed 0.39 m, and two intermediate focus  ║
 * ║ states. On-axis rays fill the derived stop; off-axis samples use  ║
 * ║ the project's 0.6 field fraction and default pupil fractions.     ║
 * ║ A nominal 10% clearance was rounded upward to 0.05 mm. Surfaces   ║
 * ║ 5 and 10 are locally gap-limited to preserve the default 90%      ║
 * ║ shared-band air-gap clearance while remaining outside all sampled ║
 * ║ ray envelopes. These SDs are modeled, not patent-published.       ║
 * ║                                                                    ║
 * ║ Asphere convention: the patent uses sqrt(1-KA*C^2*h^2);          ║
 * ║ LensVisualizer uses sqrt(1-(1+K)*(h/R)^2), so K=KA-1.            ║
 * ║ Example 4 has KA=1 on both aspheres, hence K=0. All supported     ║
 * ║ nonzero A3-A20 orders are retained; A3 is zero and omitted.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-fujinon-xf-50mm-f2-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 50mm f/2 R WR",
  subtitle: "US 10,168,507 B2 Example 4 — strong inferred production match",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "9 ELEMENTS / 7 GROUPS",
      "50 mm f/2 (MARKETED)",
      "f = 48.52 mm / F2.06 (DESIGN)",
      "2ω = 32.2° AT INFINITY",
      "2 ASPHERICAL SURFACES",
      "INNER FOCUS",
    ],
    elementCount: 9,
    groupCount: 7,
    focalLengthMm: { marketing: 50, design: 48.51905374381968 },
    fNumber: { marketing: 2, design: 2.06 },
  },

  source: {
    patentNumber: "US 10,168,507 B2",
    example: { label: "Example 4", id: "4" },
    patentYear: 2019,
    authors: ["Ryosuke Nagami", "Tetsuya Ori"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Biconvex Positive",
      nd: 1.744,
      vd: 44.9,
      indexReference: "d",
      focalLengthMm: 46.696434942080025,
      glass: "744449/744448 LAF2/LAM2 class (supplier unspecified)",
      role: "Front positive element in G1a.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Positive Meniscus",
      nd: 1.744,
      vd: 44.9,
      indexReference: "d",
      focalLengthMm: 71.9151067243277,
      glass: "744449/744448 LAF2/LAM2 class (supplier unspecified)",
      role: "Second positive element in G1a.",
      diagramLabel: "L12",
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Plano-Concave Negative",
      nd: 1.6398,
      vd: 34.5,
      indexReference: "d",
      focalLengthMm: -26.50203188496405,
      glass: "640345 S-TIM27 class (supplier unspecified)",
      role: "Negative element completing G1a ahead of the stop.",
      diagramLabel: "L13",
    },
    {
      id: 4,
      name: "L14",
      label: "Element L14",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.4971,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 51.35946006519035,
      glass: "497816 low-dispersion / ED class (supplier unspecified)",
      apd: "inferred",
      apdNote:
        "The compatible H-FK61 curve gives ΔPgF ≈ +0.031. The sole aspherical element also correlates with Fujifilm’s published ED asphere; neither identifies the patent glass supplier.",
      role: "Dual-asphere positive element immediately behind the stop in G1b.",
      diagramLabel: "L14",
    },
    {
      id: 5,
      name: "L15",
      label: "Element L15",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.2,
      indexReference: "d",
      focalLengthMm: -14.259986718882534,
      glass: "689312 dense-flint class (supplier unspecified)",
      role: "Negative member of the cemented L15+L16 pair in G1b.",
      diagramLabel: "L15",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L16",
      label: "Element L16",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 39.2,
      indexReference: "d",
      focalLengthMm: 13.566506018461423,
      glass: "H-ZLaF68N class (supplier unspecified)",
      role: "Positive member of the cemented L15+L16 pair in G1b.",
      diagramLabel: "L16",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L21",
      label: "Element L21",
      type: "Negative Meniscus",
      nd: 1.48749,
      vd: 70.2,
      indexReference: "d",
      focalLengthMm: -39.248286724882334,
      glass: "S-FSL5 coordinate-compatible fluor-crown proxy (supplier unspecified)",
      role: "Single negative inner-focus element forming G2.",
      diagramLabel: "L21",
    },
    {
      id: 8,
      name: "L31",
      label: "Element L31",
      type: "Biconcave Negative",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      focalLengthMm: -38.968583341378064,
      glass: "541472 QF8/FEL2/TIL2/LLF2 class (supplier unspecified)",
      role: "Negative member of the cemented L31+L32 pair forming G3.",
      diagramLabel: "L31",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L32",
      label: "Element L32",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      focalLengthMm: 22.384550577263486,
      glass: "729547/729545 LaK/LAL class (supplier unspecified)",
      role: "Positive member of the cemented L31+L32 pair forming G3.",
      diagramLabel: "L32",
      cemented: "D2",
    },
  ],

  surfaces: [
    { label: "1", R: 37.768, d: 4.1, sd: 13.05, medium: 1 },
    { label: "2", R: -413.561, d: 0.61, sd: 12.75 },
    { label: "3", R: 25.981, d: 3.64, sd: 11.85, medium: 2 },
    { label: "4", R: 47.487, d: 1.25, sd: 10.95 },
    { label: "5", R: "flat", d: 1.05, sd: 10.25, medium: 3 },
    { label: "6", R: 16.956, d: 4.48, sd: 9.8 },
    // Source surface 7; radius derived from the design f-number; it is not source-published.
    { label: "STO", R: "flat", d: 2.31 },
    {
      label: "8A",
      R: 927.947,
      d: 3.31,
      sd: 9.7,
      medium: 4,
      asphere: {
        K: 0,
        A4: 3.8301909e-5,
        A6: 1.0493217e-5,
        A8: -6.022444e-8,
        A10: 1.1092113e-9,
        A12: -1.3618641e-11,
        A14: -5.1088995e-14,
        A16: 2.1919837e-15,
        A18: -1.5217809e-17,
        A20: 2.9826588e-19,
        A5: -3.6448618e-5,
        A7: -1.0237599e-6,
        A9: 9.1608206e-9,
        A11: 4.8097099e-12,
        A13: -1.2798017e-12,
        A15: 1.5255626e-14,
        A17: 9.4267473e-17,
        A19: -4.1178124e-18,
      },
    },
    {
      label: "9A",
      R: -26.222,
      d: 0.9,
      sd: 9.65,
      asphere: {
        K: 0,
        A4: 6.0101264e-5,
        A6: 1.1205354e-5,
        A8: 1.6798482e-9,
        A10: 4.601869e-10,
        A12: -1.1066471e-11,
        A14: 3.6535628e-14,
        A16: 2.0008474e-16,
        A18: -8.9014757e-18,
        A20: 9.9600882e-20,
        A5: -3.5495717e-5,
        A7: -1.4431655e-6,
        A9: 1.1491915e-8,
        A11: -6.2653422e-11,
        A13: -2.7818743e-13,
        A15: 1.3125767e-14,
        A17: 1.3360421e-17,
        A19: -1.0615509e-18,
      },
    },
    // Surface 10 is gap-limited by the 0.90 mm air space after 9A; sampled-ray margin remains positive.
    { label: "10", R: -20.05, d: 2.01, sd: 9, medium: 5 },
    // Cemented L15→L16 junction: downstream element owns elemId and index.
    { label: "11", R: 20.05, d: 5.62, sd: 10.4, medium: 6 },
    { label: "12", R: -25.848, sd: 10.5 },
    { label: "13", R: 715.279, d: 0.9, sd: 9.2, medium: 7 },
    { label: "14", R: 18.627, sd: 9.05 },
    { label: "15", R: -164.932, d: 1.18, sd: 10.35, medium: 8 },
    // Cemented L31→L32 junction: downstream element owns elemId and index.
    { label: "16", R: 24.218, d: 5.97, sd: 10.8, medium: 9 },
    // Last surface: patent gap to the plane-parallel member PP (Table 10 surface 17 d).
    { label: "17", R: -44.857, d: 20.28, sd: 10.95 },
  ],

  focus: {
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "first-surface",
        source:
          "US10168507, Example 4, Table 11, 1 m column; DD[12]=3.51, DD[14]=8.02 mm; distance wording PDF p.14 (column 12) (PDF p.16 (printed column 16)): 1 m. Distance reference identified by the conjugate audit (referenceBasis: audit-resolved); the patent does not define the datum.",
      },
    ],
    closeFocusM: 0.39,
    keyframes: [0, 0.39, 1],
    description:
      "Inner focus: G2 (L21) moves toward the image. Infinity and 1 m states are published; the 0.39 m endpoint is reconstructed from the production minimum focus distance.",
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: {
    "12": { label: "DD[12]", values: [[1.8, 3.51, 7.464571581644397]] },
    "14": { label: "DD[14]", values: [[9.73, 8.02, 4.065428418355603]] },
  },

  aperture: { nominalFNumber: 2.06, fStops: [2.06, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Plane-parallel member PP (patent surfaces 18–19): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.85,
      nd: 1.51742,
      vd: 52.4,
      glass: "S-NSL36",
      gapAfterMm: 1.1,
      source: "US 10,168,507 B2, Example 4 Table 10 surfaces 18–19",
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
    { text: "G1", fromSurface: "1", toSurface: "12" },
    { text: "G2 FOCUS", fromSurface: "13", toSurface: "14" },
    { text: "G3", fromSurface: "15", toSurface: "17" },
  ],
  doublets: [
    { text: "D1", fromSurface: "10", toSurface: "12" },
    { text: "D2", fromSurface: "15", toSurface: "17" },
  ],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
