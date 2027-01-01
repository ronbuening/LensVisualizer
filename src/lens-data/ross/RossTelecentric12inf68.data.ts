import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 1,073,950 A, William F. Bielicke's sole numerical example (the patent prints "William Bielicke"), assigned to
 * Ross Limited, filed July 1, 1912 and patented September 23, 1913: a telephoto lens of a cemented positive triplet
 * and a cemented negative doublet, printed at a focal length of 305 mm and f/6.8.
 * Radii, axial distances, D-line indices and Abbe numbers follow the table in millimetres; nothing is scaled.
 * The table also prints G′ indices for lenses A to E: 1.6343, 1.5860, 1.5966, 1.6256 and 1.5333. The model does not
 * use them; they serve only the comparison below.
 * The computed focal length is 304.33 mm at D and 304.08 mm at G′. The printed group focal lengths, +142.4 and
 * -160.6 mm, lie closer to the G′ values (142.23 and -160.46 mm) than to the D values (142.96 and -162.45 mm).
 * The patent prints no back focus: the image plane is the computed D-line paraxial focus, 157.98 mm after R7. Ross's
 * advertisement gives 6 1/4 inches (158.75 mm) from back cell to screen for the 12-inch f/6.8 Telecentric.
 * The stop is drawn but not dimensioned. Its place is read from the figure, 24.3 mm after R4 and 25.9 mm before R5,
 * which together make the printed separation of 50.2 mm; its diameter follows from f/6.8.
 * Semi-diameters are the glass edges drawn in the figure: 23.7 mm for the front group and 23.8 mm for the back group.
 * The patent states no field. The 5 x 4 inch format is the plate size Ross advertised for the 12-inch f/6.8 lens.
 * Infinity only: the patent gives no focusing data. The f-stops after f/6.8 are ordinary marked values, and f/16 is
 * not a documented smallest aperture.
 */
const LENS_DATA = {
  schema: 2,
  key: "ross-telecentric-12in-f68",
  maker: "Ross",
  name: "ROSS TELECENTRIC 12 in f/6.8",
  subtitle: "US 1,073,950 A, sole example — Ross / Bielicke",
  visible: true,
  catalog: {
    lensMounts: ["large-format-lens-board"],
    imageFormat: "4x5",
    specs: ["5 ELEMENTS / 2 GROUPS", "ALL SPHERICAL", "DESIGN f = 305 mm", "TELEPHOTO"],
    elementCount: 5,
    groupCount: 2,
    focalLengthMm: { marketing: 304.8, design: 305 },
    fNumber: { marketing: 6.8, design: 6.8 },
  },
  source: {
    patentNumber: "US 1,073,950 A",
    example: { label: "Sole example", id: null },
    patentYear: 1913,
    authors: ["William F. Bielicke"],
    assignees: ["Ross Limited"],
    errata: [
      {
        status: "unresolved",
        note: "The printed table traces to a D-line focal length of 304.33 mm against the stated 305 mm, and to −162.45 mm for the back group against −160.6 mm. The printed G′ indices give −160.46 mm for the back group, so the stated group values may have been calculated at G′. The printed values are kept.",
      },
    ],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      diagramLabel: "A",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.6124,
      vd: 37.0,
      indexReference: "D",
      focalLengthMm: -238.12,
      glass: "F3 (spectral proxy; patent nD 1.6124 / ν 37.0; supplier and melt unspecified)",
      role: "Negative flint front of the positive triplet",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      diagramLabel: "B",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.5733,
      vd: 57.5,
      indexReference: "D",
      focalLengthMm: 55.12,
      glass: "BAK1 (spectral proxy; patent nD 1.5733 / ν 57.5; supplier and melt unspecified)",
      role: "Positive crown that gives the front group its power",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      diagramLabel: "C",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.5781,
      vd: 41.0,
      indexReference: "D",
      focalLengthMm: -133.78,
      glass: "Unmatched (nD 1.5781 / ν 41.0; nG′ 1.5966)",
      role: "Negative light flint at the rear of the positive triplet",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      diagramLabel: "D",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6118,
      vd: 56.8,
      indexReference: "D",
      focalLengthMm: -38.1,
      glass: "Unmatched (nD 1.6118 / ν 56.8; nG′ 1.6256)",
      role: "High-index negative that gives the back group its power",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      diagramLabel: "E",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.5202,
      vd: 51.3,
      indexReference: "D",
      focalLengthMm: 55.19,
      glass: "Unmatched (nD 1.5202 / ν 51.3; nG′ 1.5333)",
      role: "Low-index positive that corrects the back group",
      cemented: "C2",
    },
  ],
  surfaces: [
    { label: "1", R: 63.0, d: 4.5, sd: 23.7, medium: 1 },
    { label: "2", R: 42.8, d: 13.4, sd: 23.7, medium: 2 },
    { label: "3", R: -107.0, d: 3.6, sd: 23.7, medium: 3 },
    { label: "4", R: 282.4, d: 24.3, sd: 23.7 },
    { label: "STO", R: "flat", d: 25.9 },
    { label: "5", R: -59.5, d: 3.6, sd: 23.8, medium: 4 },
    { label: "6", R: 39.2, d: 16.0, sd: 23.8, medium: 5 },
    { label: "7", R: -92.3, d: 157.984535, sd: 23.8 },
  ],
  sensorStack: {
    source: "none",
    note: "The large-format prescription ends at the image plane without a digital back or cover glass.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1e15,
    description: "Infinity focus only; the patent gives no focusing movement or close distance.",
  },
  aperture: { nominalFNumber: 6.8, fStops: [6.8, 8, 11, 16] },
  groups: [
    { text: "Front", fromSurface: "1", toSurface: "4" },
    { text: "Back", fromSurface: "5", toSurface: "7" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "4" },
    { text: "C2", fromSurface: "5", toSurface: "7" },
  ],
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
