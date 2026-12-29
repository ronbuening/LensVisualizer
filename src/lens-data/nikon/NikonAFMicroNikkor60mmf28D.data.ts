import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║        LENS DATA — NIKON AF MICRO-NIKKOR 60mm f/2.8 D             ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 5,751,485, First Embodiment / Table 1.           ║
 * ║  Centered 8-element / 7-group formula correlated with the         ║
 * ║  production AF Micro-Nikkor 60mm f/2.8D.                          ║
 * ║  Focus status: PUBLISHED. G1 and G2 move objectward; G3 is fixed. ║
 * ║                                                                    ║
 * ║  STOP MODEL: The patent locates S only within source gap d6.       ║
 * ║  Fig. 1 places it approximately at mid-gap; the model uses a 0.500 ║
 * ║  split at every published keyframe. The stop radius is derived     ║
 * ║  from the design f-number, FNo = 2.82. It is not a                 ║
 * ║  source-published diaphragm diameter or an independently measured  ║
 * ║  production value.                                                 ║
 * ║                                                                    ║
 * ║  SEMI-DIAMETERS: inferred, not published. Figure 1 optical rims    ║
 * ║  support a common 11 mm aperture on surfaces 7–11; other rims     ║
 * ║  retain the ray-envelope estimates and the surface-5 gap limit.  ║
 * ║  Repository surface and image-circle audits pass.                ║
 * ║                                                                    ║
 * ║  GLASS LABELS: Coordinate-compatible classes/equivalents only;    ║
 * ║  the patent does not identify suppliers. Candidate catalog line   ║
 * ║  indices are therefore not copied into the implemented elements.  ║
 * ║                                                                    ║
 * ║  The production 60mm f/2.8D is non-VR. The patent's transverse    ║
 * ║  G3 vibration-reduction experiment is retained in the audit only; ║
 * ║  this file implements the ordinary centered axial prescription.   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-af-micro-nikkor-60mm-f28d",
  maker: "Nikon",
  name: "NIKON AF MICRO-NIKKOR 60mm f/2.8 D",
  subtitle: "US 5,751,485 — First Embodiment / Table 1; optical-formula match",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["8 ELEMENTS / 7 GROUPS", "DESIGN f = 59.9998 mm", "F/2.82", "2ω = 39.4°", "1:1 CLOSE FOCUS"],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 60, design: 59.99984305235978 },
    fNumber: { marketing: 2.8, design: 2.82 },
  },

  source: {
    patentNumber: "US 5,751,485",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1998,
    authors: ["Kenzaburo Suzuki"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.76684,
      vd: 46.79,
      indexReference: "d",
      focalLengthMm: 69.00553691844469,
      glass: "J-LASFH2-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Front positive element of patent group G1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.717,
      vd: 48.06,
      indexReference: "d",
      focalLengthMm: 45.92094166678259,
      glass: "LAF3-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Positive meniscus in patent group G1, convex surface toward the object.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.62588,
      vd: 35.7,
      indexReference: "d",
      focalLengthMm: -29.86232447851412,
      glass: "S-TIM1-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Negative meniscus completing patent group G1.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.05,
      indexReference: "d",
      focalLengthMm: -27.99219320389357,
      glass: "E-FD15-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Negative member of the cemented L4+L5 pair in patent group G2.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.89,
      indexReference: "d",
      focalLengthMm: 33.27855840622334,
      glass: "S-LAL8-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Positive member of the cemented L4+L5 pair in patent group G2.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.76684,
      vd: 46.79,
      indexReference: "d",
      focalLengthMm: 66.73422297820952,
      glass: "J-LASFH2-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Rear positive singlet of patent group G2.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.64831,
      vd: 33.75,
      indexReference: "d",
      focalLengthMm: 52.65275641687556,
      glass: "SF12 (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Positive front singlet of the fixed rear patent group G3.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.79631,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: -38.67389572392332,
      glass: "NBFD2-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Negative rear singlet completing the fixed rear patent group G3.",
    },
  ],

  /* ── Surface prescription ──
   * 2026-10-29: US5751485 Fig.1 (PDF p2), native 300 ppi, about 19.6 px/mm
   * from the ~711 px S1–S15 vertex span /36.28307 mm. S6's exposed concave
   * cap ends at q≈169/200=.845 ±.0092 (one native pixel at cap and rim).
   * Use the existing 10 mm L3 outer rim, with an inferred 2.83 mm cut:
   * radius 8.9293 mm, moved outward from the figure's≈8.45 mm endpoint
   * to clear the full wide-open beams (reach8.8702 mm +.05 mm margin).
   * The2.83 mm land also stays before the inferred infinity stop at 3.024815 mm.
   */
  surfaces: [
    { label: "1", R: 70.8774, d: 2.8, sd: 13.8, medium: 1 },
    { label: "2", R: -205.2345, d: 0.1, sd: 13.5 },
    { label: "3", R: 17.8517, d: 3.5, sd: 11.7, medium: 2 },
    { label: "4", R: 35.801, d: 1.0, sd: 10.2 },
    { label: "5", R: 93.5847, d: 1.2, sd: 10.0, medium: 3 },
    { label: "6", R: 15.502, sd: 10, rimCutDepthMm: 2.83 },
    // Synthetic stop: Fig. 1 supports a near-mid-gap station; d6 is split 50/50 at each authored focus state.
    { label: "STO", R: "flat" },
    { label: "7", R: -23.4716, d: 1.2, sd: 11, medium: 4 },
    { label: "8", R: 120.028, d: 9.0, sd: 11, medium: 5 },
    { label: "9", R: -28.6509, d: 0.2, sd: 11 },
    { label: "10", R: 312.7704, d: 2.8, sd: 11, medium: 6 },
    { label: "11", R: -60.9477, sd: 11 },
    { label: "12", R: 280.3072, d: 4.2, sd: 12.7, medium: 7 },
    { label: "13", R: -38.6396, d: 1.5, sd: 12.6 },
    { label: "14", R: -36.7728, d: 1.5, sd: 12.2, medium: 8 },
    { label: "15", R: 192.9172, d: 39.38439, sd: 12.2 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 39.384 mm air gap after surface 15 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.219,
    /* ── Published focus keyframes ── */
    keyframes: [0, 0.857059122392607, 1],
    description: "Published focus states: G1 and G2 move toward the object; G3 remains fixed.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 154.39,
        distanceReference: "first-surface",
        sourceMagnification: "0.50000",
        source: "US 5,751,485, Embodiment 1 (PDF p. 26): prints “β = -0.50000” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.50000.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 90.44,
        distanceReference: "first-surface",
        sourceMagnification: "1.00000",
        source: "US 5,751,485, Embodiment 1 (PDF p. 26): prints “β = -1.00000” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 1.00000.",
      },
    ],
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
  },

  gaps: {
    "6": { label: "D6a", values: [[3.024815, 5.489665, 7.95895]] },
    STO: { label: "D6b", values: [[3.024815, 5.489665, 7.95895]] },
    "11": { label: "D11", values: [[1.23344, 21.7738, 44.1392]] },
  },

  aperture: { nominalFNumber: 2.82, fStops: [2.8, 4, 5.6, 8, 11, 16] },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "6" },
    { text: "G2 (+)", fromSurface: "7", toSurface: "11" },
    { text: "G3 (−)", fromSurface: "12", toSurface: "15" },
  ],
  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],

  // Keep the 52.77 mm objectward extension visible at 1:1 with a fixed image plane.
  layout: { scFill: 0.43, yScFill: 0.34 },
} satisfies LensDataV2Input;

export default LENS_DATA;
