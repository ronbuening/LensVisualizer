import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. 1000mm f/8, long-focus lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 8, f = 1000 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The decimal points of R4 and R5 are missing on the sheet, which reads 10858 and 13541. Read as 1085.8 and 1354.1,
 * they give a focal length of 999.982 mm, a back focus of 883.751 mm and a front focus of 917.053 mm, exactly as
 * printed. Without the points the focal length is 905.8 mm. The 500 mm lens on the same sheet has 549.28 and 689.49 mm
 * at these surfaces, about half as long, and the curves drawn on the sheet fit the restored values.
 * The sheet gives glass names without indices. The nd and νd values are catalog values, from Ohara for BK7 and from
 * Schott for F5. BK7 takes the Japanese index 1.51633. The usual 1.5168 misses the printed values by about 2.3 mm.
 * Schott's F5 is a leaded flint, the kind the sheet's name stands for. Lead-free glasses with the same nd and νd focus
 * violet light differently.
 * The sheet draws the curves out to the glass edge, so sd is half the printed glass diameter and clearSd is half the
 * printed clear diameter.
 * The sheet shows no iris. Its position 300 mm in front of the film is an assumption: a photograph of the lens shows
 * the aperture ring far back on the barrel, and an iris nearer the film than about 263 mm would not cover the frame.
 * The whole lens moves to focus. Its travel to the instruction book's 100 ft minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-1000mm-f8",
  maker: "Petri",
  name: "PETRI C.C. 1000mm f/8",
  subtitle: "Petri factory data sheet, F No 8, f = 1000 mm; f 999.982 mm, back focus 883.751 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["3 ELEMENTS / 3 GROUPS", "ALL SPHERICAL"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 1000, design: 999.982 },
    fNumber: { marketing: 8, design: 8 },
    closeFocusM: { marketing: 30.48 },
  },

  source: {
    issuer: "Petri Camera Co., Inc.",
    sdSource: "source-table",
    errata: [
      {
        status: "corrected",
        surface: "4",
        field: "R",
        printed: 10858,
        applied: 1085.8,
        evidence: ["source-summary", "sibling-example"],
        note: "The decimal point is missing on the sheet. With R5 = 1354.1, the value 1085.8 gives the printed focal length, back focus and front focus to the last digit. The 500 mm lens on the same sheet has 549.28 mm here, about half as long.",
      },
      {
        status: "corrected",
        surface: "5",
        field: "R",
        printed: 13541,
        applied: 1354.1,
        evidence: ["source-summary", "sibling-example"],
        note: "The decimal point is missing on the sheet. With R4 = 1085.8, the value 1354.1 gives the printed focal length, back focus and front focus to the last digit. The 500 mm lens on the same sheet has 689.49 mm here, about half as long.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 689.2,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Front crown; its 125 mm opening sets the f/8 beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: -537.85,
      glass: "F5 (catalog row F5, Schott)",
      role: "Flint that offsets the color and spherical aberration of the two crowns.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 756.73,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Rear crown; it brings the beam behind the flint to focus.",
    },
  ],

  surfaces: [
    { label: "1", R: 558.06, d: 18.37, sd: 63.75, clearSd: 62.5, medium: 1 },
    { label: "2", R: -971.11, d: 76.26, sd: 63.75, clearSd: 62.005 },
    { label: "3", R: -465.87, d: 18.37, sd: 56.45, clearSd: 55.13, medium: 2 },
    { label: "4", R: 1085.8, d: 65.05, sd: 56.45, clearSd: 54.86 },
    { label: "5", R: 1354.1, d: 18.37, sd: 57.4, clearSd: 55.615, medium: 3 },
    { label: "6", R: -546.65, d: 583.751, sd: 57.4, clearSd: 55.525 },
    { label: "STO", R: "flat" },
  ],

  gaps: {
    STO: {
      label: "Stop to image",
      values: [[300, 305.8416, 311.6849, 317.5263, 323.398, 329.2618, 335.1511]],
    },
  },

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 30.48,
    keyframes: [0, 0.176, 0.348, 0.516, 0.681, 0.842, 1],
    description:
      "The whole lens moves toward the subject. The factory sheet gives only the infinity setting; the 35.2 mm travel to 30.5 m (100 ft) is calculated.",
  },

  aperture: { nominalFNumber: 8, fStops: [8, 11, 16, 22, 32], maxFNumber: 32 },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
