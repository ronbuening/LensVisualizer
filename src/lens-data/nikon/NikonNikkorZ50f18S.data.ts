import type { LensDataV2Input } from "../../types/lensDataV2.js";

// =============================================================================
//  NIKKOR Z 50mm f/1.8 S — Patent WO2019/220618 A1, Example 9
//  Inventors: Saburo Masugi, Tomoyuki Sashima (Nikon Corporation)
//  Filed: 2018-05-18 | Published: 2019-11-21
//  Production association supported by: 12E/9G count, 2 asph + 2 ED match,
//  and computed MFD = 400.0 mm = Nikon published 0.4 m.
//  Rim cuts (2026-10-27): Fig. 17 draws flat lands at the rims of the concave
//  faces 11 (L16 rear), 14 (L21 front) and 23 (L33 front). 11 and 14 now reach
//  their partner faces' edges, 13.5 and 12.3 mm, with each cut at the old rim
//  (12.00 and 11.50 mm); 23 cuts at 17.12 mm. All clear the stated axial ray.
// =============================================================================

const LENS_DATA = {
  // §1 — Identity
  schema: 2,
  key: "nikkor-z-50f18s",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 50mm f/1.8 S",
  subtitle: "Patent WO2019/220618 A1 — Example 9",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["12 elements / 9 groups", "EFL 51.6 mm", "f/1.85", "2ω = 45.8°", "2 Asph · 2 ED", "MFD 0.4 m"],
    elementCount: 12,
    groupCount: 9,
    focalLengthMm: { marketing: 50, design: 51.6 },
    fNumber: { marketing: 1.8, design: 1.85 },
  },

  source: {
    patentNumber: "WO 2019/220618 A1",
    sdSource: "heuristic",
    example: { label: "Example 9", id: "9" },
    patentYear: 2019,
    authors: ["Saburo Masugi", "Tomoyuki Sashima"],
    assignees: ["Nikon Corporation"],
  },

  // §2 — Elements (front-to-rear, one per physical glass element)
  //
  // elemId mapping notes:
  //   Cemented doublets: junction surface carries the rear element's elemId.
  //   Composite L14: the 0.1 mm layer (surface 6A) has elemId 13;
  //     the glass body (surface 7) carries elemId 4. The layer is an additional
  //     modeled medium, not a thirteenth production lens. The aspherical coefficients
  //     are keyed to surface "6A". See analysis document for inferential basis
  //     of the composite aspherical identification.
  elements: [
    // ── G1: Front group (positive, fixed) ─────────────────────────
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.6727,
      vd: 32.2,
      focalLengthMm: -36.15,
      glass: "S-TIM25 class (dense flint; patent nd=1.67270, νd=32.2)",
      apd: false,
      role: "Front negative corrector. Unusual leading position enables coma correction across the field (patent ¶0054). Forms cemented doublet with L12.",
      cemented: "L11–L12",
    },

    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Pos. Meniscus (convex to obj.)",
      nd: 1.94595,
      vd: 18.0,
      focalLengthMm: 98.54,
      glass: "FDS18 (HOYA catalog equivalent, 946180; production supplier unspecified)",
      apd: false,
      role: "Achromatizing partner to L11. Highest refractive index in the system. The large nd difference at the cemented interface creates a powerfully correcting buried surface for chromatic aberration.",
      cemented: "L11–L12",
    },

    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Pos. Meniscus (concave to obj.)",
      nd: 1.72916,
      vd: 54.6,
      focalLengthMm: 82.18,
      glass: "S-LAL18 class (lanthanum crown)",
      apd: false,
      role: "Positive convergence element. Meniscus shape controls angle of incidence on subsequent surfaces, reducing higher-order spherical aberration.",
    },

    {
      id: 13,
      name: "L14a",
      label: "L14 aspherical layer",
      type: "Thin Aspherical Layer (inferred composite)",
      nd: 1.56093,
      vd: 36.6,
      glass: "Unmatched (patent thin-layer medium; polymer identity and supplier unspecified)",
      apd: false,
      role: "Table 9 surface 6: 0.100 mm layer carrying the outer asphere. Composite construction is inferred from the thin layer; the patent gives optical constants without naming a resin.",
      cemented: "L14 composite",
    },

    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Pos. Meniscus (composite substrate)",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: 54.12,
      glass: "S-LAH65V catalog equivalent (production supplier unspecified)",
      apd: false,
      role: "First aspherical element. Object-side aspherical surface (probable composite construction: 0.1 mm resin layer, nd = 1.561, νd = 36.6, on glass substrate). Targets spherical aberration and coma on the converging marginal beam before the stop.",
      cemented: "L14 composite",
    },

    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Biconvex Positive (ED)",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 41.42,
      glass: "J-PSKH1 (HIKARI coordinate-matched spectral proxy; production material unspecified)",
      apd: "inferred",
      apdNote: "APD inferred from the compatible J-PSKH1 catalog curve; the patent gives nd/vd but no partial dispersion for L15.",
      role: "Low-dispersion positive element and inferred ED candidate. Forms the chromatic-correcting doublet with L16 immediately before the aperture stop; APD behavior comes from the catalog proxy.",
      cemented: "L15–L16",
    },

    {
      id: 6,
      name: "L16",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.64769,
      vd: 33.7,
      focalLengthMm: -28.59,
      glass: "S-TIM22 class (dense flint; patent nd=1.64769, νd=33.7)",
      apd: false,
      role: "Achromatizing partner to L15. High-dispersion dense flint paired with ED glass to form the inner chromatic-correcting doublet before the stop.",
      cemented: "L15–L16",
    },

    // ── G2: Focusing group (positive, moves toward object) ───────
    {
      id: 7,
      name: "L21",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.64769,
      vd: 33.7,
      focalLengthMm: -35.31,
      glass: "S-TIM22 class (dense flint; patent nd=1.64769, νd=33.7)",
      apd: false,
      role: "Leading negative element of the focusing group. Patent ¶0024 notes this placement enables field curvature correction that tracks with focus position.",
    },

    {
      id: 8,
      name: "L22",
      label: "Element 8",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.77377,
      vd: 47.2,
      focalLengthMm: 32.84,
      glass: "774472 - lanthanum dense flint (M-TAF401 code match; patent nd=1.77377, vd=47.2)",
      apd: false,
      role: "Second aspherical element — double asphere (both surfaces). Primary monochromatic aberration corrector in the focusing group. Image-side surface carries ~75× more aspherical departure than object side. Manufacturing process is not established by this prescription.",
    },

    {
      id: 9,
      name: "L23",
      label: "Element 9",
      type: "Pos. Meniscus (concave to obj., ED)",
      nd: 1.49782,
      vd: 82.6,
      focalLengthMm: 65.37,
      glass: "J-FKH1 (HIKARI coordinate-matched spectral proxy; production material unspecified)",
      apd: "inferred",
      apdNote: "APD inferred from the compatible J-FKH1 catalog curve; the patent gives nd/vd but no partial dispersion for L23.",
      role: "Very-low-dispersion positive element and inferred ED candidate within the focusing group. Its source coordinate matches the J-FKH1 spectral proxy; production glass identity is unspecified. Thickest element in G2 (6.4 mm).",
    },

    // ── G3: Rear group (negative, fixed) ─────────────────────────
    {
      id: 10,
      name: "L31",
      label: "Element 10",
      type: "Pos. Meniscus (concave to obj.)",
      nd: 1.94595,
      vd: 18.0,
      focalLengthMm: 103.65,
      glass: "FDS18 (HOYA catalog equivalent, 946180; production supplier unspecified)",
      apd: false,
      role: "Positive element of the rear cemented doublet. Same ultra-high-index glass as L12, providing chromatic balance symmetrically across the system. Forms cemented pair with L32 for lateral color correction and field flattening.",
      cemented: "L31–L32",
    },

    {
      id: 11,
      name: "L32",
      label: "Element 11",
      type: "Neg. Meniscus (concave to obj.)",
      nd: 1.64769,
      vd: 33.7,
      focalLengthMm: -113.52,
      glass: "S-TIM22 class (dense flint; patent nd=1.64769, νd=33.7)",
      apd: false,
      role: "Negative partner in the rear cemented doublet. The buried surface between L31 and L32 provides fine chromatic tuning independent of monochromatic power.",
      cemented: "L31–L32",
    },

    {
      id: 12,
      name: "L33",
      label: "Element 12",
      type: "Concave-Plano Negative",
      nd: 1.64769,
      vd: 33.7,
      focalLengthMm: -77.52,
      glass: "S-TIM22 class (dense flint; patent nd=1.64769, νd=33.7)",
      apd: false,
      role: "Final optical element — field flattener. Plano rear surface simplifies manufacturing. Negative power counteracts Petzval curvature. Close proximity to sensor exploits Z-mount's short flange distance.",
    },
  ],

  // §3 — Surfaces (strict front-to-rear order)
  //
  //  Source surface 13 is a virtual plane per ¶0128; its 2.7 mm is merged into STO.
  //  The thin layer at surface 6A has explicit optical constants and is rendered
  //  as a bonded medium. The removable filter FL (surfaces 25–26) is modeled in
  //  `rearPlates` (traced, not drawn); surface 24's d is the physical 10.5 mm gap.
  //  Semi-diameters estimated from f/1.85 entrance pupil geometry (EP SD ≈ 14 mm)
  //  with 8–12% mechanical clearance.  Sized to ensure positive edge thickness
  //  and smooth SD progression across cemented doublets.
  //  Surfaces 9–11 (L15–L16 doublet) and 14–15 (L21) carry reduced SDs relative
  //  to their mechanical clear aperture: at close focus, G2 travels 7.9 mm toward
  //  the object and the STO→G2 gap shrinks from 13.02 mm to 5.109 mm, so the
  //  strongly-curved rear surface of L16 (R = 21 mm) physically encroaches on
  //  L21's front surface.  The reduced SDs prevent glass interpenetration and
  //  visible diagram overlap at close-focus distances (issue #290). Surfaces 11
  //  and 14 now draw the full element edges; their rim cuts end the caps at
  //  12.0023 and 11.5032 mm, just outside the reduced 12.0 and 11.5 mm radii,
  //  where the traced beams reach 11.4807 and 11.37 mm.
  // (moved from asph) §4 — Aspherical coefficients
  //  Patent aspheric equation (¶0061):
  //    X(y) = (y²/R) / [1 + √(1 − κ·y²/R²)] + A4·y⁴ + A6·y⁶ + A8·y⁸ + A10·y¹⁰
  //  Patent lists κ = 1.0 but uses convention where κ represents (1+K); standard K = 0.
  //  Coefficients through A10 only (A12 = A14 = 0).
  surfaces: [
    // ── G1 ────────────────────────────────────────────────────────
    //                  label       R              d       nd       elemId   sd
    { label: "1", R: -48.06457, d: 2.0, sd: 19.5, medium: 1 }, // L11 front
    { label: "2", R: 50.03333, d: 2.861, sd: 19.5, medium: 2 }, // L12 front (junction)
    { label: "3", R: 105.0, d: 2.805, sd: 19.5 }, // L12 rear → air
    { label: "4", R: -226.31231, d: 6.827, sd: 18.9, medium: 3 }, // L13 front
    // L13 rear. The ray fans suggest a smaller useful opening. Table 9 gives no clear radius.
    { label: "5", R: -47.98013, d: 0.644, sd: 19.0, clearSd: 16 },
    {
      label: "6A",
      R: 36.6491,
      d: 0.1,
      sd: 18.5,
      medium: 13,
      asphere: {
        K: 0,
        A4: -4.74106e-7,
        A6: -3.40824e-10,
        A8: 2.15394e-12,
        A10: -1.54492e-15,
      },
    }, // L14 resin layer (asph)
    { label: "7", R: 36.85687, d: 5.622, sd: 18.5, medium: 4 }, // L14 glass front
    { label: "8", R: 217.9278, d: 0.2, sd: 18.5 }, // L14 rear → air
    { label: "9", R: 28.49361, d: 7.332, sd: 16.0, medium: 5 }, // L15 front (ED)
    { label: "10", R: -161.37986, d: 1.5, sd: 13.5, medium: 6 }, // L16 front (junction)
    { label: "11", R: 20.99038, d: 5.164, sd: 13.5, rimCutDepthMm: 3.77 }, // L16 rear → air

    // ── Aperture stop ─────────────────────────────────────────────
    { label: "STO", R: "flat" }, // stop (D12, variable)

    // ── G2 (focusing group) ───────────────────────────────────────
    { label: "14", R: -23.41799, d: 1.1, sd: 12.3, rimCutDepthMm: 3.02, medium: 7 }, // L21 front
    { label: "15", R: 998.77224, d: 0.2, sd: 12.3 }, // L21 rear → air
    {
      label: "16A",
      R: 85.12299,
      d: 5.0,
      sd: 14.5,
      medium: 8,
      asphere: {
        K: 0,
        A4: -1.95205e-7,
        A6: 1.94342e-8,
        A8: -8.61846e-11,
        A10: -2.07763e-13,
      },
    }, // L22 front (asph)
    {
      label: "17A",
      R: -35.29338,
      d: 2.485,
      sd: 14.5,
      asphere: {
        K: 0,
        A4: 1.47643e-5,
        A6: 2.08671e-8,
        A8: 8.44852e-11,
        A10: -6.9321e-13,
      },
    }, // L22 rear (asph) → air
    { label: "18", R: -73.80381, d: 6.4, sd: 17.0, medium: 9 }, // L23 front (inferred ED)
    { label: "19", R: -23.23519, sd: 17.0 }, // L23 rear → air (D19, var)

    // ── G3 ────────────────────────────────────────────────────────
    { label: "20", R: -177.7544, d: 2.927, sd: 18.0, medium: 10 }, // L31 front
    { label: "21", R: -63.69645, d: 1.9, sd: 18.0, medium: 11 }, // L32 front (junction)
    { label: "22", R: -482.01125, d: 2.887, sd: 16.7 }, // L32 rear → air
    { label: "23", R: -50.20764, d: 1.9, sd: 18.0, rimCutDepthMm: 3.01, medium: 12 }, // L33 front
    { label: "24", R: "flat", d: 10.5, sd: 18.0 }, // L33 rear → air (gap to FL)
  ],

  // §8 — Focus configuration
  focus: {
    closeFocusM: 0.4,
    description:
      "Patent inner focus: G2 translates 7.911 mm toward the object; G1, stop and G3 stay fixed. Source close distance is 0.4 m object-to-image (307.67 mm to the first surface plus the 92.330 mm physical track including filter FL).",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 307.67,
        distanceReference: "first-surface",
        source:
          "WO 2019/220618 A1, Example 9, Table 9 variable-spacing data, near column, PDF p. 52 (printed p. 50): D0 = 307.67 mm; G2→G3 [19]=14.267, STO→G2 [STO]=5.109 mm. First-surface distance reference identified by the conjugate audit; the patent does not explicitly define the reference.",
      },
    ],
  },

  // (moved from var) §5 — Variable air spacings [d_infinity, d_close_focus]
  //  G2 travels 7.911 mm toward object: D_STO shrinks, D19 expands.
  //  D26 is constant at 1.000 mm (patent lists as variable but values are identical);
  //  it is the FL plate's `gapAfterMm`.
  // (moved from varLabels) §6 — Variable spacing labels (readout order)
  gaps: { STO: { label: "STO→G2", values: [[13.02, 5.109]] }, "19": { label: "G2→G3", values: [[6.356, 14.267]] } },

  // §9 — Aperture configuration
  aperture: { nominalFNumber: 1.85, fStops: [1.85, 2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Filter FL (patent surfaces 25–26): traced, not drawn ──
   *  Air-equivalent BF = 10.5 + 1.6/1.5168 + 1.0 = 12.5549 mm (Table 9 BFa 12.554). */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 64.1,
      glass: "J-BK7A",
      gapAfterMm: 1.0,
      source: "WO 2019/220618 A1, Example 9 Table 9 surfaces 25–26 (D26 = 1.000 at both focus states)",
      identity: {
        role: "opticalFilter",
        owner: "unknown",
        basis: "stated",
        evidence:
          "The patent disposes an optical filter FL that can be inserted and removed, and names neutral, color, polarizing, ND and infrared-cut filters as examples (¶0127). It does not say whether FL sits in the lens or the camera, and it lists no sensor glass.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note:
      "FL is a removable filter in the source, although its 1.6 mm and its place match the camera plate of other Nikon Z patents. Until that is settled it is neither replaced nor joined by a second stack.",
  },

  // §7 — Group and doublet annotations
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "11" },
    { text: "G2 (+)", fromSurface: "14", toSurface: "19" },
    { text: "G3 (−)", fromSurface: "20", toSurface: "24" },
  ],
  doublets: [
    { text: "L11–L12", fromSurface: "1", toSurface: "3" },
    { text: "L15–L16", fromSurface: "9", toSurface: "11" },
    { text: "L31–L32", fromSurface: "20", toSurface: "22" },
  ],

  // §10 — Layout tuning (overrides defaults)
  layout: { scFill: 0.52, yScFill: 0.32 },
} satisfies LensDataV2Input;

export default LENS_DATA;
