import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CARL ZEISS DIGIPRIME 40mm T1.6
 *
 * Source: US 2003/0189767 A1 (Bertram Achtner, Jürgen Noffke, Dietmar Gängler, Elke Schmidt and Bo Möller;
 * Carl-Zeiss-Stiftung), Example 1, Table 1 and Fig. 4. The patent describes a series of six lenses, and this is its
 * longest. Zeiss has published a section drawing of the DigiPrime Distagon T1.6/40mm, and its 26 lens vertices fit
 * Table 1 to 0.093 mm RMS. No Zeiss document consulted names the patent.
 *
 * Assignee: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung was recorded on
 * 9 June 2003, before publication.
 *
 * Every R, d, nd and vd is the printed value, unscaled, with the patent's surface numbers. The computed focal length is
 * 39.843 mm (printed 39.84). Surfaces 1, 29 and 33 are flat reference planes in air and are merged into the
 * neighboring gaps: 2.138 + 7.600 = 9.738 mm ahead of the camera glass and 0.860 + 1.000 = 1.860 mm behind it.
 *
 * Image plane: the printed one. The paraxial focus lies 0.0003 mm from it.
 *
 * Camera prism: the two touching glass blocks between surfaces 30 and 32 stand for the camera's beam-splitter prism.
 * They are traced as rearPlates and are not lens elements.
 *
 * Aperture: the patent prints no f-number. A period DigiPrime table lists the 40 mm as a Distagon 1.5 with a stop of
 * T1.6, so the iris, printed as surface 18, opens to f/1.5. Its radius is derived from that f-number.
 *
 * Focus: the patent names surfaces 10 to 13 as the focus group and 0.5 m from object to image as the near limit, but
 * prints the infinity spacings only. The three near rows are calculated for a sharp image on the printed image plane.
 *
 * Semi-diameters: none are printed. All are measured on Zeiss's section drawing (V. Blahnik, "About the irradiance and
 * apertures of camera lenses", Fig. 33), to about 0.15 mm. The curves of surfaces 5, 7 and 17 end at 14.7, 13.2 and
 * 14.85 mm, where flat lands begin that are drawn out to 19.15, 14.45 and 17 mm.
 *
 * Glass: the patent names none. Each printed index equals that of a catalog glass at 587.0 nm within 0.000005, which
 * puts it 0.00002 to 0.0001 above the catalog nd, and each Abbe number agrees within 0.01. The labels are those catalog
 * equivalents. SF57 (element 2) is traced with the curve of S-TIH53, whose Abbe number is 0.05 lower.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-40mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 40mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 1 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "14 ELEMENTS / 12 GROUPS",
      "ALL SPHERICAL",
      "4 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 39.84 mm",
      "GEOMETRIC f/1.5",
      "15.8° FIELD",
    ],
    elementCount: 14,
    groupCount: 12,
    focalLengthMm: { marketing: 40, design: 39.84 },
    fNumber: { marketing: 1.5, design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2003,
    authors: ["Bertram Achtner", "Jürgen Noffke", "Dietmar Gängler", "Elke Schmidt", "Bo Möller"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.55235,
      vd: 63.46,
      indexReference: "d",
      glass: "N-PSK3 (Schott)",
      focalLengthMm: 117.68,
      role: "Large front positive element; it narrows the entering beam ahead of the negative elements",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.84676,
      vd: 23.83,
      indexReference: "d",
      glass: "SF57 (Schott)",
      focalLengthMm: -201.0,
      role: "Thick, weak dense-flint meniscus; its strongly curved rear face undoes the convergence its front face adds",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.62299,
      vd: 58.02,
      indexReference: "d",
      glass: "N-SK15 (Schott)",
      focalLengthMm: -79.35,
      role: "Thin negative meniscus that shares the front group's negative power with L4",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.74402,
      vd: 44.85,
      indexReference: "d",
      glass: "N-LAF2 (Schott)",
      focalLengthMm: -26.79,
      role: "Strongest element of the lens and the main negative power of the fixed front group",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Plano-Convex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion.",
      focalLengthMm: 83.03,
      role: "Positive power of the moving focus group",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.74956,
      vd: 34.82,
      indexReference: "d",
      glass: "N-LAF7 (Schott)",
      focalLengthMm: -217.06,
      role: "Weak negative partner of L5; it balances the color of the moving focus group",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion.",
      focalLengthMm: 64.46,
      role: "Gathers the diverging beam ahead of the iris with little dispersion",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.80819,
      vd: 22.76,
      indexReference: "d",
      glass: "S-NPH1 (OHARA)",
      focalLengthMm: 140.41,
      role: "Thick, weak dense-flint meniscus directly ahead of the iris",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.74956,
      vd: 35.28,
      indexReference: "d",
      glass: "S-LAM7 (OHARA)",
      focalLengthMm: -27.94,
      cemented: "C1",
      role: "Strong negative member of the first cemented pair, directly behind the iris",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion.",
      focalLengthMm: 47.67,
      cemented: "C1",
      role: "Fluor crown member of the first cemented pair",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.72053,
      vd: 34.71,
      indexReference: "d",
      glass: "S-NBH8 (OHARA)",
      focalLengthMm: -47.55,
      cemented: "C2",
      role: "Short-flint negative member of the second cemented pair",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion.",
      focalLengthMm: 49.41,
      cemented: "C2",
      role: "Fluor crown member of the second cemented pair, which has almost no net power",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.60314,
      vd: 60.64,
      indexReference: "d",
      glass: "S-BSM14 (OHARA)",
      focalLengthMm: 113.16,
      role: "First of the two single positive elements ahead of the camera prism",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.76206,
      vd: 40.1,
      indexReference: "d",
      glass: "S-LAM55 (OHARA)",
      focalLengthMm: 53.74,
      role: "Last positive element; with L13 it forms the converging beam that crosses the camera prism",
    },
  ],

  surfaces: [
    { label: "2", R: 73.918, d: 11, sd: 31.2, medium: 1 },
    { label: "3", R: -510.28, d: 16, sd: 31.2 },
    { label: "4", R: 27.982, d: 8.5, sd: 19.15, medium: 2 },
    { label: "5", R: 20.684, d: 5.36, sd: 14.7, rimExtensionSd: 19.15 },
    { label: "6", R: 74.989, d: 2.4, sd: 14.45, medium: 3 },
    { label: "7", R: 29.427, d: 7.3, sd: 13.2, rimExtensionSd: 14.45 },
    { label: "8", R: -29.64, d: 2, sd: 13.3, medium: 4 },
    { label: "9", R: 62.643, sd: 13.3 },
    { label: "10", R: "flat", d: 5.5, sd: 14.55, medium: 5 },
    { label: "11", R: -41.269, d: 0.1, sd: 14.55 },
    { label: "12", R: 334.97, d: 3.5, sd: 15.25, medium: 6 },
    { label: "13", R: 109.02, sd: 15.25 },
    { label: "14", R: 67.317, d: 8, sd: 17.6, medium: 7 },
    { label: "15", R: -58.715, d: 0.1, sd: 17.6 },
    { label: "16", R: 35.738, d: 10, sd: 17, medium: 8 },
    { label: "17", R: 45.643, d: 9, sd: 14.85, rimExtensionSd: 17 },
    { label: "STO", R: "flat", d: 9.7 },
    { label: "19", R: -48.001, d: 3.8, sd: 12.9, medium: 9 },
    { label: "20", R: 38.404, d: 9, sd: 12.9, medium: 10 },
    { label: "21", R: -57.049, d: 4.2, sd: 13.4 },
    { label: "22", R: -258.52, d: 5, sd: 14.5, medium: 11 },
    { label: "23", R: 39.811, d: 8.5, sd: 14.5, medium: 12 },
    { label: "24", R: -59.566, d: 0.1, sd: 14.9 },
    { label: "25", R: 93.729, d: 7, sd: 15.25, medium: 13 },
    { label: "26", R: -244.06, d: 0.1, sd: 15.25 },
    { label: "27", R: 45.643, d: 4.5, sd: 14.9, medium: 14 },
    { label: "28", R: -381.29, d: 9.738, sd: 14.9 },
  ],

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.4, 0.7, 1],
    description:
      "Internal focus. The patent's focus group, L5 and L6, moves toward the image, and all other elements and the iris stay fixed. The patent prints the infinity spacings only, so the near positions are calculated. At 0.5 m from object to image, the near limit given by both the patent and Zeiss, the group has moved 8.54 mm and the magnification is 0.098×.",
  },
  gaps: {
    "9": { label: "D9", values: [[3.41, 6.628, 9.205, 11.946]] },
    "13": { label: "D13", values: [[9.954, 6.736, 4.159, 1.418]] },
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },
  projection: { kind: "rectilinear", fullFieldDeg: 15.8, maxTraceFieldDeg: 7.9 },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 1, Table 1, surfaces 30 and 31",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent names reference numeral 5, drawn around both glass blocks, as the prism arrangement of the HDTV camera, a beam splitter that separates the image into color channels (paragraphs 0030 and 0050).",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source:
        "US 2003/0189767 A1, Example 1, Table 1, surfaces 31 and 32; the gap to the image is 0.860 + 1.000 mm (surfaces 32 and 33)",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second block of the same prism arrangement 5 of the HDTV camera, in contact with the first (paragraphs 0030 and 0050).",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The patent lists the camera's color-separation prism as two glass blocks and says nothing of filters or cover glass on the sensors.",
  },

  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "9" },
    { text: "FOCUS", fromSurface: "10", toSurface: "13" },
    { text: "REAR", fromSurface: "14", toSurface: "28" },
  ],
  doublets: [
    { text: "C1", fromSurface: "19", toSurface: "21" },
    { text: "C2", fromSurface: "22", toSurface: "24" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
