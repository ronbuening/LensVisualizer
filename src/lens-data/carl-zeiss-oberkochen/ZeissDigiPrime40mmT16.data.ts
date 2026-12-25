import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CARL ZEISS DIGIPRIME DISTAGON 40mm T1.6 — US 2003/0189767 A1, Example 1 (Table 1, FIG. 4).
 *
 * Prescription: Table 1 exactly as printed, surfaces 2 to 28; no scaling. Computed focal length 39.843 mm (printed
 * 39.84). Group focal lengths -40.205 / 131.447 / 36.380 mm (Table 7 prints -40.205 / 131.448 / 36.380).
 * Surface 1 and surfaces 29, 32 and 33 are flat reference planes in air and are merged into the neighbouring gaps:
 * 2.138 + 7.600 = 9.738 mm ahead of the prism, 0.860 + 1.000 = 1.860 mm behind it.
 * Image plane: the printed spacing; the paraxial focus lies 0.0003 mm from it.
 * Camera prism: surfaces 30 to 32, two blocks in contact, written as rearPlates.
 * Aperture: the patent prints no f-number. Zeiss lists the lens as Distagon 1.5, T1.6; the model opens to f/1.5.
 * Semi-diameters: measured on Zeiss's own section of the DigiPrime 40 mm (V. Blahnik, "About the irradiance and
 * apertures of camera lenses", Fig. 33), 2.648 native px per mm, about +/-0.15 mm. The iris is surface 18 of Table 1.
 * Focus: Table 1 prints infinity only and names surfaces 10 to 13 as the focus group. The near rows are calculated.
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-digiprime-distagon-40-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME DISTAGON 40mm T1.6",
  subtitle: "US 2003/0189767 A1 Example 1; matches Zeiss's published section of this lens",

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: ["14 ELEMENTS / 12 GROUPS", "f = 39.84 mm", "f/1.5 (T1.6)", "2ω = 15.8°", "ALL SPHERICAL"],
    elementCount: 14,
    groupCount: 12,
    focalLengthMm: { marketing: 40, design: 39.84 },
    fNumber: { design: 1.5 },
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
    { id: 1, name: "L1", label: "Element 1", type: "Biconvex Positive", nd: 1.55235, vd: 63.46, focalLengthMm: 117.68, role: "Front positive element; fixed" },
    { id: 2, name: "L2", label: "Element 2", type: "Negative Meniscus", nd: 1.84676, vd: 23.83, focalLengthMm: -201, role: "Thick negative meniscus of the fixed front group" },
    { id: 3, name: "L3", label: "Element 3", type: "Negative Meniscus", nd: 1.62299, vd: 58.02, focalLengthMm: -79.35, role: "Negative meniscus of the fixed front group" },
    { id: 4, name: "L4", label: "Element 4", type: "Biconcave Negative", nd: 1.74402, vd: 44.85, focalLengthMm: -26.79, role: "Biconcave negative at the rear of the fixed front group" },
    { id: 5, name: "L5", label: "Element 5", type: "Plano-Convex", nd: 1.49702, vd: 81.54, focalLengthMm: 83.03, apd: "patent", apdNote: "The patent names index 1.49702 as fluor crown with abnormal dispersion.", role: "Positive element of the focusing group; fluor crown" },
    { id: 6, name: "L6", label: "Element 6", type: "Negative Meniscus", nd: 1.74956, vd: 34.82, focalLengthMm: -217.06, role: "Weak negative meniscus of the focusing group" },
    { id: 7, name: "L7", label: "Element 7", type: "Biconvex Positive", nd: 1.49702, vd: 81.54, focalLengthMm: 64.46, apd: "patent", apdNote: "The patent names index 1.49702 as fluor crown with abnormal dispersion.", role: "Positive element ahead of the iris; fluor crown" },
    { id: 8, name: "L8", label: "Element 8", type: "Positive Meniscus", nd: 1.80819, vd: 22.76, focalLengthMm: 140.41, role: "Thick weak positive meniscus ahead of the iris" },
    { id: 9, name: "L9", label: "Element 9", type: "Biconcave Negative", nd: 1.74956, vd: 35.28, focalLengthMm: -27.94, role: "Negative half of the first cemented doublet", cemented: "D1" },
    { id: 10, name: "L10", label: "Element 10", type: "Biconvex Positive", nd: 1.49702, vd: 81.54, focalLengthMm: 47.67, apd: "patent", apdNote: "The patent names index 1.49702 as fluor crown with abnormal dispersion.", role: "Positive half of the first cemented doublet; fluor crown", cemented: "D1" },
    { id: 11, name: "L11", label: "Element 11", type: "Biconcave Negative", nd: 1.72053, vd: 34.71, focalLengthMm: -47.55, role: "Negative half of the second cemented doublet", cemented: "D2" },
    { id: 12, name: "L12", label: "Element 12", type: "Biconvex Positive", nd: 1.49702, vd: 81.54, focalLengthMm: 49.41, apd: "patent", apdNote: "The patent names index 1.49702 as fluor crown with abnormal dispersion.", role: "Positive half of the second cemented doublet; fluor crown", cemented: "D2" },
    { id: 13, name: "L13", label: "Element 13", type: "Biconvex Positive", nd: 1.60314, vd: 60.64, focalLengthMm: 113.16, role: "First of two single positive elements in front of the camera prism" },
    { id: 14, name: "L14", label: "Element 14", type: "Biconvex Positive", nd: 1.76206, vd: 40.1, focalLengthMm: 53.74, role: "Last positive element in front of the camera prism" },
  ],
  surfaces: [
    { label: "2", R: 73.918, d: 11, sd: 31.2, medium: 1 },
    { label: "3", R: -510.28, d: 16, sd: 31.2 },
    { label: "4", R: 27.982, d: 8.5, sd: 19.15, medium: 2 },
    { label: "5", R: 20.684, d: 5.36, sd: 14.7, rimExtensionSd: 19.15 },
    { label: "6", R: 74.989, d: 2.4, sd: 14.45, medium: 3 },
    { label: "7", R: 29.427, d: 7.3, sd: 14.45 },
    { label: "8", R: -29.64, d: 2, sd: 13.3, medium: 4 },
    { label: "9", R: 62.643, sd: 13.3 },
    { label: "10", R: "flat", d: 5.5, sd: 14.55, medium: 5 },
    { label: "11", R: -41.269, d: 0.1, sd: 14.55 },
    { label: "12", R: 334.97, d: 3.5, sd: 15.25, medium: 6 },
    { label: "13", R: 109.02, sd: 15.25 },
    { label: "14", R: 67.317, d: 8, sd: 17.6, medium: 7 },
    { label: "15", R: -58.715, d: 0.1, sd: 17.6 },
    { label: "16", R: 35.738, d: 10, sd: 17, medium: 8 },
    { label: "17", R: 45.643, d: 9, sd: 17 },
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
      "Internal focus. The patent's focus group, elements 5 and 6, moves toward the image while everything else, the iris included, stays fixed. The patent prints the infinity spacings only. The three near positions are calculated; at Zeiss's 0.5 m limit, measured from the image plane, the group has moved 8.54 mm and the magnification is 0.098×.",
  },
  gaps: {
    "9": { label: "D9", values: [[3.41, 6.628, 9.205, 11.946]] },
    "13": { label: "D13", values: [[9.954, 6.736, 4.159, 1.418]] },
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  rearPlates: [
    {
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      gapAfterMm: 0,
      label: "P1",
      source: "US 2003/0189767 A1, Example 1, Table 1 surfaces 30-31",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent draws reference numeral 5 around both glass blocks and names it the prism arrangement of the HDTV camera, the beam splitter that separates the image into color channels (paragraphs 0030 and 0050).",
      },
    },
    {
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      gapAfterMm: 1.86,
      label: "P2",
      source: "US 2003/0189767 A1, Example 1, Table 1 surfaces 31-34",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The second block of the same prism arrangement 5 of the HDTV camera; it touches the first block (paragraphs 0030 and 0050).",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The patent lists the camera's color-separation prism as two glass blocks and says nothing of filters or cover glass on the sensors.",
  },

  groups: [
    { text: "FRONT (19)", fromSurface: "2", toSurface: "9" },
    { text: "FOCUS (21)", fromSurface: "10", toSurface: "13" },
    { text: "REAR (23)", fromSurface: "14", toSurface: "28" },
  ],
  doublets: [
    { text: "D1", fromSurface: "19", toSurface: "21" },
    { text: "D2", fromSurface: "22", toSurface: "24" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
