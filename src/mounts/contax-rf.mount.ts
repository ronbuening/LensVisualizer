/**
 * Contax rangefinder mount SVG specification.
 *
 * The Zeiss Ikon Contax mount (1932) is two bayonets on one axis. The inner bayonet sits in the rotating
 * focusing helicoid of the body and takes the 5 cm lenses, which have no helicoid of their own. The outer
 * bayonet is three lugs on the fixed ring around it and takes every other focal length; those lenses carry
 * their own helicoid and turn the body helicoid through a rear sleeve so the rangefinder still couples.
 *
 * Profiles: the base holds the throat, the two front rings and the registers. `contax-rf/inner-bayonet`
 * adds the three lip segments (claws) of the helicoid bore, the spring catch and the 5 cm lens's lugs.
 * `contax-rf/outer-bayonet` adds the three body lugs, the lens hooks, the lens's side catch and the
 * prongs of its rear sleeve, and is the profile the MVP figure renders. Every body carries both
 * bayonets; the split is by which one a lens uses.
 *
 * Evidence: registers and the two bayonet diameters are published figures [crf-1, crf-3, crf-8].
 * Mounting direction, the red-dot indices, the catches and the 90 deg turn of the outer bayonet are
 * stated in the Zeiss Ikon instruction books [crf-m1, crf-m2]. The two-bayonet arrangement is in
 * US1973213A [crf-p1], which gives no dimensions. Body angles are scaled off one square-on photograph
 * of a Kiev body, the Soviet continuation of the pre-war Contax mount [crf-4], and the outer lugs are
 * confirmed within 5 deg by a second Kiev photograph [crf-7]. Lens-side angles are scaled off two
 * annotated lens-rear photographs of Soviet Contax-mount lenses [crf-5, crf-6]. Everything angular is
 * `photo_scaled`, good to about 3 to 5 deg. See openQuestions.
 */

import type {
  CameraSideFeature,
  LensSideFeature,
  MechanicalCoupling,
  MountProfileId,
  MountSpecInput,
} from "../types/mount.js";
import { dirV, naV, unknownV, v } from "../optics/mount/authoring.js";

const BASE: MountProfileId = "contax-rf/base";
const INNER: MountProfileId = "contax-rf/inner-bayonet";
const OUTER: MountProfileId = "contax-rf/outer-bayonet";

const W = ["crf-1"]; // Wikipedia register table
const STANDIN = ["crf-2"]; // earlier label-only estimate, kept only where nothing better exists
const R = ["crf-3"]; // Russian Wikipedia article (cites Sovetskoe Foto 1981 no. 4)
const HB = ["crf-8"]; // Soviet amateur photographer's handbook, 1985, register table
const P = ["crf-4"]; // Wikimedia Commons photograph of a Kiev body, camera-front view
const P2 = ["crf-4", "crf-7"]; // the same angle confirmed on JAPB's Kiev 4M photograph
const PR = ["crf-4", "crf-3"]; // radius scaled off the photograph against the published 49 mm
const L8 = ["crf-5", "crf-4"]; // JAPB Jupiter-8M lens rear, clocked by its pin at the body catch
const L9 = ["crf-6"]; // JAPB Jupiter-9 lens rear, clocked by the caption's "upside at 6 o'clock"
const M1 = ["crf-m1"]; // Contax II instruction book
const M = ["crf-m1", "crf-m2"]; // Contax II and IIa instruction books
const PAT = ["crf-p1"]; // US1973213A, arrangement only

/** Lip segment (claw) of the inner bayonet, in the rotating helicoid ring, drawn with focus locked at infinity. */
function innerClaw(index: number, startDeg: number, endDeg: number, centerDeg: number): CameraSideFeature {
  return {
    featureId: `body-slot-${index}`,
    featureType: "bayonet_receiving_slot",
    profileId: INNER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", P),
    startAngleDeg: v(startDeg, "photo_scaled", P),
    endAngleDeg: v(endDeg, "photo_scaled", P),
    innerRadiusMm: v(17.2, "photo_scaled", PR),
    outerRadiusMm: v(18, "secondary", R),
    depthMm: unknownV(P),
    matesWith: `lens-lug-${index}`,
    shapeNotes:
      "lip segment (claw) of the helicoid bore that a 5 cm lens's lug turns in behind. The three open entry gaps between the segments (289 to 0, 62 to 107 and 182 to 232 deg; 71, 45 and 50 deg wide) are unequal, so the lens goes in one way only. Gap edges read off the Kiev photograph with the shadows lifted, good to about 3 deg; the claws are the metal between them. The ring turns with focusing; angles are for the infinity lock, where lenses are changed.",
  };
}

