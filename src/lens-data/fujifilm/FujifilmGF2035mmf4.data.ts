import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Lens data - FUJIFILM FUJINON GF 20-35mm f/4 R WR
 *
 * Data source: US 2022/0236544 A1, Example 10 (FUJIFILM / Ryosuke Nagami),
 * Tables 28-30 and Fig. 25-26.
 *
 * Optical form: negative-lead five zoom-group design, G1(-) / G2(+) / G3(+) / G4(-) / G5(+).
 * 14 elements / 10 air-separated groups / 8 patent aspherical surfaces on 4 elements.
 * Focus: inner focus by the entire second lens group G2 (L21-L22).
 *
 * Zoom variable gaps: DD[7], DD[11], DD[18], DD[23].
 * Focus variable gaps: DD[7] and DD[11] only; Table 29 publishes beta=-0.1 values at wide and tele.
 * The middle close-focus DD[7]/DD[11] values below are linearly interpolated between the wide and tele
 * focus travels only for the LensVisualizer focus slider. Infinity positions are patent-transcribed.
 *
 * Cover-glass handling: the patent lists a rear optical member PP (surfaces 26-27: 3.20 mm,
 * nd=1.51680, vd=64.20, θgF=0.53430) followed by 2.05 mm air to the image. It is modeled in
 * `rearPlates` (traced, not drawn); surface 25 keeps the patent's physical 17.0778 mm gap to the plate.
 * Air-equivalent BFD: 17.0778 + 3.20/1.51680 + 2.05 = 21.2375 mm (patent Bf 21.24).
 *
 * Aspheres: surfaces 3A, 4A, 10A, 11A, 17A, 18A, 22A, and 23A store the exact
 * Example 10 Table 30 odd/even A4-A10 polynomials. Patent KA=1 maps to project K=0.
 *
 * Semi-diameters: only ED values for surfaces 8 and 23 are patent-listed (diameters 18.11 and 27.73 mm).
 * Other SDs are conservative renderer estimates checked for edge thickness and cross-gap sag clearance.
 * Surfaces 1-4A and 24-25 were raised to pass the traced chief ray to the 44x33 corner that the patent's
 * 2ω = 110.0°/87.6°/74.6° reaches at every station; 3A and 4A stop at the 2-3A and 4A-5 gap-intrusion
 * limits (2026-09-24 field-coverage audit).
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-gf-20-35mm-f4-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON GF 20-35mm f/4 R WR",
  subtitle: "US 2022/0236544 A1 Example 10 - FUJIFILM / Nagami",

  catalog: {
    lensMounts: ["fujifilm-g"],
    imageFormat: "44x33",
    specs: [
      "14 elements / 10 groups",
      "f = 20.60-33.99 mm design; 20-35 mm marketed",
      "F/4 nominal; patent FNo. 4.08-4.11",
      "2ω = 110.0°-74.6°",
      "8 aspherical surfaces; 4 ED-class elements",
    ],
    elementCount: 14,
    groupCount: 10,
    focalLengthMm: { marketing: [20, 35], design: [20.6008, 33.9845] },
    fNumber: { marketing: 4, design: 4.11 },
    closeFocusM: { marketing: 0.35 },
  },

  source: {
    patentNumber: "US 2022/0236544 A1",
    example: { label: "Example 10", id: "10" },
    patentYear: 2022,
    authors: ["Ryosuke Nagami"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Negative Meniscus",
      nd: 1.95906,
      vd: 17.47,
      focalLengthMm: -45.76,
      glass: "S-NPH3 (OHARA; 959/175 optical match)",
      role: "High-index, high-dispersion front negative meniscus for the negative lead group.",
      dPgF: 0.0442,
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Neg. Meniscus (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      focalLengthMm: -48.71,
      glass: "MP/MC-BACD12 (HOYA precision-molding class; 583/595)",
      role: "Front-group molded asphere pair for distortion, astigmatism, and off-axis bundle control.",
      dPgF: -0.00323,
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Negative Meniscus ED",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: -35.76,
      glass: "N-PK52A / FCD1 / S-FPL51 class (497/816 ED)",
      role: "Low-dispersion member of the front cemented achromat.",
      cemented: "D1",
      dPgF: 0.03119,
    },
    {
      id: 4,
      name: "L14",
      label: "L14",
      type: "Positive Meniscus Dense Flint",
      nd: 1.84667,
      vd: 23.79,
      focalLengthMm: 37.46,
      glass: "S-TIH53-class dense flint (847/238; vendor uncertain)",
      role: "High-dispersion positive partner for the G1 ED cemented doublet.",
      cemented: "D1",
      dPgF: 0.01392,
    },
    {
      id: 5,
      name: "L21",
      label: "L21",
      type: "Plano-Convex Positive",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: 49.15,
      glass: "TAFD35 (HOYA; 911/353)",
      role: "First element of the two-element inner-focus group G2.",
      dPgF: -0.00227,
    },
    {
      id: 6,
      name: "L22",
      label: "L22",
      type: "Weak Neg. Meniscus (2x Asph)",
      nd: 1.68863,
      vd: 31.2,
      focalLengthMm: -355.86,
      glass: "E-FD8 (HOYA, 689312 code)",
      role: "Weak-power moving aspheric corrector in the focus group.",
      dPgF: 0.00977,
    },
    {
      id: 7,
      name: "L31",
      label: "L31",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: 27.87,
      glass: "N-FK5 / S-FSL5 class (487/704)",
      role: "Low-dispersion positive front member of the G3 cemented triplet, immediately after the stop.",
      cemented: "T1",
      dPgF: 0.00401,
    },
    {
      id: 8,
      name: "L32",
      label: "L32",
      type: "Biconcave Negative",
      nd: 1.757,
      vd: 47.71,
      focalLengthMm: -14.57,
      glass: "H-LaF6LA (CDGM catalog match; production glass unspecified)",
      role: "Central high-index negative member of the G3 triplet.",
      cemented: "T1",
      dPgF: -0.00789,
    },
    {
      id: 9,
      name: "L33",
      label: "L33",
      type: "Plano-Convex ED",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 39.08,
      glass: "N-PK52A / FCD1 / S-FPL51 class (497/816 ED)",
      role: "Rear low-dispersion positive member of the G3 triplet.",
      cemented: "T1",
      dPgF: 0.03234,
    },
    {
      id: 10,
      name: "L34",
      label: "L34",
      type: "Biconvex Positive ED (2x Asph)",
      nd: 1.49648,
      vd: 81.3,
      focalLengthMm: 30.16,
      glass: "MC-FCD1-M20 catalog equivalent (patent 496813; production supplier unspecified)",
      role: "Aspherical ED positive element for spherical aberration, field, and secondary-spectrum correction.",
      dPgF: 0.03038,
    },
    {
      id: 11,
      name: "L41",
      label: "L41",
      type: "Negative Meniscus Dense Flint",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -31.45,
      glass: "N-LASF46B / TAFD25 / S-LAH95 class (904/313)",
      role: "Negative high-index member of the rear negative cemented doublet.",
      cemented: "D2",
      dPgF: 0.00367,
    },
    {
      id: 12,
      name: "L42",
      label: "L42",
      type: "Positive Meniscus ED",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 51.98,
      glass: "N-PK52A / FCD1 / S-FPL51 class (497/816 ED)",
      role: "ED positive partner in the negative G4 doublet.",
      cemented: "D2",
      dPgF: 0.03234,
    },
    {
      id: 13,
      name: "L43",
      label: "L43",
      type: "Negative Meniscus (2x Asph)",
      nd: 1.6935,
      vd: 53.2,
      focalLengthMm: -79.43,
      glass: "MP/MC-LAC130 (HOYA precision-molding class; 694/532)",
      role: "Rear G4 aspheric field and chief-ray corrector.",
      dPgF: -0.00771,
    },
    {
      id: 14,
      name: "L51",
      label: "L51",
      type: "Positive Meniscus Dense Lanthanum Flint",
      nd: 1.8707,
      vd: 40.73,
      focalLengthMm: 62.3,
      glass: "TAFD32 / H-ZLaF64 class (871/407)",
      role: "Stationary final positive group for rear relay power and exit-pupil control.",
      dPgF: -0.00704,
    },
  ],

  // US 2022/0236544 A1, PDF p. 26. S2 ends at 17.8 mm. Its flat land reaches the 22.0 mm front rim.
  surfaces: [
    { label: "1", R: 42.2962, d: 1.4, sd: 22.0, medium: 1 },
    { label: "2", R: 21.1899, d: 6.3511, sd: 17.8, rimExtensionSd: 22.0 },
    {
      label: "3A",
      R: 61.1798,
      d: 2.29,
      sd: 17.4,
      medium: 2,
      asphere: {
        K: 0,
        A4: 4.1300441e-5,
        A6: -4.8681225e-8,
        A8: 1.7877787e-10,
        A10: 3.2566028e-13,
        A12: 0,
        A14: 0,
        A5: -2.4033683e-6,
        A7: 5.3290405e-9,
        A9: -1.7943006e-11,
      },
    },
    {
      label: "4A",
      R: 19.1309,
      d: 9.1788,
      sd: 14.3,
      asphere: {
        K: 0,
        A4: 3.0099143e-5,
        A6: -8.7456445e-8,
        A8: -9.8343487e-12,
        A10: -1.6366418e-12,
        A12: 0,
        A14: 0,
        A5: -1.6543125e-6,
        A7: 1.0604481e-9,
        A9: 3.5349032e-11,
      },
    },
    { label: "5", R: -56.2094, d: 1.21, sd: 14.5, medium: 3 },
    { label: "6", R: 26.1773, d: 4.79, sd: 14.0, medium: 4 },
    { label: "7", R: 137.3349, sd: 14.0 },
    { label: "8", R: 44.7695, d: 2.45, sd: 9.055, medium: 5 },
    { label: "9", R: "flat", d: 7.0374, sd: 8.8 },
    {
      label: "10A",
      R: -36.7101,
      d: 2.75,
      sd: 8.4,
      medium: 6,
      asphere: {
        K: 0,
        A4: 5.8666005e-5,
        A6: -2.0831316e-8,
        A8: -5.0650804e-9,
        A10: -1.0976748e-11,
        A12: 0,
        A14: 0,
        A5: -1.1082747e-7,
        A7: 3.2732275e-8,
        A9: 3.6587411e-10,
      },
    },
    {
      label: "11A",
      R: -44.4975,
      sd: 8.4,
      asphere: {
        K: 0,
        A4: 6.2126215e-5,
        A6: 6.8611949e-7,
        A8: 1.1559071e-8,
        A10: 1.5338197e-11,
        A12: 0,
        A14: 0,
        A5: -1.8583677e-6,
        A7: -1.0884906e-7,
        A9: -6.5016237e-10,
      },
    },
    { label: "STO", R: "flat", d: 1.2008 },
    { label: "13", R: 25.975, d: 6.98, sd: 8.8, medium: 7 },
    { label: "14", R: -25.975, d: 0.8, sd: 8.8, medium: 8 },
    { label: "15", R: 19.424, d: 3.85, sd: 8.8, medium: 9 },
    { label: "16", R: "flat", d: 1.4526, sd: 8.8 },
    {
      label: "17A",
      R: 39.3908,
      d: 6.8,
      sd: 10.5,
      medium: 10,
      asphere: {
        K: 0,
        A4: -9.5480325e-6,
        A6: -1.3625695e-7,
        A8: 8.2283721e-10,
        A10: 2.3243095e-12,
        A12: 0,
        A14: 0,
        A5: 8.5764274e-7,
        A7: 4.6449896e-9,
        A9: -8.4896133e-11,
      },
    },
    {
      label: "18A",
      R: -22.7697,
      sd: 10.5,
      asphere: {
        K: 0,
        A4: 5.143665e-6,
        A6: -5.7514914e-8,
        A8: 1.7360953e-10,
        A10: 8.0801659e-14,
        A12: 0,
        A14: 0,
        A5: 3.5383265e-7,
        A7: 1.6762465e-9,
        A9: -1.4084261e-11,
      },
    },
    { label: "19", R: 41.5939, d: 1.15, sd: 11.0, medium: 11 },
    { label: "20", R: 16.6618, d: 4.85, sd: 11.0, medium: 12 },
    { label: "21", R: 42.3986, d: 4.7645, sd: 11.0 },
    {
      label: "22A",
      R: -45.8664,
      d: 1.5,
      sd: 13.4,
      medium: 13,
      asphere: {
        K: 0,
        A4: -2.2230188e-5,
        A6: 6.2977636e-8,
        A8: -1.3231686e-9,
        A10: -4.3970839e-12,
        A12: 0,
        A14: 0,
        A5: -2.5662668e-6,
        A7: 1.5501381e-8,
        A9: 7.9174894e-11,
      },
    },
    {
      label: "23A",
      R: -277.6916,
      sd: 13.865,
      asphere: {
        K: 0,
        A4: -1.4798556e-6,
        A6: 1.9581443e-7,
        A8: -8.6203549e-10,
        A10: 2.4548978e-12,
        A12: 0,
        A14: 0,
        A5: -3.9669057e-6,
        A7: 1.5953243e-8,
        A9: -4.6746994e-11,
      },
    },
    { label: "24", R: -254.4443, d: 6.55, sd: 21.0, medium: 14 },
    { label: "25", R: -45.2499, d: 17.0778, sd: 21.8 },
  ],

  zoom: {
    // (moved from publishedStations) Source-tabulated focus rows differ by zoom station.
    stations: [
      { focalLengthMm: 20.6, closeFocusM: 0.319, label: "20.6 mm", published: true, publishedFocus: [1] },
      { focalLengthMm: 28.03, closeFocusM: 0.381, published: true },
      { focalLengthMm: 33.99, closeFocusM: 0.458, label: "34.0 mm", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  focus: {
    closeFocusM: 0.319,
    description:
      "Inner focus by entire G2 (L21-L22). Patent Table 29 gives beta=-0.1 focus spacings at wide and tele; middle close-focus spacing is interpolated for the viewer.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 181.93,
        distanceReference: "first-surface",
        sourceMagnification: "0.1",
        source: "US 2022/0236544 A1, Example 10 (PDF p. 53): prints “β = −0.1” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.09932.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 320.73,
        distanceReference: "first-surface",
        sourceMagnification: "0.1",
        source: "US 2022/0236544 A1, Example 10 (PDF p. 53): prints “β = −0.1” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.09881.",
      },
    ],
  },

  gaps: {
    "7": {
      label: "DD[7] G1-G2 / focus",
      values: [
        [17.46, 19.5],
        [7.85, 9.518222554144884],
        [2.54, 3.91],
      ],
    },
    "11A": {
      label: "DD[11] G2-G3 / focus",
      values: [
        [7.56, 5.52],
        [6.45, 4.781777445855116],
        [5.17, 3.8],
      ],
    },
    "18A": {
      label: "DD[18] G3-G4",
      values: [
        [7.45, 7.45],
        [11.97, 11.97],
        [16.41, 16.41],
      ],
    },
    "23A": {
      label: "DD[23] G4-G5",
      values: [
        [5.08, 5.08],
        [11.28, 11.28],
        [13.43, 13.43],
      ],
    },
  },

  aperture: {
    nominalFNumber: 4.11,
    fStops: [4.11, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 9,
    bladeRoundedness: 0.85,
  },

  /* ── Optical member PP (patent surfaces 26–27): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 3.2,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      dPgF: -0.00152,
      gapAfterMm: 2.05,
      source: "US 2022/0236544 A1, Example 10 Table 28 surfaces 26–27 (patent θgF 0.53430)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 -", fromSurface: "1", toSurface: "7" },
    { text: "G2 + FOCUS", fromSurface: "8", toSurface: "11A" },
    { text: "G3 +", fromSurface: "STO", toSurface: "18A" },
    { text: "G4 -", fromSurface: "19", toSurface: "23A" },
    { text: "G5 +", fromSurface: "24", toSurface: "25" },
  ],
  doublets: [
    { text: "D1", fromSurface: "5", toSurface: "7" },
    { text: "T1", fromSurface: "13", toSurface: "16" },
    { text: "D2", fromSurface: "19", toSurface: "21" },
  ],

  layout: { scFill: 0.72, yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
