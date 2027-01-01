import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 21mm f/4, wide-angle lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 4.0, f = 21 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog, and from Sumita's
 * for SF15. The three flints use the rows of discontinued leaded glasses, the kind made when the lens was designed. The
 * values give a focal length of 21.6007 mm, a back focus of 37.0994 mm and a front focus of -19.3875 mm,
 * against the printed 21.60, 37.099 and -19.388 mm. BK7 takes the Japanese index 1.51633. The usual 1.5168 misses the
 * printed values.
 * The last digit of R9, 14.6, could be read as an 8. Only 14.6 gives the printed focal length and focus distances.
 * The iris position is inferred. A small red mark on the sheet shows the gap between surfaces 10 and 11, and the
 * beams passed by the printed clear diameters are centered 0.8 to 1.9 mm behind surface 10. The iris stands 1.5 mm
 * behind it.
 * Clear semi-diameters at the air-facing surfaces are half the printed clear diameters. The curves are drawn out to the
 * printed glass diameters, as on the sheet. Surfaces 3, 7, 10 and 11 end at Ø58.2, Ø18.2, Ø13 and Ø12, measured on the
 * sheet's section, where a chamfer or cone begins. The three cemented faces open to the glass edge (Ø59.95, Ø14.95 and
 * Ø13.95), because a glass-to-glass face cannot stop light.
 * Surfaces 5 and 6 touch at the 24.13 mm edge of element 4. The sheet carries surface 5 a little past that contact and
 * then draws a flat land out to Ø34. The curve ends here at Ø25.2, within the reading error of that corner. Surface 6
 * ends at Ø24.12 so that the two curves do not cross, and the clearance limit is raised to 1 for the contact.
 * The sheet gives the infinity setting only.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-21mm-f4",
  maker: "Petri",
  name: "PETRI C.C. AUTO 21mm f/4",
  subtitle: "Petri factory data sheet, F No 4.0, f = 21 mm; f 21.60 mm, back focus 37.099 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["9 ELEMENTS / 6 GROUPS", "DESIGN f = 21.60 mm", "ALL SPHERICAL"],
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: { marketing: 21, design: 21.6 },
    fNumber: { marketing: 4, design: 4 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Plano-Convex Positive",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: 82.52,
      glass: "SK18 (catalog row S-BSM18, Ohara)",
      role: "Large positive element ahead of the two diverging menisci.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Concave Negative",
      nd: 1.68893,
      vd: 31.1,
      focalLengthMm: -232.97,
      glass: "SF8 (catalog row PBM28, Ohara)",
      role: "Weak flint cemented to the flat rear of the front element.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: -52.21,
      glass: "SK18 (catalog row S-BSM18, Ohara)",
      role: "First diverging meniscus of the retrofocus front.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: -21.66,
      glass: "SK18 (catalog row S-BSM18, Ohara)",
      role: "Stronger of the two diverging menisci that give the long back focus.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: -36.78,
      glass: "SK18 (catalog row S-BSM18, Ohara)",
      role: "Front member of the thick doublet ahead of the iris.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.69895,
      vd: 30.0,
      focalLengthMm: 17.07,
      glass: "SF15 (catalog row SF15, Sumita)",
      role: "Thick converging flint directly ahead of the iris.",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: -11.57,
      glass: "SF1 (catalog row PBH1, Ohara)",
      role: "Dense flint behind the iris; its low Abbe number offsets the dispersion of the crown cemented to it.",
      cemented: "C3",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.6228,
      vd: 57.0,
      focalLengthMm: 11.97,
      glass: "SK10 (catalog row S-BSM10, Ohara)",
      role: "Strong crown of the rear doublet.",
      cemented: "C3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 45.97,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Rear converging element.",
    },
  ],

  surfaces: [
    { label: "1", R: 52.69, d: 11, sd: 30, clearSd: 29.25, medium: 1 },
    { label: "2", R: "flat", d: 1.5, sd: 29.975, medium: 2 },
    { label: "3", R: 160.5, d: 0.1, sd: 29.1, clearSd: 25.5 },
    { label: "4", R: 25.57, d: 2, sd: 17, clearSd: 16, medium: 3 },
    { label: "5", R: 14.03, d: 5, sd: 12.6, clearSd: 11.75, rimExtensionSd: 17 },
    { label: "6", R: 39.92, d: 1.5, sd: 12.06, clearSd: 11.75, medium: 4 },
    { label: "7", R: 10.12, d: 6.9, sd: 9.1, clearSd: 8.25 },
    { label: "8", R: 43.732, d: 5, sd: 7.5, clearSd: 7, medium: 5 },
    { label: "9", R: 14.6, d: 7.9, sd: 7.475, medium: 6 },
    { label: "10", R: -50.76, d: 1.5, sd: 6.5, clearSd: 4.1 },
    { label: "STO", R: "flat", d: 1.8 },
    { label: "11", R: -49.15, d: 1.5, sd: 6, clearSd: 4.25, medium: 7 },
    { label: "12", R: 10.11, d: 7.27, sd: 6.975, medium: 8 },
    { label: "13", R: -20.54, d: 0.6, sd: 7, clearSd: 6.4 },
    { label: "14", R: -155.8, d: 3.12, sd: 8.5, clearSd: 7.3, medium: 9 },
    { label: "15", R: -20.737, d: 37.099, sd: 8.5, clearSd: 7.9 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The factory sheet gives only the infinity prescription and no focusing travel, so the model holds all six groups at infinity.",
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16], maxFNumber: 16 },

  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "8", toSurface: "10" },
    { text: "C3", fromSurface: "11", toSurface: "13" },
  ],

  checks: { gapSagFrac: 1 },
  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
