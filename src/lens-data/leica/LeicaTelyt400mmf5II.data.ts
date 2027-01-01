import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Leitz Telyt 400mm f/5 II for Visoflex. DE 1 018 236 B, Table 1 (Tabelle 1), repeated in claim 4.
 * The 400 mm example uses the printed dimensions without scaling. Its four-element layout with a cemented
 * rear pair matches the construction described in Leitz's October 1961 brochure.
 * Catalog matches and the e-line values in DE 1 096 057 B support the inferred d-line reference.
 * The image gap is the calculated d-line paraxial back focus of 175.681 mm. The printed back focus is 175.3 mm.
 * The 6.2° field is calculated for the 35 mm frame diagonal; Leitz prints 6°.
 * The iris position is inferred from the aperture ring in the Leitz brochure photograph. The rims follow Fig. 1,
 * with the front semi-diameter at 40.0 mm, the outer edge of the drawn line, to pass the axial f/5 beam.
 * The patent gives an infinity prescription. The seven nearer focus rows, down to 8 m, are calculated for movement of the
 * entire optical unit.
 */
const LENS_DATA = {
  schema: 2,
  key: "leica-telyt-400mm-f5-ii",
  maker: "Leica",
  name: "LEITZ TELYT 400mm f/5 II (Visoflex)",
  subtitle: "DE 1 018 236 B, Table 1 — Leitz / Mandler",
  visible: true,

  catalog: {
    lensMounts: ["leica-visoflex"],
    imageFormat: "135-full-frame",
    specs: ["4 ELEMENTS / 3 GROUPS", "ALL SPHERICAL"],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: {
      marketing: 400,
      design: 400,
    },
    fNumber: {
      marketing: 5,
      design: 5,
    },
    closeFocusM: { marketing: 8 },
  },

  source: {
    patentNumber: "DE 1 018 236 B",
    example: { label: "Table 1", id: "1" },
    patentYear: 1957,
    authors: ["Walter Mandler"],
    assignees: ["Ernst Leitz GmbH"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.5687,
      vd: 63.1,
      indexReference: "d",
      focalLengthMm: 152.7,
      glass: "PCD2 (Hoya) spectral proxy",
      role: "Provides the main converging power in the front member",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.7283,
      vd: 28.3,
      indexReference: "d",
      focalLengthMm: -193.4,
      glass: "SF10 (Schott) spectral proxy",
      role: "Reduces front-member power and balances the crown's dispersion",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.5827,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 95.3,
      glass: "J-BAF3 (Hikari) spectral proxy",
      role: "Positive member of the rear doublet that corrects astigmatism",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.5148,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: -83,
      glass: "H-K7 (CDGM) spectral proxy",
      role: "Negative member that slightly outweighs L3 and leaves the rear doublet almost without power",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 119, d: 11.7, sd: 40, medium: 1 },
    { label: "2", R: -309.8, d: 29.3, sd: 40 },
    { label: "3", R: -160.9, d: 5.9, sd: 39.4, medium: 2 },
    { label: "4", R: 1148.7, d: 73.4, sd: 39.4 },
    { label: "STO", R: "flat", d: 29 },
    { label: "5", R: 57.65, d: 8.3, sd: 26.3, medium: 3 },
    { label: "6", R: -1443, d: 3.9, sd: 26.3, medium: 4 },
    { label: "7", R: 44.06, sd: 26.3 },
  ],

  gaps: {
    "7": {
      label: "Back focus",
      values: [[175.681, 178.586, 181.587, 184.69, 187.879, 191.206, 194.657, 198.241]],
    },
  },

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 8,
    keyframes: [0, 0.143, 0.286, 0.429, 0.571, 0.714, 0.857, 1],
    description:
      "The model assumes unit focusing. The patent prints the infinity state only; the nearer positions are calculated. At the near setting of 8 m from subject to film, the whole lens moves 22.56 mm toward the subject and gives about 1:17.7 magnification.",
  },

  aperture: {
    nominalFNumber: 5,
    fStops: [5, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
  },

  groups: [
    { text: "FRONT MEMBER", fromSurface: "1", toSurface: "4" },
    { text: "CORRECTION MEMBER", fromSurface: "5", toSurface: "7" },
  ],
  doublets: [{ text: "C1", fromSurface: "5", toSurface: "7" }],

  projection: { kind: "rectilinear", fullFieldDeg: 6.2 },
  layout: { yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
