import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — VOIGTLÄNDER NOKTON VINTAGE LINE 75mm f/1.5 ASPHERICAL VM     ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║  Source: JP 2020-122918 A, Example 3 (Cosina Co., Ltd.).                    ║
 * ║  Unscaled patent prescription: f = 74.5 mm, FNO = 1.54, W = 16.0°.         ║
 * ║  Seven elements in six air-separated groups; surfaces 13A and 14A aspheric. ║
 * ║                                                                              ║
 * ║  FOCUS STATUS: CONSTRAINED_RECONSTRUCTION.                                   ║
 * ║  The patent publishes only infinity focus. The 0.7 m state preserves every  ║
 * ║  internal spacing and models rigid translation of the complete optical unit  ║
 * ║  on the manufacturer's helicoid. Only the rear image gap varies:             ║
 * ║  36.190000 mm at infinity to 46.29933327830486 mm at 0.7 m.                 ║
 * ║  The solved unit extension is 10.10933327830486 mm and |m| = 0.135686917.   ║
 * ║                                                                              ║
 * ║  SEMI-DIAMETERS: the patent gives no clear apertures. Values were inferred   ║
 * ║  from the reverse-solved f/1.54 stop, paraxial marginal/chief-ray envelopes, ║
 * ║  the patent section, the production barrel/filter envelope, and the current  ║
 * ║  edge-thickness, actual-rim-slope, shared-gap, off-axis, and trim policies.  ║
 * ║  The stop radius is derived from the design f-number, not patent-listed.     ║
 * ║                                                                              ║
 * ║  GLASS DATA: the patent publishes nd and νd but no vendor names or per-glass ║
 * ║  nC/nF/ng. Glass names are therefore retained as six-digit material classes. ║
 * ║  Its |ΔθgF| = 0.0375 for L2/L3 is unsigned and is retained only as an APD    ║
 * ║  note; it is not converted to signed dPgF. L4 is marked APD in the maker's    ║
 * ║  production diagram but is unquantified in Example 3. Optional rear plates   ║
 * ║  mentioned in ¶0046 are excluded.                                             ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "voigtlander-nokton-vintage-line-vm-75mm-f1-5-aspherical",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER NOKTON Vintage Line 75mm f/1.5 Aspherical VM",
  subtitle: "JP 2020-122918 A — Example 3; production match",

  catalog: {
    lensMounts: ["leica-m"],
    imageFormat: "135-full-frame",
    specs: [
      "7 ELEMENTS / 6 GROUPS",
      "EFL 74.503 mm MODEL / 74.5 mm PATENT",
      "75 mm / f/1.5 MARKETED",
      "F/1.54 / 2ω = 32.0° PATENT",
      "32.6° MARKETED AOV",
      "3 APD ELEMENTS (PATENT / MANUFACTURER)",
      "2 ASPHERICAL SURFACES",
    ],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 75, design: 74.50250731409284 },
    fNumber: { marketing: 1.5, design: 1.54 },
  },

  source: {
    patentNumber: "JP 2020-122918 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 2020,
    authors: ["Hirokazu Shimada", "Yasuyuki Sugano"],
    assignees: ["Cosina Co., Ltd."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 155.972,
      glass: "729547 — lanthanum crown (vendor unresolved)",
      apd: false,
      role: "Front positive collector; begins the three-meniscus positive sequence.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 164.925,
      glass: "497816 — ED crown (vendor unresolved)",
      apd: "patent",
      apdNote: "Patent Example 3 publishes unsigned |ΔθgF| = 0.0375; no signed dPgF or line indices are available.",
      role: "Low-index, high-Abbe front-group positive element used in the patent's chromatic conditions.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 103.428,
      glass: "497816 — ED crown (vendor unresolved)",
      apd: "patent",
      apdNote: "Patent Example 3 publishes unsigned |ΔθgF| = 0.0375; no signed dPgF or line indices are available.",
      role: "Strongest positive meniscus in the front group; paired with L2 for low-dispersion positive power.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.05,
      focalLengthMm: -38.892,
      glass: "699301 — dense flint (vendor unresolved)",
      apd: "inferred",
      apdNote:
        "The manufacturer diagram marks this production position as APD; Example 3 gives no numerical partial-dispersion value.",
      role: "Strong negative front-group element immediately before the stop; moderates front-group power and aberrations.",
    },
    {
      id: 5,
      name: "L5f",
      label: "Element 5 — front component of L5",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.01,
      focalLengthMm: -25.373,
      glass: "603380 — flint (vendor unresolved)",
      apd: false,
      role: "Negative member of the rear cemented doublet.",
      cemented: "L5",
    },
    {
      id: 6,
      name: "L5r",
      label: "Element 6 — rear component of L5",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.81,
      focalLengthMm: 23.106,
      glass: "883408 — high-index lanthanum glass (vendor unresolved)",
      apd: false,
      role: "High-index positive member of the rear cemented doublet; satisfies the patent's nd > 1.85 condition.",
      cemented: "L5",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 7",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.51633,
      vd: 64.14,
      focalLengthMm: 131.437,
      glass: "516641 — borosilicate crown (vendor unresolved)",
      apd: false,
      role: "Double-sided aspherical rear positive element used for residual off-axis correction.",
    },
  ],

  /* ── Surface prescription: JP 2020-122918 A, Example 3 ── */
  /* (moved from asph) Patent equation uses the standard conic constant K; K = 0 is a spherical base conic. */
  // Inferred rims from JP 2020-122918 A, PDF p. 15, Fig. 5, rotated (2.302 px/mm at 870 px long side).
  // Flat lands from cap to blank radius on 8 (15.2 to 17.4 mm), 10 (13.2 to 13.5 mm).
  surfaces: [
    { label: "1", R: 72.787, d: 4.68, sd: 25.5, medium: 1 },
    { label: "2", R: 196.707, d: 0.3, sd: 24.8 },
    { label: "3", R: 41.103, d: 6.79, sd: 24.2, medium: 2 },
    { label: "4", R: 77.924, d: 0.3, sd: 22.2 },
    { label: "5", R: 28.177, d: 8.82, sd: 22.0, medium: 3 },
    { label: "6", R: 55.879, d: 1.87, sd: 18.2 },
    { label: "7", R: 64.799, d: 4.5, sd: 17.4, medium: 4 },
    { label: "8", R: 18.603, d: 8.24, sd: 17.4, rimCutDepthMm: 7.88 },
    { label: "STO", R: "flat", d: 5.3 },
    { label: "10", R: -31.569, d: 1.97, sd: 13.2, rimExtensionSd: 13.5, medium: 5 },
    { label: "11", R: 30.427, d: 8.01, sd: 13.5, medium: 6 },
    { label: "12", R: -54.286, d: 0.48, sd: 14.0 },
    {
      label: "13A",
      R: 356.22,
      d: 3.42,
      sd: 13.8,
      medium: 7,
      asphere: { K: 0, A4: 1.22362e-6, A6: -4.66525e-8, A8: 3.7835e-10, A10: -7.05913e-13, A12: 0, A14: 0 },
    },
    {
      label: "14A",
      R: -83.563,
      sd: 13.2,
      asphere: { K: 0, A4: 5.36088e-6, A6: -4.41481e-8, A8: 4.15234e-10, A10: -8.17896e-13, A12: 0, A14: 0 },
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 36.190 mm air gap after surface 14A ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.7,
    description:
      "CONSTRAINED_RECONSTRUCTION: rigid translation of the complete optical unit on the published helicoid; the patent " +
      "gives only infinity data. The modeled rear image gap increases from 36.19 mm to 46.29933327830486 mm at the " +
      "manufacturer's 0.7 m minimum focus, with all internal spacings unchanged.",
  },

  /* (moved from var) Rigid-unit close-focus reconstruction; all internal gaps remain fixed. */
  gaps: { "14A": { label: "BF", values: [[36.19, 46.29933327830486]] } },

  aperture: { nominalFNumber: 1.54, fStops: [1.54, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 12 },

  groups: [
    { text: "FRONT (101)", fromSurface: "1", toSurface: "8" },
    { text: "REAR (102)", fromSurface: "10", toSurface: "14A" },
  ],
  doublets: [{ text: "L5", fromSurface: "10", toSurface: "12" }],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
