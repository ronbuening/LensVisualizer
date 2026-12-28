import type { LensDataV2Input } from "../../types/lensDataV2.js";
/**
 * US 1,479,251 (William H. Repp, filed July 31, 1922, granted January 1, 1924), "Projecting lens": the patent's sole
 * numerical example, E.F. 100 mm, F/2.2. Radii, thicknesses, the 94.54 mm separation, nD and V are copied in
 * millimetres from the typeset table on printed page 3. The patent prints the signs of the radii.
 *
 * The drawing sheet repeats the example in hand lettering with two errors: it labels the front radius "88.57" (table
 * +82.57) and the flint V "30.4" (table 36.4). The table values are used. They give the printed 39.82 mm back focus
 * (88.57 would give 44.05 mm) and near-achromatic doublets (30.4 would overcorrect the colour about fourfold).
 *
 * Orientation: the patent projects from the film (right) to the screen (left). The model traces from the screen side
 * at infinity toward the film, so the convex faces lead and the plano faces point at the film, as drawn.
 *
 * Inferred values: the aperture stop sits at the front vertex plane with the printed 45.4 mm free aperture of the front
 * doublet (the patent draws no iris). The rear doublet's clear radius, 17.5 mm on all three faces, is estimated from
 * the drawing: scaled to the printed front aperture, its rear/front height ratio (0.78) gives 17.7 mm, and it draws
 * the flint square-cut at the crown's height. The patent states no field. The declared 16° full field (8° half) is the
 * smallest whole-degree field that reaches the 35 mm cinema corner (7.9°). The real chief ray there clears every rim,
 * and the rear doublet vignettes the oblique beam to about 60 % geometric transmission. The last gap is the computed
 * paraxial back focus, 39.82254 mm; the patent prints 39.82 mm and says the film sits slightly farther away at a finite
 * projection throw.
 *
 * Element names I to IV and the combination letters A and B are the patent's own, from the table and the drawing.
 *
 * Format: a projection objective for 35 mm motion-picture film. The patent is for moving-picture machines, and the
 * Super-Lite was sold for theatre projectors in focal lengths from about 4 in (Delta Lenses history).
 */
const LENS_DATA = {
  schema: 2,
  key: "projection-optics-super-lite-100mm-f22-us1479251",
  maker: "Projection Optics",
  name: "PROJECTION OPTICS SUPER-LITE 100mm f/2.2 (US 1,479,251 Design)",
  subtitle: "US 1,479,251 A, sole example — Super-Lite projection lens design",
  visible: true,
  catalog: {
    lensMounts: ["projection-lens"],
    imageFormat: "35mm-cinema",
    specs: ["4 ELEMENTS / 2 GROUPS", "ALL SPHERICAL", "DESIGN F/2.2", "PROJECTION OBJECTIVE"],
    elementCount: 4,
    groupCount: 2,
    focalLengthMm: { design: 100 },
    fNumber: { design: 2.2 },
  },
  source: {
    patentNumber: "US 1,479,251 A",
    example: { label: "Sole example", id: null },
    patentYear: 1924,
    authors: ["William H. Repp"],
    assignees: [],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "I",
      label: "Element I",
      type: "Biconvex Positive",
      nd: 1.516,
      vd: 63.8,
      indexReference: "D",
      focalLengthMm: 81.44,
      glass: "Unmatched (borosilicate crown, nD 1.5160 / V 63.8)",
      role: "Equiconvex crown of the weak front doublet; supplies the doublet's positive power",
      diagramLabel: "I",
      cemented: "C1",
    },
    {
      id: 2,
      name: "II",
      label: "Element II",
      type: "Plano-Concave Negative",
      nd: 1.6182,
      vd: 36.4,
      indexReference: "D",
      focalLengthMm: -133.57,
      glass: "Unmatched (dense flint, nD 1.6182 / V 36.4)",
      role: "Flint cemented to lens I; corrects the front doublet's colour and spherical aberration",
      diagramLabel: "II",
      cemented: "C1",
    },
    {
      id: 3,
      name: "III",
      label: "Element III",
      type: "Biconvex Positive",
      nd: 1.516,
      vd: 63.8,
      indexReference: "D",
      focalLengthMm: 41.46,
      glass: "Unmatched (borosilicate crown, nD 1.5160 / V 63.8)",
      role: "Equiconvex crown of the rear doublet, with half the front radii; the strongest positive element",
      diagramLabel: "III",
      cemented: "C2",
    },
    {
      id: 4,
      name: "IV",
      label: "Element IV",
      type: "Plano-Concave Negative",
      nd: 1.6182,
      vd: 36.4,
      indexReference: "D",
      focalLengthMm: -66.77,
      glass: "Unmatched (dense flint, nD 1.6182 / V 36.4)",
      role: "Flint cemented to lens III; achromatizes the rear doublet, plano face toward the film",
      diagramLabel: "IV",
      cemented: "C2",
    },
  ],
  surfaces: [
    { label: "STO", R: "flat", d: 0 },
    { label: "1", R: 82.57, d: 8.54, sd: 22.7, medium: 1 },
    { label: "2", R: -82.57, d: 2.85, sd: 22.7, medium: 2 },
    { label: "3", R: "flat", d: 94.54, sd: 22.7 },
    { label: "4", R: 41.28, d: 8.54, sd: 17.5, medium: 3 },
    { label: "5", R: -41.28, d: 2.85, sd: 17.5, medium: 4 },
    { label: "6", R: "flat", d: 39.82254, sd: 17.5 },
  ],
  sensorStack: {
    source: "none",
    comparisonAir: true,
    note: "This projection lens has no sensor glass. The model gives 39.823 mm of air after surface 6 at infinity focus.",
  },
  focus: {
    closeFocusM: 1e15,
    description: "Infinity focus only; the patent gives no close-focus data.",
  },
  aperture: {
    nominalFNumber: 2.2026,
    fStops: [2.2026],
    maxFNumber: 2.2026,
  },
  projection: { kind: "rectilinear", fullFieldDeg: 16, maxTraceFieldDeg: 8 },
  groups: [
    { text: "A", fromSurface: "1", toSurface: "3" },
    { text: "B", fromSurface: "4", toSurface: "6" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "4", toSurface: "6" },
  ],
  layout: { yScFill: 0.3 },
} satisfies LensDataV2Input;
export default LENS_DATA;
