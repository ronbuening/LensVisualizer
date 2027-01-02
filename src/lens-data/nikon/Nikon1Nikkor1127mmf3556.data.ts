import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Nikon 1 NIKKOR 11-27.5mm f/3.5-5.6
// Source prescription: US 2015/0153549 A1, Example 4 / Table 4.
// The front parallel plate P is included because Nikon's published construction lists one protective glass element.
// The rear low-pass filter from the patent table is excluded from the surfaces array; its optical path is folded into
// the final air-equivalent back focal distance, so surface 17 uses ABF rather than the physical d17-to-LPF spacing.

const LENS_DATA = {
  schema: 2,
  key: "nikon-1-nikkor-11-27p5-f35-56",
  maker: "Nikon",
  name: "NIKON 1 NIKKOR 11-27.5mm f/3.5-5.6",
  subtitle: "US 2015/0153549 A1 Example 4 - Nikon / Muratani",

  catalog: {
    lensMounts: ["nikon-1"],
    imageFormat: "1-inch-type",
    specs: [
      "11-27.5mm CX-format zoom",
      "Patent f = 11.35-26.71 mm",
      "f/3.5-5.6 marketed maximum aperture",
      "8 optical elements / 6 groups + protective plate",
      "1 ED element; 1 aspherical surface",
    ],
    elementCount: 9,
    groupCount: 7,
    focalLengthMm: { marketing: [11, 27.5], design: [11.3437, 26.6644] },
    fNumber: { marketing: 3.5, design: 3.63 },
  },

  source: {
    patentNumber: "US 2015/0153549 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2015,
    authors: ["Mami Muratani"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "P",
      label: "Protective plate",
      type: "Plano-Parallel Protective Glass",
      nd: 1.5168,
      vd: 63.88,
      glass: "BK7 / S-BSL7 class (protective glass)",
      role: "Front protective plane plate; optically neutral except for axial optical-path length.",
    },
    {
      id: 2,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus (1x Asph)",
      nd: 1.85135,
      vd: 40.14,
      focalLengthMm: -14.26,
      glass: "M-TAFD305 class (high-index lanthanum flint)",
      role: "Primary negative meniscus of G1; rear surface is the only asphere in the design.",
    },
    {
      id: 3,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative ED",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: -45.97,
      glass: "J-FKH1 class (Hikari ED fluorophosphate)",
      apd: "inferred",
      apdNote:
        "ED/anomalous partial-dispersion behavior inferred from the J-FKH1-class catalog match; the patent table lists nd and vd only.",
      role: "Low-index, high-Abbe negative element providing G1 chromatic correction.",
    },
    {
      id: 4,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 32.03,
      glass: "S-TIH53 equivalent (N-SF57HT / FDS90-SG class dense flint)",
      role: "High-dispersion positive meniscus completing the chromatic balance of G1.",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.63854,
      vd: 55.34,
      focalLengthMm: 26.01,
      glass: "S-BSM18 class (dense barium crown)",
      role: "First positive element of G2; main collector immediately after the stop.",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 10.33,
      glass: "J-PSKH1 (Hikari phosphate crown)",
      role: "Positive component of the weak-negative L56 cemented doublet.",
      cemented: "L56",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.744,
      vd: 44.8,
      focalLengthMm: -7.55,
      glass: "S-LAM2 class (OHARA lanthanum flint)",
      role: "Negative component of L56; supplies chromatic and Petzval balancing power.",
      cemented: "L56",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.27,
      focalLengthMm: -13.83,
      glass: "J-LASFH13HS / S-LAH95 class (ultra-high-index dense flint)",
      role: "Ultra-high-index negative element satisfying the patent's high-index negative-lens condition.",
      cemented: "L78",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.61772,
      vd: 49.78,
      focalLengthMm: 9.67,
      glass: "S-BSM28 class (dense barium crown)",
      role: "Positive rear element of G2; closes the second cemented doublet and contributes final convergence.",
      cemented: "L78",
    },
  ],

  // Fig. 7A. The first powered rim spans about 165 px at 16.7 mm diameter.
  // Extend S4A from 6.7 to 8.35 mm behind L1.
  surfaces: [
    { label: "1", R: "flat", d: 1.0, sd: 9.0, medium: 1 },
    { label: "2", R: "flat", d: 2.0, sd: 9.0 },
    { label: "3", R: 22.141, d: 1.1, sd: 8.35, medium: 2 },
    {
      label: "4A",
      R: 7.6618,
      d: 4.23,
      sd: 6.7,
      rimExtensionSd: 8.35,
      asphere: { K: -0.2279, A4: -7.96219e-6, A6: 8.08394e-8, A8: -3.39865e-9, A10: -1.43235e-10 },
    },
    { label: "5", R: -97.7669, d: 0.8, sd: 6.7, medium: 3 },
    { label: "6", R: 29.9606, d: 0.84, sd: 7.65 },
    { label: "7", R: 14.8029, d: 1.77, sd: 7.55, medium: 4 },
    { label: "8", R: 30.8037, sd: 7.55 },
    { label: "STO", R: "flat", d: 0.65 },
    { label: "10", R: 35.551, d: 1.46, sd: 4.55, medium: 5 },
    { label: "11", R: -30.6717, d: 0.1, sd: 4.55 },
    { label: "12", R: 9.6339, d: 2.77, sd: 4.65, medium: 6 },
    { label: "13", R: -15.0148, d: 3.28, sd: 4.65, medium: 7 },
    { label: "14", R: 9.804, d: 1.78, sd: 4.65 },
    { label: "15", R: 28.6661, d: 1.0, sd: 4.85, medium: 8 },
    { label: "16", R: 8.5586, d: 2.77, sd: 4.85, medium: 9 },
    { label: "17", R: -17.3121, sd: 4.95 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 11.35, nominalFNumber: 3.63, published: true, label: "Wide" },
      { focalLengthMm: 17.4, nominalFNumber: 4.56, published: true },
      { focalLengthMm: 26.71, nominalFNumber: 5.77, published: true, label: "Tele" },
    ],
    step: 0.004,
  },

  focus: {
    closeFocusM: 0.3,
    description:
      "G1 front-group focus modeled as an objectward shift for close focus. The protective plate remains at its tabulated fixed spacing ahead of G1 in this data model; D8 increases by about 1.14-1.15 mm at 0.30 m.",
  },

  gaps: {
    "8": {
      label: "D8 / focus",
      values: [
        [17.4708, 18.612993692],
        [8.37574, 9.5123678904],
        [2.42841, 3.5831196386],
      ],
    },
    "17": {
      label: "ABF",
      values: [
        [18.9494, 18.9494],
        [24.8765, 24.8765],
        [33.9974, 33.9974],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 8, 11, 16] },

  sensorStack: {
    source: "airEquivalent",
    note: "The source lists plates behind the lens; the last gap holds them as air (t/n).",
  },

  groups: [
    { text: "P", fromSurface: "1", toSurface: "2" },
    { text: "G1", fromSurface: "3", toSurface: "8" },
    { text: "G2", fromSurface: "10", toSurface: "17" },
  ],
  doublets: [
    { text: "L56", fromSurface: "12", toSurface: "14" },
    { text: "L78", fromSurface: "15", toSurface: "17" },
  ],

  layout: { scFill: 0.58, yScFill: 0.46 },
} satisfies LensDataV2Input;

export default LENS_DATA;