/** Lug of the 5 cm lens, drawn where it sits on a mounted, locked lens. */
function innerLug(index: number, startDeg: number, endDeg: number, centerDeg: number): LensSideFeature {
  return {
    featureId: `lens-lug-${index}`,
    featureType: "bayonet_lug",
    profileId: INNER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", L8),
    startAngleDeg: v(startDeg, "photo_scaled", L8),
    endAngleDeg: v(endDeg, "photo_scaled", L8),
    innerRadiusMm: v(17.2, "photo_scaled", PR),
    outerRadiusMm: v(18, "secondary", R),
    thicknessMm: unknownV(["crf-5"]),
    matesWith: `body-slot-${index}`,
    shapeNotes:
      "lug on the rear barrel of a 5 cm lens, drawn on a mounted, locked lens behind the claw of the same number. Ends read off JAPB's outline on a lens-rear photograph of a Jupiter-8M, mirrored to the camera-front frame and clocked by putting the lens's lock pin at the body catch (24.5 deg); good to about 4 deg. The three lugs are 36, 36 and 54 deg long. Clocked instead with the pin at the 71 deg red dot, where the lens goes in, each lug lies within 4 deg of the centre of the entry gap it passes, which cross-checks the body photograph. Radii are copied from the body lip.",
  };
}

/** Fixed lug of the outer bayonet on the body. */
function outerLug(index: number, startDeg: number, endDeg: number, centerDeg: number): CameraSideFeature {
  return {
    featureId: `body-outer-lug-${index}`,
    featureType: "outer_bayonet_lug",
    profileId: OUTER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", P2),
    startAngleDeg: v(startDeg, "photo_scaled", P2),
    endAngleDeg: v(endDeg, "photo_scaled", P2),
    innerRadiusMm: v(22.9, "photo_scaled", PR),
    outerRadiusMm: v(24.5, "secondary", R),
    depthMm: unknownV(P),
    matesWith: `lens-outer-hook-${index}`,
    shapeNotes:
      "outward lug on the fixed ring, set back behind the depth-of-field scale. Ends read off the Kiev photograph, good to about 3 deg; JAPB's Kiev 4M photograph gives the same three lugs within 5 deg (330 to 32, 108 to 144 and 217 to 253 deg). Outer radius is half the published 49 mm outer-bayonet diameter; the root radius is scaled off the photograph against it.",
  };
}

/** Inward hook of an outer-bayonet lens, drawn where it sits on a mounted, locked lens. */
function outerHook(index: number, startDeg: number, endDeg: number, centerDeg: number): LensSideFeature {
  return {
    featureId: `lens-outer-hook-${index}`,
    featureType: "outer_bayonet_hook",
    profileId: OUTER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", L9),
    startAngleDeg: v(startDeg, "photo_scaled", L9),
    endAngleDeg: v(endDeg, "photo_scaled", L9),
    innerRadiusMm: v(22.9, "photo_scaled", PR),
    outerRadiusMm: v(24.5, "secondary", R),
    thicknessMm: unknownV(L9),
    matesWith: `body-outer-lug-${index}`,
    shapeNotes:
      "inward hook of the lens's bayonet ring, drawn on a mounted, locked lens over the body lug of the same number. Ends read off the inward steps of JAPB's outline on a lens-rear photograph of a Jupiter-9 85 mm f/2, turned 180 deg so the lens's top is up as the caption states, then mirrored; good to about 5 deg. The hooks are 75.5, 65 and 74 deg long and the openings between them (34 to 76.5, 141.5 to 184 and 258 to 318.5 deg) pass the body lugs. Radii are copied from the body lug.",
  };
}

/** Prong of an outer-bayonet lens's rear sleeve, which turns the body helicoid for rangefinder coupling. */
function sleeveProng(index: number, centerDeg: number, arc: string): MechanicalCoupling {
  return {
    featureId: `rangefinder-coupling-prong-${index}`,
    side: "lens",
    profileId: OUTER,
    centerAngleDeg: v(centerDeg, "photo_scaled", L9),
    radiusMm: v(18, "secondary", R),
    sizeOrTravel: `prong at the end of the lens's rear sleeve, ${arc}`,
    function:
      "turning the lens's own focusing ring turns the body helicoid through these prongs, and with it the rangefinder cam; a cam inside the lens matches its focal length to the body's 5 cm movement",
    compatibilityNotes:
      "one of the three prongs of the inner tube (JAPB callout 8, the sleeve 36 of US1973213A) on the Jupiter-9 lens-rear photograph, read like the hooks; each lies within 4 deg of the centre of an entry gap of the inner bayonet at infinity, which supports the caption's clocking. Marker at the bore radius",
  };
}

