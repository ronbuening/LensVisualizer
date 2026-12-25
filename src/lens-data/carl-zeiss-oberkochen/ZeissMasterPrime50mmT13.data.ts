import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CARL ZEISS MASTER PRIME 50mm T1.3 (ARRI/ZEISS Master Prime 50/T1.3, PL mount).
 *
 * Source: US 2007/0236805 A1, Example 1 (Figs. 1A and 1B; table under paragraph 0032, repeated in claims 4 and 5;
 * focus values under paragraph 0057). Unscaled. Surface labels are the patent's; its zero-thickness reference plane 1
 * is left out and its plane 17 is the iris. Surface 15 is read as a sphere plus even powers h^4 to h^10; the patent
 * prints neither an equation nor a conic constant. See source.omissions.
 *
 * Index after surface 8, CORRECTED: every copy of the table prints 1.52875; this file uses 1.52857. The printed index
 * gives f = 49.9926 mm and a paraxial back focus of 35.982 mm, against the printed 49.989 and 36.004 mm. The value
 * 1.52857, printed at surface 22 with the same Abbe number (76.97), gives 49.9886 and 36.003 mm, so two digits are
 * transposed. The printed 36.004 mm last gap is kept and agrees with the paraxial focus. See source.errata.
 *
 * Focus: the patent prints magnification and focal length at three close settings (0.027 / 49.615 mm, 0.059 / 49.147
 * mm, 0.142 / 47.834 mm) and names the two moving groups, but prints no spacings. All seven near rows are CALCULATED.
 * Three reproduce the printed pairs; the other four lie between them and hold the image within 0.02 mm of the image
 * plane over the whole travel. The iris moves with the rear group, one of the two mountings the patent allows.
 *
 * Aperture: the patent prints no f-number. The geometric f/1.2 is Zeiss's figure for the Master Prime series (V.
 * Blahnik, "About the irradiance and apertures of camera lenses", 2014, p. 24); T1.3 is the transmission rating. The
 * iris radius follows from f/1.2.
 *
 * NOTE ON SEMI-DIAMETERS: the patent prints none. They are measured on Fig. 1A, with flat lands where the figure draws
 * them (surfaces 3, 4, 6, 14, 16 and 18). Fig. 1A is drawn for a beam of about f/1.29 and ends the curves of surfaces
 * 14, 16 and 18 on that beam; these three are opened by 1.4 to 1.6 mm to pass the f/1.2 beam, inside the drawn element
 * edges.
 *
 * Glass: the patent names none; the labels are identified from the printed numbers. The patent says helium d, but its
 * indices are the catalog curves at 587.0 nm, to 0.000005 (L4 as corrected), and its Abbe numbers agree with the catalogs
 * to 0.01. L8 is SCHOTT N-SF1 by the same test; its nearest available dispersion curve is HIKARI J-SF1.
 *
 * Assignee: the front page names none. The inventors' assignment to Carl Zeiss AG, dated June 2007 and recorded on 28
 * June 2007 (reel/frame 019491/0593), predates the publication: https://patents.google.com/patent/US20070236805A1/en
 */

