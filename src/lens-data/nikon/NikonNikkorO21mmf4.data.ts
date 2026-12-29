import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — NIKON NIKKOR-O 2.1cm f/4                                     ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: JP 1968-030782, Example 2 / Figure 2, Zenji Wakimoto.             ║
 * ║ Production correlation: Nikon NIKKOR-O 2.1cm f/4, 8 elements / 4 groups. ║
 * ║ All 12 refracting surfaces are spherical.                                 ║
 * ║                                                                            ║
 * ║ SCALING: The patent prescription is normalized to f = 100. All radii,     ║
 * ║ thicknesses, air gaps, semi-diameters, stop coordinates, and image-plane  ║
 * ║ distances are uniformly scaled by 0.21. There are no aspheric             ║
 * ║ coefficients to transform. The resulting paraxial EFL is 21.000059 mm.    ║
 * ║                                                                            ║
 * ║ STOP: Figure 2 places stop B within l2 but does not publish the split.    ║
 * ║ The 1.1508 mm scaled gap is divided at its midpoint: 0.5754 mm before and ║
 * ║ after STO. The stop radius is derived from the design f-number, f/4, at   ║
 * ║ that inferred position.                                                   ║
 * ║                                                                            ║
 * ║ IMAGE PLANE: The patent omits the distance after r42. Surface 12 uses the ║
 * ║ independently solved paraxial BFD of 7.346549773 mm.                       ║
 * ║                                                                            ║
 * ║ SEMI-DIAMETERS: The patent publishes none. SDs were measured from the     ║
 * ║ Figure 2 section, rounded to 0.1 mm, and checked against exact tracing.    ║
 * ║ Edge thickness, spherical rim slope, shared-band cross-gap intrusion,     ║
 * ║ and off-axis containment were checked.                                    ║
 * ║                                                                            ║
 * ║ FOCUS STATUS — INFERRED UNIT FOCUS: The patent publishes infinity only.   ║
 * ║ Production-era focusing and rigid internal spacings support unit focus;   ║
 * ║ the modeled 0.9 m state increases BF from 7.346550 to 7.875786 mm.        ║
 * ║                                                                            ║
 * ║ SPECTRAL DATA: The patent publishes nd and νd only. nC, nF, ng, and dPgF ║
 * ║ are intentionally omitted; compatible catalog curves are qualified spectral proxies.       ║
 * ║  Reinspection 2026-10-30: Fig.2/PDF4 supports S2 land10.2→13 and   ║
 * ║  S11 land8.8→12. Powered triplet steps remain approximate; opaque  ║
 * ║  lands cannot be authored at their cement interfaces.              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 *
 * Manufacturer identity reference:
 * https://imaging.nikon.com/imaging/information/story/0001/
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-nikkor-o-21mm-f4",
  maker: "Nikon",
  name: "NIKON NIKKOR-O 2.1cm f/4",
  subtitle: "JP 1968-030782 Example 2 — production match; uniformly scaled ×0.21",

  catalog: {
    lensMounts: ["nikon-s", "nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["8 ELEMENTS / 4 GROUPS", "f = 21.000 mm", "f/4", "92° FULL FIELD", "ALL SPHERICAL"],
    elementCount: 8,
    groupCount: 4,
    focalLengthMm: { marketing: 21, design: 21.000059353675855 },
    fNumber: { marketing: 4, design: 4 },
  },

  source: {
    patentNumber: "JP 1968-030782 Y1",
    example: { label: "Example 2", id: "2" },
    patentYear: 1968,
    authors: ["Zenji Wakimoto"],
    assignees: ["Nippon Kogaku K.K."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus (convex to object)",
      nd: 1.6201,
      vd: 60.1,
      focalLengthMm: -23.417540891093882,
      glass: "BACD16 (Hoya; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front negative collector; Group I.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.7264,
      vd: 37.8,
      focalLengthMm: 16.22428982787574,
      glass: "J-BASF8 (Hikari; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive outer member of the front cemented triplet.",
      cemented: "GII",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.6484,
      vd: 33.8,
      focalLengthMm: -8.165977470375733,
      glass: "SF12 (Sumita; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Negative central member of the front cemented triplet.",
      cemented: "GII",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.5816,
      vd: 42.1,
      focalLengthMm: 9.236689830244343,
      glass: "LF3 (Sumita; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive inner member of the front cemented triplet adjacent to the stop.",
      cemented: "GII",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus (convex to image)",
      nd: 1.517,
      vd: 58.8,
      focalLengthMm: 10.260016969483221,
      glass: "S-NSL3 (Ohara; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive inner member of the rear cemented triplet adjacent to the stop.",
      cemented: "GIII",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.6484,
      vd: 33.8,
      focalLengthMm: -7.878934694706496,
      glass: "SF12 (Sumita; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Negative central member of the rear cemented triplet.",
      cemented: "GIII",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.7264,
      vd: 37.8,
      focalLengthMm: 16.945460472109048,
      glass: "J-BASF8 (Hikari; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive outer member of the rear cemented triplet.",
      cemented: "GIII",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus (convex to image)",
      nd: 1.6422,
      vd: 58.2,
      focalLengthMm: -20.47421473662872,
      glass: "LAK6 (Sumita; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Rear negative collector; Group IV.",
    },
  ],

  /* ── Surface prescription ──
   * Patent mapping: 1=r11, 2=r12, 3=r21, 4=r22, 5=r23, 6=r24,
   * 7=r31, 8=r32, 9=r33, 10=r34, 11=r41, 12=r42.
   */
  surfaces: [
    { label: "1", R: 100.569, d: 0.8001, sd: 13.0, medium: 1 },
    { label: "2", R: 12.6504, d: 11.9994, sd: 10.2, rimExtensionSd: 13.0 },
    { label: "3", R: 12.3942, d: 4.8993, sd: 7.7, medium: 2 },
    { label: "4", R: -199.9998, d: 0.9996, sd: 7.7, medium: 3 },
    { label: "5", R: 5.4495, d: 4.0992, sd: 4.3, medium: 4 },
    { label: "6", R: -273.462, d: 0.5754, sd: 4.3 },
    // Stop position inferred at the midpoint of patent gap l2; radius derived from the design f-number, f/4.
    { label: "STO", R: "flat", d: 0.5754 },
    { label: "7", R: -299.9997, d: 4.599, sd: 3.8, medium: 5 },
    { label: "8", R: -5.2395, d: 0.9996, sd: 4.2, medium: 6 },
    { label: "9", R: 220.0002, d: 5.5503, sd: 6.7, medium: 7 },
    { label: "10", R: -12.9003, d: 11.6004, sd: 6.7 },
    { label: "11", R: -10.9809, d: 0.8001, sd: 8.8, rimExtensionSd: 12.0, medium: 8 },
    // Patent omits the image distance; d is the solved paraxial BFD from r42 to IMG.
    { label: "12", R: -68.5062, sd: 12.0 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 7.347 mm air gap after surface 12 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.9,
    description:
      "Inferred unit focus to 0.9 m, modeled by increasing the final BF gap from 7.346550 to 7.875786 mm; " +
      "the patent publishes only the infinity prescription.",
  },

  // (moved from var) Inferred unit focus: rigid internal spacings; only the final image-space gap changes.
  gaps: { "12": { label: "BF", values: [[7.346549772552723, 7.875785503615887]] } },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16] },

  projection: { kind: "rectilinear", fullFieldDeg: 92, maxTraceFieldDeg: 46 },

  groups: [
    { text: "I", fromSurface: "1", toSurface: "2" },
    { text: "II", fromSurface: "3", toSurface: "6" },
    { text: "III", fromSurface: "7", toSurface: "10" },
    { text: "IV", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [],

  layout: { yScFill: 0.58 },
} satisfies LensDataV2Input;

export default LENS_DATA;