const CONTAX_RF_MOUNT = {
  mountId: "contax-rf",
  displayLabel: "Contax RF",
  projectNote:
    "Contax rangefinder double bayonet: an inner bayonet in the body's focusing helicoid for 5 cm lenses and a fixed outer bayonet for all other focal lengths.",
  researchStatus: "partial",
  mvpStatus: "renderable",
  mechanism: "hybrid",
  lockType: "sprung_detent",

  mvp: {
    requiredViews: ["camera_side_front_view", "lens_side_rear_view", "axial_register_schematic"],
    requirementLevels: {
      mvpRequired: ["flange_focal_distance_mm", "nominal_throat_diameter_mm", "camera_mount_outer_diameter_mm"],
      conditionalCoreRequired: ["bayonet_lugs", "lock_pin", "index_mark"],
      variantRequired: ["inner_bayonet_slots", "outer_bayonet_lugs", "rangefinder_coupling"],
      mvpOptional: ["mount_screws"],
      referenceGrade: ["lens_side_lug_widths", "lug_axial_position", "helical_coupling_geometry"],
    },
    profileModel: {
      baseProfileId: BASE,
      selectedMvpProfileId: OUTER,
      variantStrategy: "variant_profiles_defined",
      variantProfiles: [
        {
          profileId: BASE,
          profileType: "base",
          appliesTo: "Zeiss Ikon Contax I, II, III, IIa and IIIa bodies and the Kiev copies of the pre-war mount",
          adds: [
            "bore of the focusing helicoid (inner bayonet diameter)",
            "rotating helicoid ring with the distance scale",
            "fixed outer ring with the depth-of-field scale",
            "34.85 mm register at the outer bayonet seat and 31.85 mm at the inner seat",
          ],
          removes: ["electrical contacts", "SLR mirror clearance"],
          changes: [],
          cameraSideOverlayLayers: [],
          lensSideOverlayLayers: [],
          status: "partial",
          sourceRefs: [...W, ...R, ...HB, ...P, ...PAT],
        },
        {
          profileId: INNER,
          profileType: "variant",
          appliesTo: "5 cm (2 inch) lenses, which have no helicoid and focus with the body's",
          adds: [
            "three unequal lip segments (claws) in the helicoid bore, with entry gaps between them",
            "spring catch on the helicoid ring that holds the lens's red-dot projection",
            "red-dot mounting index on the catch spring",
            "three unequal lugs on the lens's rear barrel",
          ],
          removes: ["outer bayonet lugs and hooks (present on the body but not used by these lenses)"],
          changes: [
            "lens turns anti-clockwise, seen from the front, to lock; about 47 deg from the red dot to the catch on the Kiev photograph, against 90 deg for the outer bayonet",
          ],
          cameraSideOverlayLayers: [],
          lensSideOverlayLayers: [],
          status: "partial",
          sourceRefs: [...R, ...P, "crf-5", ...M, ...PAT],
        },
        {
          profileId: OUTER,
          profileType: "variant",
          appliesTo: "all lenses other than 5 cm, which carry their own focusing helicoid",
          adds: [
            "three fixed outward lugs on the outer ring",
            "three inward hooks in the lens skirt",
            "side catch on the lens",
            "red-dot mounting index on the front plate",
            "rear sleeve of the lens whose three prongs turn the body helicoid for rangefinder coupling",
          ],
          removes: ["inner bayonet as a lens seat (the sleeve prongs still engage its entry gaps)"],
          changes: [
            "lens turns 90 deg anti-clockwise, seen from the front, to a stop; a catch on the lens then snaps in",
          ],
          cameraSideOverlayLayers: ["camera-side-variant-mechanical"],
          lensSideOverlayLayers: ["lens-side-variant-mechanical"],
          status: "partial",
          sourceRefs: [...R, ...P, "crf-6", "crf-7", ...M, ...PAT, ...STANDIN],
        },
      ],
    },
  },

  coreDimensions: {
    flangeFocalDistanceMm: v(34.85, "secondary", [...W, ...R, ...HB]),
    nominalThroatDiameterMm: v(36, "secondary", R),
    effectiveClearApertureMm: v(34.4, "photo_scaled", PR),
    cameraMountOuterDiameterMm: v(49, "secondary", R),
    lensMountOuterDiameterMm: v(50, "photo_scaled", STANDIN),
    contactCount: naV(),
  },

  // Lock geometry is that of the selected outer-bayonet profile; the inner bayonet's shorter turn is
  // recorded on its profile row and in openQuestions.
  lockGeometry: {
    insertionAngleDeg: v(69, "photo_scaled", P),
    lockAngleDeg: v(339, "photo_scaled", [...P, ...M1]),
    lockRotationDeg: v(90, "official", M1),
    lockRotationDirection: dirV("counterclockwise", "official", M),
  },

  cameraSideFeatures: [
    {
      featureId: "body-throat",
      featureType: "body_throat",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "secondary", R),
      startAngleDeg: v(0, "secondary", R),
      endAngleDeg: v(360, "secondary", R),
      innerRadiusMm: v(0, "secondary", R),
      outerRadiusMm: v(18, "secondary", R),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "bore of the body's focusing helicoid at the inner bayonet; the source gives 36 mm as the outer diameter of the inner bayonet",
    },
    {
      featureId: "body-helicoid-ring",
      featureType: "mount_ring",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", P),
      startAngleDeg: v(0, "photo_scaled", P),
      endAngleDeg: v(360, "photo_scaled", P),
      innerRadiusMm: v(18, "secondary", R),
      outerRadiusMm: v(21.6, "photo_scaled", PR),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "front face of the rotating helicoid, engraved with the distance scale; it carries the inner bayonet and turns with focusing. Outer edge scaled off the Kiev photograph.",
    },
    {
      featureId: "body-mount-ring",
      featureType: "mount_ring",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", P),
      startAngleDeg: v(0, "photo_scaled", P),
      endAngleDeg: v(360, "photo_scaled", P),
      innerRadiusMm: v(21.6, "photo_scaled", PR),
      outerRadiusMm: v(22.9, "photo_scaled", PR),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "fixed ring around the helicoid, engraved with the depth-of-field scale and the focusing index at 12 o'clock; the outer bayonet lugs stand out from behind it. Radii scaled off the Kiev photograph.",
    },
    innerClaw(1, 0, 62, 31),
    innerClaw(2, 107, 182, 144.5),
    innerClaw(3, 232, 289, 260.5),
    outerLug(1, 331, 27, 359),
    outerLug(2, 109, 144, 126.5),
    outerLug(3, 217, 252, 234.5),
    {
      featureId: "body-index-mark",
      featureType: "index_mark",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(71, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: v(20.3, "photo_scaled", PR),
      depthMm: naV(),
      matesWith: "lens-index-mark",
      shapeNotes:
        "red dot the lens's red dot is set against before the lens is pushed in; on the Kiev photograph it sits on the catch spring. The instruction books state the red dots, not their angle.",
    },
    {
      featureId: "body-outer-index-mark",
      featureType: "index_mark",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(69, "photo_scaled", P2),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: v(25.7, "photo_scaled", PR),
      depthMm: naV(),
      matesWith: "lens-outer-index-mark",
      shapeNotes:
        "red dot on the front plate beside the mount, used for lenses whose flange covers the helicoid ring. Angle and radius scaled off the Kiev photograph; the same dot reads about 70 deg on JAPB's Kiev 4M photograph.",
    },
    {
      featureId: "body-lock-pin",
      featureType: "lock_pin",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(24.5, "photo_scaled", P),
      startAngleDeg: v(19, "photo_scaled", P),
      endAngleDeg: v(30, "photo_scaled", P),
      innerRadiusMm: v(18.7, "photo_scaled", PR),
      outerRadiusMm: v(20.3, "photo_scaled", PR),
      depthMm: unknownV(P),
      matesWith: "lens-lock-notch",
      shapeNotes:
        "spring catch: a flat spring screwed to the helicoid ring, free end near 12 deg, over a recess from about 19 to 30 deg where the lens's projection is held. Pressing the spring frees the lens. Position scaled off the Kiev photograph.",
    },
  ],

  lensSideFeatures: [
    {
      featureId: "lens-throat",
      featureType: "lens_throat",
      profileId: INNER,
      count: 1,
      centerAngleDeg: unknownV(M),
      startAngleDeg: unknownV(M),
      endAngleDeg: unknownV(M),
      innerRadiusMm: unknownV(M),
      outerRadiusMm: unknownV(M),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes:
        "rear barrel of a 5 cm lens, which slides into the helicoid bore; its diameter and rear opening are not sourced, so it is drawn as a placeholder at the bore",
    },
    innerLug(1, 24, 60, 42),
    innerLug(2, 143, 179, 161),
    innerLug(3, 254, 308.5, 281),
    {
      featureId: "lens-index-mark",
      featureType: "index_mark",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(71, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: v(20.3, "photo_scaled", PR),
      thicknessMm: naV(),
      matesWith: "body-index-mark",
      shapeNotes:
        "red dot on the projection of the lens barrel; stored at the body's red dot, where the lens goes in. The same projection ends up in the spring catch.",
    },
    {
      featureId: "lens-lock-notch",
      featureType: "lock_notch",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(24.5, "photo_scaled", P),
      startAngleDeg: v(19, "photo_scaled", L8),
      endAngleDeg: v(30.5, "photo_scaled", L8),
      innerRadiusMm: v(18.7, "photo_scaled", PR),
      outerRadiusMm: v(20.3, "photo_scaled", PR),
      thicknessMm: unknownV(P),
      matesWith: "body-lock-pin",
      shapeNotes:
        "the red-dot projection on the lens barrel that the spring catch holds (JAPB's lock pin, callout 5); stored at the catch. It is 11.5 deg wide on the Jupiter-8M rear, which matches the 19 to 30 deg recess under the body catch. Radii copied from the body recess.",
    },
    {
      featureId: "lens-outer-throat",
      featureType: "lens_throat",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: unknownV(PAT),
      startAngleDeg: unknownV(PAT),
      endAngleDeg: unknownV(PAT),
      innerRadiusMm: unknownV(PAT),
      outerRadiusMm: unknownV(PAT),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes:
        "rear sleeve of the lens (part 36 in the patent) that enters the helicoid bore; the patent shows it without dimensions, so it is drawn as a placeholder at the bore",
    },
    {
      featureId: "lens-mount-ring",
      featureType: "lens_mount_ring",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", STANDIN),
      startAngleDeg: v(0, "photo_scaled", STANDIN),
      endAngleDeg: v(360, "photo_scaled", STANDIN),
      innerRadiusMm: v(22.9, "photo_scaled", PR),
      outerRadiusMm: v(25, "photo_scaled", STANDIN),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes:
        "skirt of the lens that fits over the body's outer ring. Inner radius copied from the ring it seats on; the 50 mm outer diameter is the earlier stand-in.",
    },
    outerHook(1, 318.5, 34, 356),
    outerHook(2, 76.5, 141.5, 109),
    outerHook(3, 184, 258, 221),
    {
      featureId: "lens-outer-catch",
      featureType: "lens_release_button",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(96, "photo_scaled", L9),
      startAngleDeg: unknownV(L9),
      endAngleDeg: unknownV(L9),
      innerRadiusMm: v(25.5, "photo_scaled", L9),
      outerRadiusMm: v(28.5, "photo_scaled", L9),
      thicknessMm: unknownV(L9),
      matesWith: "",
      shapeNotes:
        "side catch on the lens (JAPB callout 7): lifted with the thumb to free the lens and snapping in when it locks. Read off the Jupiter-9 lens-rear photograph like the hooks, about 84 to 108 deg, good to about 5 deg; drawn as a marker at its centre and outer end; JAPB's oblique photograph of a Jupiter-9 mounted on a Kiev 4M also shows it on the right of the lens. Radii scaled off the photograph by taking the hook openings as just clearing the 49 mm body lugs, good to about 1 mm. The body feature it engages is not sourced.",
    },
    {
      featureId: "lens-outer-index-mark",
      featureType: "index_mark",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(69, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: unknownV(P),
      thicknessMm: naV(),
      matesWith: "body-outer-index-mark",
      shapeNotes:
        "red dot on the lens, stored at the front-plate dot it is set against; where on the barrel it sits is not sourced",
    },
  ],

  axialStack: [
    {
      planeId: "flange_datum",
      zPositionMm: v(0, "secondary", R),
      thicknessMm: v(0, "secondary", R),
      diameterMm: v(49, "secondary", R),
    },
    {
      planeId: "inner_bayonet_seat",
      zPositionMm: v(-3, "secondary", [...R, ...HB]),
      thicknessMm: v(0, "secondary", R),
      diameterMm: v(36, "secondary", R),
    },
    {
      planeId: "bayonet_lug_engagement",
      zPositionMm: v(1.2, "photo_scaled", STANDIN),
      thicknessMm: v(1.8, "photo_scaled", STANDIN),
      diameterMm: v(47, "photo_scaled", STANDIN),
    },
    {
      planeId: "sensor_film_plane",
      zPositionMm: v(-34.85, "secondary", [...W, ...R, ...HB]),
      thicknessMm: v(0, "secondary", W),
      diameterMm: v(43.3, "secondary", W),
    },
  ],

  contacts: [],

  mechanicalCouplings: [
    sleeveProng(1, 328, "about 72 deg of arc (292 to 4 deg)"),
    sleeveProng(2, 89, "about 32 deg of arc (73 to 104.5 deg)"),
    sleeveProng(3, 209, "about 32 deg of arc (193 to 224.5 deg)"),
  ],

  screwsGasketsBaffles: [],

  svgLayers: {
    mvpRequired: ["datum-axis", "camera-side-metal", "lens-side-metal", "axial-section", "uncertainty"],
    conditionalCoreRequired: ["clear-aperture", "camera-side-core-interface", "lens-side-core-interface"],
    variantRequired: ["camera-side-variant-mechanical", "lens-side-variant-mechanical"],
  },

  sourceRefs: [
    {
      ref: "crf-1",
      sourceType: "secondary",
      citation: "“Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03.",
      liveUrl: "https://en.wikipedia.org/wiki/Flange_focal_distance",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397",
      archiveDate: "2026-12-03",
      appliesTo: "Contax RF-mount row: 34.85 mm register",
      confidence: "medium",
    },
    {
      ref: "crf-2",
      sourceType: "secondary",
      citation: "Contax rangefinder mount visual references. Accessed 2026-06-06.",
      liveUrl: "camera-wiki / rangefinder mount references",
      archiveUrl: "unknown",
      archiveDate: "unknown",
      appliesTo:
        "stand-in values only: 50 mm lens flange diameter and the lug engagement plane in the axial view. The 32 deg lens lug and hook width it once supplied is replaced by [crf-5] and [crf-6]",
      confidence: "low",
    },
    {
      ref: "crf-3",
      sourceType: "secondary",
      citation:
        "“Байонет Contax RF,” Russian Wikipedia, revision of 2025-07-16; its dimensions cite V. Gutskin, “Kreplenie smennykh ob’ektivov,” Sovetskoe Foto, 1981, no. 4, p. 42. Accessed 2026-11-21.",
      liveUrl: "https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF",
      archiveUrl:
        "https://ru.wikipedia.org/w/index.php?title=%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF&oldid=146423487",
      archiveDate: "2026-11-21",
      appliesTo:
        "34.85 mm register of the outer bayonet and 31.85 mm of the inner; 49 mm and 36 mm outer diameters of the outer and inner bayonets; three lugs on each; the inner bayonet turning with the helicoid",
      confidence: "medium",
    },
    {
      ref: "crf-4",
      sourceType: "field_photo",
      citation:
        "Runner1616, “Kiev-Contax mount.jpg,” Wikimedia Commons, 2018-12-23, CC BY-SA 4.0 (captioned “Contax pre-war rangefinder lens mount”). Accessed 2026-11-21.",
      liveUrl: "https://commons.wikimedia.org/wiki/File:Kiev-Contax_mount.jpg",
      archiveUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Kiev-Contax_mount.jpg",
      archiveDate: "2026-11-21",
      appliesTo:
        "camera-front view, nearly square-on, of a Kiev body with no lens and focus locked at infinity; angles were read directly in the camera-front frame, with no mirroring: outer lug ends, the edges of the inner-bayonet entry gaps (the claws are the lip between them), spring catch and red dots. Radii are scaled against the 49 mm outer bayonet. A Kiev stands in for a Zeiss Ikon body here.",
      confidence: "medium",
    },
    {
      ref: "crf-5",
      sourceType: "field_photo",
      citation:
        "“Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “CKinnermount.jpg,” captioned “Jupiter-8M 53 mm f/2 (Contax / Kiev mount).” Accessed 2026-12-03.",
      liveUrl: "https://japb.net/theory/lensmounts/contax-kiev/",
      archiveUrl: "https://japb.net/wp-content/uploads/2022/03/CKinnermount.jpg",
      archiveDate: "2026-12-03",
      appliesTo:
        "lens-rear view of an inner-bayonet lens, square-on, with JAPB's outlines around the three lugs (callout 4) and the lock pin (callout 5). Angles were measured on the outlines about a circle fitted to them, mirrored with theta_front = (360 - theta_rear) mod 360 and clocked by putting the pin at the body catch (24.5 deg in [crf-4]); in photo terms theta_front = (183.25 - theta_photo) mod 360. Lugs 24 to 60, 143 to 179 and 254 to 308.5 deg, pin 19 to 30.5 deg, good to about 4 deg (outline stroke and hand tracing). A Soviet lens stands in for a Zeiss Sonnar",
      confidence: "medium",
    },
    {
      ref: "crf-6",
      sourceType: "field_photo",
      citation:
        "“Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “CKoutermount.jpg,” captioned “Jupiter-9 85 mm f/2 (Lens' upside at 6 o'clock).” Accessed 2026-12-03.",
      liveUrl: "https://japb.net/theory/lensmounts/contax-kiev/",
      archiveUrl: "https://japb.net/wp-content/uploads/2022/03/CKoutermount.jpg",
      archiveDate: "2026-12-03",
      appliesTo:
        "lens-rear view of an outer-bayonet lens, square-on, with JAPB's outlines around the bayonet ring (callout 6), the release catch (7) and the three prongs of the inner tube (8). Turned 180 deg per the caption and mirrored: theta_front = (180 - theta_photo) mod 360. The hooks are the stretches where the traced ring edge steps inward (about 261 px against 277 px for the openings, centre fitted to the trace): 318.5 to 34, 76.5 to 141.5 and 184 to 258 deg; catch 84 to 108 deg; prongs 292 to 4, 73 to 104.5 and 193 to 224.5 deg, each within 4 deg of the centre of an inner-bayonet entry gap in [crf-4], which supports the caption's clocking. Good to about 5 deg",
      confidence: "medium",
    },
    {
      ref: "crf-7",
      sourceType: "field_photo",
      citation:
        "“Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “camera-end-of-mount.jpg,” captioned “Kiev 4M.” Accessed 2026-12-03.",
      liveUrl: "https://japb.net/theory/lensmounts/contax-kiev/",
      archiveUrl: "https://japb.net/wp-content/uploads/2022/03/camera-end-of-mount.jpg",
      archiveDate: "2026-12-03",
      appliesTo:
        "camera-front view, nearly square-on, of a Kiev 4M without a lens, used unmirrored as a cross-check of [crf-4]: JAPB's outlines of the outer lugs (callout 3) read 330 to 32, 108 to 144 and 217 to 253 deg and the front-plate red dot about 70 deg. The helicoid is not at infinity here (the inner catch, callout 2, sits near 292 deg), so no inner-bayonet angle is taken from it, although its entry gaps keep the same spacing from the catch as in [crf-4]",
      confidence: "medium",
    },
    {
      ref: "crf-8",
      sourceType: "secondary",
      citation:
        "N. D. Panfilov and A. A. Fomin (comp. and ed.), Kratkii spravochnik fotoliubitelia (Short handbook for the amateur photographer), 3rd ed., Moscow: Iskusstvo, 1985, Table II.1, p. 41; scan in the ImWerden library. Accessed 2026-12-03.",
      liveUrl: "https://imwerden.de/publ-11619",
      archiveUrl: "https://imwerden.de/pdf/kratky_spravochnik_fotolyubitelya_1985__ocr.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "table of working distances (rabochii otrezok) of Soviet cameras: Kiev-4 31.85 ± 0.02 mm and Kiev-5 34.85 ± 0.02 mm. The table names cameras, not bayonets; the Kiev-4 figure is read as the inner-bayonet seat (its standard 5 cm Jupiter-8 sits in the inner bayonet) and the Kiev-5 figure, which equals the outer-bayonet register in [crf-1] and [crf-3], as the outer seat",
      confidence: "medium",
    },
    {
      ref: "crf-m1",
      sourceType: "official",
      citation:
        "Zeiss Ikon, Contax II instruction book (English), section V, “Changing the lenses,” pp. 22–24; scan in M. Butkus’s camera manual library. Accessed 2026-11-21.",
      liveUrl: "https://butkus.org/chinon/zeiss_ikon/zeiss_ikon_contax_ii/zeiss_ikon_contax_ii.htm",
      archiveUrl: "https://www.cameramanuals.org/zeiss_ikon/zeiss_ikon_contax_ii.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "5 cm lenses in the inner bayonet and all others in the outer; red dots set opposite each other; lens turned to the left to lock and to the right to release; spring catch for 5 cm lenses and a catch on the side of other lenses; outer-bayonet lenses turned through 90 deg to remove",
      confidence: "high",
    },
    {
      ref: "crf-m2",
      sourceType: "official",
      citation:
        "Zeiss Ikon, Contax IIa instruction book (English), “Changing the lenses,” pp. 28–29, figs. 36–38; scan in M. Butkus’s camera manual library. Accessed 2026-11-21.",
      liveUrl: "https://butkus.org/chinon/zeiss_ikon/zeiss_ikon_contax_iia/zeiss_ikon_contax_iia.htm",
      archiveUrl: "https://cameramanuals.org/zeiss_ikon/zeiss_ikon_contax_iia.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "post-war bodies use the same procedure: lenses changed with the mount locked at infinity, red dots opposite, lens turned to the left (anti-clockwise) until the catch snaps",
      confidence: "high",
    },
    {
      ref: "crf-p1",
      sourceType: "patent",
      citation:
        "H. Küppenbender, M. Nowicki, E. Goldberg and A. Mende, “Photographic camera with finder,” US1973213A, filed 1932-02-27 (Germany 1931-04-11), granted 1934-09-11. Accessed 2026-11-21.",
      liveUrl: "https://patents.google.com/patent/US1973213A/en",
      archiveUrl: "https://patentimages.storage.googleapis.com/81/23/f8/e94f19bc0ae401/US1973213.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "arrangement only, from the description and the axial section in fig. 7: bayonet lock 40 holds the normal objective on the rotating stem 8, bayonet lock 34 holds other objectives on the camera, and latch 35 couples their inner part 36 to the stem. No dimensions, angles or front view.",
      confidence: "medium",
    },
  ],

  openQuestions: [
    {
      issue:
        "Every body angle here comes from photographs of Kiev bodies, not from a dimensioned drawing or a Zeiss Ikon body. Lug ends, gap edges, the catch and the red dots are good to about 3 deg at best; a second Kiev photograph [crf-7] agrees on the outer lugs and the outer red dot within 5 deg.",
      affectedFields: ["cameraSideFeatures", "lockGeometry.insertionAngleDeg", "lockGeometry.lockAngleDeg"],
      candidateValues: [],
      resolution:
        "Replace with a Zeiss Ikon or Arsenal works drawing, a repair manual with a dimensioned mount, or a calibrated measurement of a Contax body. Searched without result: Zeiss Ikon patents (US1973213A has no front view; US2830513A is a later, different mount), Maizenberg's Soviet repair book, GOST 10332-63 (covers other mounts), Zeiss Historica Spring 2012. Pass 2 (2026-12-03): JAPB's Contax/Kiev page (two lens-rear and one body photograph, used here); the 1985 Kratkii spravochnik fotoliubitelia (registers only, no bayonet drawing); a Russian web search for the Sovetskoe Foto 1981 no. 4 article (Gutskin) found no scan.",
    },
    {
      issue:
        "Lens-side angles come from one Jupiter-8M and one Jupiter-9, both Soviet lenses, read off JAPB's hand-drawn outlines; good to about 4 to 5 deg. The inner lugs are clocked by the lock pin at the body catch, the outer hooks by the caption's statement that the lens's top is at 6 o'clock in the photograph (the sleeve prongs, read the same way, fall within 4 deg of the inner entry gaps). The 50 mm lens flange diameter and the lug engagement plane in the axial view are still the earlier stand-in [crf-2], and no lug or hook thickness is sourced.",
      affectedFields: [
        "lensSideFeatures",
        "coreDimensions.lensMountOuterDiameterMm",
        "axialStack",
        "mechanicalCouplings",
      ],
      candidateValues: [],
      resolution:
        "Confirm on a Zeiss Ikon 5 cm Sonnar or Tessar and a Zeiss outer-mount lens, square-on and calibrated. Fig. 38 of the Contax IIa instruction book shows an outer-mount lens rear, but at an angle that cannot be scaled.",
    },
    {
      issue:
        "The turn that locks a 5 cm lens in the inner bayonet is not stated; the instruction books say only a slight turn. The Kiev photograph gives about 47 deg, from the red dot at 71 deg to the catch at 24.5 deg; the Jupiter-8M lugs, placed with their pin at the red dot, then sit centred in the entry gaps within 4 deg, which supports it.",
      affectedFields: ["cameraSideFeatures", "lensSideFeatures"],
      candidateValues: [47],
      resolution: "Confirm on a body, or from a drawing of the helicoid ring.",
    },
    {
      issue:
        "The 90 deg turn of the outer bayonet (Contax II book) does not fit the measured hooks. With the hooks where the Jupiter-9 photograph puts them on a locked lens, a turn of about 68 to 73 deg brings every hook clear of the body lugs at insertion, with each body lug inside a hook opening; at 90 deg each hook would overlap the next body lug by about 15 deg. Either the book's 90 deg is a round figure, the caption's clocking is off by about 15 deg (the sleeve prongs argue against that), or Soviet lenses differ from Zeiss ones. The stored lock geometry keeps the stated 90 deg.",
      affectedFields: [
        "lockGeometry.lockRotationDeg",
        "lockGeometry.lockAngleDeg",
        "lensSideFeatures.lens-outer-hook-1..3",
      ],
      candidateValues: [90, 70],
      resolution: "Measure the turn on a Contax body with a Zeiss outer-mount lens, or find a works drawing.",
    },
    {
      issue:
        "The side catch of an outer-mount lens is now drawn from the Jupiter-9 photograph, but the body feature it engages is not sourced. The pin in the front plate beside the mount, near 47 deg on the Kiev photograph, is not drawn either, because no usable source states its function.",
      affectedFields: ["lensSideFeatures.lens-outer-catch", "cameraSideFeatures"],
      candidateValues: [],
      resolution: "Find a repair manual or parts drawing for the Contax II or IIa front plate and an outer-mount lens.",
    },
    {
      issue:
        "The nominal throat was 44 mm; it is now the 36 mm inner bayonet. The 44 mm in general mount tables matches no opening on the photograph, where the bore scales to about 36 mm and the clear opening inside the lip to about 34.4 mm.",
      affectedFields: ["coreDimensions.nominalThroatDiameterMm", "coreDimensions.effectiveClearApertureMm"],
      candidateValues: [36, 44],
      resolution: "Confirm the bore and lip diameters against a works drawing or a measured body.",
    },
    {
      issue:
        "Sources disagree on the inner register. Russian Wikipedia gives 31.85 mm (3.00 mm behind the outer seat), and the 1985 Soviet handbook [crf-8] gives 31.85 ± 0.02 mm for the Kiev-4; a Japanese adapter review gives 31.75 mm. 31.85 mm is kept, but both printed figures are for Kiev bodies, not Zeiss Ikon ones.",
      affectedFields: ["axialStack"],
      candidateValues: [31.85, 31.75],
      resolution: "Confirm the Zeiss Ikon figure against a Zeiss Ikon drawing or the original Sovetskoe Foto table.",
    },
  ],
} satisfies MountSpecInput;

export default CONTAX_RF_MOUNT;