const LENS_DATA = {
  schema: 2,
  key: "arri-zeiss-master-prime-50mm-t13",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS MASTER PRIME 50mm T1.3",
  subtitle: "US 2007/0236805 A1, Example 1 — Carl Zeiss / Klein, Noffke & Gängler",
  visible: true,

  catalog: {
    lensMounts: ["arri-pl"],
    imageFormat: "super-35-cinema",
    imageCircleMm: 31.14,
    specs: [
      "12 ELEMENTS / 11 GROUPS",
      "1 ASPHERICAL ELEMENT",
      "DESIGN f = 49.99 mm",
      "GEOMETRIC f/1.2",
      "TWO FLOATING FOCUS GROUPS",
    ],
    elementCount: 12,
    groupCount: 11,
    focalLengthMm: { marketing: 50, design: 49.989 },
    fNumber: { design: 1.2 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2007/0236805 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2007,
    authors: ["Jürgen Klein", "Jürgen Noffke", "Dietmar Gängler"],
    assignees: ["Carl Zeiss AG"],
    errata: [
      {
        status: "corrected",
        surface: "8",
        field: "nd",
        printed: 1.52875,
        applied: 1.52857,
        evidence: ["source-summary", "claims"],
        note: "Two digits are transposed. The printed index gives f = 49.9926 mm and a paraxial back focus of 35.982 mm; 1.52857 gives 49.9886 and 36.003 mm. The table states a back focus of 36.004 mm, and claim 5 states f = 49.989 mm. Surface 22 prints 1.52857 with the same Abbe number, 76.97.",
      },
    ],
    omissions: [
      {
        kind: "asphere-equation",
        surfaces: ["15A"],
        note: "The patent prints four series constants A to D in Code V notation, without an equation or a conic constant. The model reads them as the h^4, h^6, h^8 and h^10 terms added to a sphere. Read this way, the edge ray of the f/1.2 beam crosses the axis 0.013 mm from the paraxial focus; with the sphere alone it would cross 2.5 mm in front of it.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: -87.3,
      glass: "N-FK5 (Schott)",
      role: "Fixed front negative element; starts the reversed-telephoto front group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.75528,
      vd: 27.58,
      focalLengthMm: 209.4,
      glass: "SF4 (Schott)",
      role: "Weak high-dispersion positive between the two front negatives; offsets their lateral colour.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.65416,
      vd: 39.63,
      focalLengthMm: -87.8,
      glass: "KZFSN5 (Schott)",
      role: "Second strong negative of group I, concave to the object; completes the divergence of the axial beam.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.52857,
      vd: 76.97,
      focalLengthMm: 101.6,
      glass: "PK51A (Schott)",
      apd: "inferred",
      apdNote: "dPgF is the catalog value of PK51A; the patent prints only nd and νd.",
      dPgF: 0.0258,
      role: "Largest element; low-dispersion positive that starts to converge the beam.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 115.4,
      glass: "S-FPL51 (OHARA)",
      apd: "inferred",
      apdNote: "dPgF is the catalog value of S-FPL51; the patent prints only nd and νd.",
      dPgF: 0.0308,
      role: "Second low-dispersion positive of the fixed group II; shares its power with L4.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.72005,
      vd: 43.69,
      focalLengthMm: 50.7,
      glass: "S-LAM52 (OHARA)",
      cemented: "C1",
      role: "High-index positive member of the cemented pair that forms the front focusing group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.65416,
      vd: 39.63,
      focalLengthMm: -91.4,
      glass: "KZFSN5 (Schott)",
      cemented: "C1",
      role: "Negative member of the cemented pair; its rear face follows the front face of L8.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.71743,
      vd: 29.62,
      focalLengthMm: -68.9,
      glass: "N-SF1 (Schott; traced with the J-SF1 HIKARI curve)",
      role: "Front element of the rear focusing group, ahead of the iris; its front face is the only asphere.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.67276,
      vd: 32.21,
      focalLengthMm: -36.6,
      glass: "SF5 (Schott)",
      role: "Strongest element, directly behind the iris; the hollow face toward the iris corrects field curvature.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Positive Meniscus",
      nd: 1.74104,
      vd: 52.64,
      focalLengthMm: 86.2,
      glass: "S-LAL61 (OHARA)",
      role: "First of the three rear positives, concave to the iris; high index keeps its curves weak.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.52857,
      vd: 76.97,
      focalLengthMm: 104,
      glass: "PK51A (Schott)",
      apd: "inferred",
      apdNote: "dPgF is the catalog value of PK51A; the patent prints only nd and νd.",
      dPgF: 0.0258,
      role: "Second rear positive, in low-dispersion glass.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 78,
      glass: "S-FPL51 (OHARA)",
      apd: "inferred",
      apdNote: "dPgF is the catalog value of S-FPL51; the patent prints only nd and νd.",
      dPgF: 0.0308,
      role: "Last positive, in low-dispersion glass; sends the f/1.2 beam to the image across the back focus.",
    },
  ],

  surfaces: [
    { label: "2", R: -290.07, d: 4, sd: 34.7, medium: 1 },
    { label: "3", R: 50.119, d: 16.2, sd: 30.6, rimExtensionSd: 34.7 },
    { label: "4", R: -122.32, d: 7.5, sd: 29.5, rimExtensionSd: 32.7, medium: 2 },
    { label: "5", R: -70.795, d: 11.7, sd: 32.7 },
    { label: "6", R: -52.708, d: 4.1, sd: 30.8, rimExtensionSd: 36, medium: 3 },
    { label: "7", R: -658.79, d: 1.3, sd: 36 },
    { label: "8", R: 434.01, d: 18, sd: 38.6, medium: 4 },
    { label: "9", R: -60.43, d: 0.3, sd: 38.6 },
    { label: "10", R: 78.863, d: 15.4, sd: 36.9, medium: 5 },
    { label: "11", R: -196.68, sd: 36.9 },
    { label: "12", R: 46.639, d: 16.7, sd: 30.3, medium: 6 },
    { label: "13", R: -143.3, d: 4, sd: 28.1, medium: 7 },
    { label: "14", R: 103.66, sd: 23.2, rimExtensionSd: 28.1 },
    {
      label: "15A",
      R: 92.48961,
      d: 4,
      sd: 22.5,
      medium: 8,
      asphere: { K: 0, A4: -1.132e-6, A6: 4.95e-10, A8: -1.325e-13, A10: 6.213e-16 },
    },
    { label: "16", R: 31.623, d: 9.32, sd: 18.9, rimExtensionSd: 22.5 },
    { label: "STO", R: "flat", d: 7 },
    { label: "18", R: -31.851, d: 4, sd: 17.3, rimExtensionSd: 18.2, medium: 9 },
    { label: "19", R: 114.65, d: 3.56, sd: 18.2 },
    { label: "20", R: -170.31, d: 7.3, sd: 19.5, medium: 10 },
    { label: "21", R: -47.315, d: 0.2, sd: 19.5 },
    { label: "22", R: 202.42, d: 7.5, sd: 19.8, medium: 11 },
    { label: "23", R: -74.452, d: 0.2, sd: 19.8 },
    { label: "24", R: 69.783, d: 10.4, sd: 19.6, medium: 12 },
    { label: "25", R: -82.937, sd: 19.6 },
  ],

  focus: {
    closeFocusM: 0.4999,
    keyframes: [0, 0.1299, 0.2502, 0.3818, 0.5029, 0.6831, 0.8475, 1],
    description:
      "Two groups move toward the subject at different rates: the cemented pair L6/L7, and the rear group L8 to L12 with the iris. The front five elements stay fixed. The patent prints magnification and focal length at three close settings but no spacings, so the travel is calculated from them: 8.36 mm for the pair and 7.84 mm for the rear group at 0.5 m.",
  },

  gaps: {
    "11": { label: "D11", values: [[10.361, 9.558, 8.755, 7.805, 6.856, 5.293, 3.681, 1.998]] },
    "14": { label: "D14", values: [[1, 1.086, 1.165, 1.248, 1.32, 1.416, 1.485, 1.527]] },
    "25": { label: "BF", values: [[36.004, 36.721, 37.445, 38.312, 39.189, 40.656, 42.199, 43.84]] },
  },

  aperture: {
    nominalFNumber: 1.2,
    fStops: [1.2, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    bladeRoundedness: 1,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 35.13, maxTraceFieldDeg: 17.565 },

  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  groups: [
    { text: "I", fromSurface: "2", toSurface: "7" },
    { text: "II", fromSurface: "8", toSurface: "11" },
    { text: "III", fromSurface: "12", toSurface: "14" },
    { text: "IV", fromSurface: "15A", toSurface: "25" },
  ],
  doublets: [{ text: "C1", fromSurface: "12", toSurface: "14" }],

  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
