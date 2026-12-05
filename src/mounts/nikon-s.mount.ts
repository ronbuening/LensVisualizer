/**
 * Nikon S rangefinder mount SVG specification.
 *
 * The Nikon S mount (Nikon I of 1948 through the SP, S3 and S4) follows the Contax double bayonet: an
 * inner bayonet in the body's rotating focusing helicoid for 5 cm lenses, and three fixed outer lugs for
 * wide-angle and telephoto lenses, which carry their own helicoid. What Nikon changed is the focusing
 * movement, which is matched to a 5 cm lens of slightly shorter focal length than the Contax one, so
 * long and fast lenses from one system do not focus correctly on the other. That difference is in the
 * helicoid, not in anything these figures draw.
 *
 * Profiles: the base holds the throat, the two front rings, the red-dot index and the register.
 * `nikon-s/inner-bayonet` adds the lip segments (claws) of the helicoid bore, the spring catch and the
 * 5 cm lens's lugs. `nikon-s/outer-bayonet` adds the body lugs, the lens hooks and the lens's release
 * claw, and is the profile the MVP figure renders. Every body carries both bayonets; the split is by
 * which one a lens uses.
 *
 * Evidence: nothing here is copied from the Contax specification. The register and the bayonet
 * diameters are Wikipedia figures [ns-1, ns-3, ns-4]. Mounting direction, red dots and catches are
 * stated in Nippon Kogaku's Nikon SP instruction book [ns-m1] and in Nikon's own instructions for the
 * S3 2000 and SP 2005 reissues [ns-m3, ns-m2]. Every body angle is scaled off one photograph of a Nikon
 * SP body [ns-5], so it is `photo_scaled`; the outer lugs are good to about 3 deg and the inner gap
 * edges, which sit in shadow, to about 5 deg. Lens-side lug widths are still the earlier stand-in
 * [ns-2]. See openQuestions.
 */

import type { CameraSideFeature, LensSideFeature, MountProfileId, MountSpecInput } from "../types/mount.js";
import { dirV, naV, unknownV, v } from "../optics/mount/authoring.js";

const BASE: MountProfileId = "nikon-s/base";
const INNER: MountProfileId = "nikon-s/inner-bayonet";
const OUTER: MountProfileId = "nikon-s/outer-bayonet";

const W = ["ns-1"]; // Wikipedia register table
const STANDIN = ["ns-2"]; // earlier label-only estimate, kept only where nothing better exists
const NW = ["ns-3"]; // Wikipedia, Nikon S-mount infobox
const LM = ["ns-4"]; // Wikipedia, Lens mount comparison table
const P = ["ns-5"]; // Wikimedia Commons photograph of a Nikon SP body, camera-front view
const PN = ["ns-5", "ns-3"]; // radius scaled off the photograph against the published 49 mm
const M = ["ns-m1"]; // Nikon SP instruction book
const MR = ["ns-m1", "ns-m2", "ns-m3"]; // original SP book plus Nikon's S3 2000 and SP 2005 reissue books
const RW = ["ns-6"]; // Russian Wikipedia on the Contax mount and its Nikon variant

/** Stand-in angular width of a lens lug or hook; no lens-rear source gives the real widths. */
const LENS_LUG_SPAN_DEG = 32;

/** Turn from the 66 deg red dot to the 25.5 deg spring catch on the Nikon SP photograph. */
const INNER_LOCK_TURN_DEG = 40.5;

const norm = (deg: number): number => ((deg % 360) + 360) % 360;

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
    innerRadiusMm: v(17, "secondary", LM),
    outerRadiusMm: v(18.25, "secondary", NW),
    depthMm: unknownV(P),
    matesWith: `lens-lug-${index}`,
    shapeNotes:
      "lip segment (claw) of the helicoid bore that a 5 cm lens's lug turns in behind. The three open entry gaps between the segments (288 to 0, 60 to 106 and 181 to 233 deg) are unequal. Gap edges read off the Nikon SP photograph with the shadows lifted, good to about 5 deg, and which arcs are the gaps is read from the darker, deeper arcs; the claws are the metal between them. The ring turns with focusing; angles are for the infinity lock, where lenses are changed. Inner radius is half the 34 mm throat in the mount table, taken as the clear opening inside the lip.",
  };
}

/**
 * Lug of the 5 cm lens, drawn where it sits on a mounted, locked lens: centred in its entry gap when the
 * red dots meet, then turned anti-clockwise with the lens to the catch.
 */
function innerLug(index: number, gapCenterDeg: number): LensSideFeature {
  const centerDeg = norm(gapCenterDeg - INNER_LOCK_TURN_DEG);
  return {
    featureId: `lens-lug-${index}`,
    featureType: "bayonet_lug",
    profileId: INNER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", P),
    startAngleDeg: v(norm(centerDeg - LENS_LUG_SPAN_DEG / 2), "photo_scaled", STANDIN),
    endAngleDeg: v(norm(centerDeg + LENS_LUG_SPAN_DEG / 2), "photo_scaled", STANDIN),
    innerRadiusMm: v(17, "secondary", LM),
    outerRadiusMm: v(18.25, "secondary", NW),
    thicknessMm: unknownV(STANDIN),
    matesWith: `body-slot-${index}`,
    shapeNotes: `lug on the rear barrel of a 5 cm lens, drawn on a mounted, locked lens behind the claw of the same number. The centre is the centre of the entry gap it passes (${gapCenterDeg} deg) less the 40.5 deg turn from the red dot to the catch, both read off the Nikon SP photograph; it assumes the lug is centred in its gap at insertion, which no Nikon source confirms. The 32 deg width is the earlier stand-in, not a measurement; radii are copied from the body lip.`,
  };
}

/** Fixed lug of the outer bayonet on the body. */
function outerLug(index: number, startDeg: number, endDeg: number, centerDeg: number): CameraSideFeature {
  return {
    featureId: `body-outer-lug-${index}`,
    featureType: "outer_bayonet_lug",
    profileId: OUTER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", P),
    startAngleDeg: v(startDeg, "photo_scaled", P),
    endAngleDeg: v(endDeg, "photo_scaled", P),
    innerRadiusMm: v(23.1, "photo_scaled", PN),
    outerRadiusMm: v(24.5, "secondary", NW),
    depthMm: unknownV(P),
    matesWith: `lens-outer-hook-${index}`,
    shapeNotes:
      "outward lug on the fixed ring; the top one carries the depth-of-field scale. Ends read off the Nikon SP photograph, good to about 3 deg. Outer radius is half the 49 mm external bayonet diameter in the infobox; the root radius is scaled off the photograph against it.",
  };
}

/** Inward hook of an outer-bayonet lens, stored at the angle of the body lug it locks behind. */
function outerHook(index: number, centerDeg: number): LensSideFeature {
  return {
    featureId: `lens-outer-hook-${index}`,
    featureType: "outer_bayonet_hook",
    profileId: OUTER,
    count: 1,
    centerAngleDeg: v(centerDeg, "photo_scaled", P),
    startAngleDeg: v(norm(centerDeg - LENS_LUG_SPAN_DEG / 2), "photo_scaled", STANDIN),
    endAngleDeg: v(norm(centerDeg + LENS_LUG_SPAN_DEG / 2), "photo_scaled", STANDIN),
    innerRadiusMm: v(23.1, "photo_scaled", PN),
    outerRadiusMm: v(24.5, "secondary", NW),
    thicknessMm: unknownV(STANDIN),
    matesWith: `body-outer-lug-${index}`,
    shapeNotes:
      "inward hook inside the skirt of a wide-angle or telephoto lens. Centre and radii are copied from the body lug; the 32 deg width is the earlier stand-in, not a measurement.",
  };
}

const NIKON_S_MOUNT = {
  mountId: "nikon-s",
  displayLabel: "Nikon S",
  projectNote:
    "Nikon S rangefinder double bayonet: an inner bayonet in the body's focusing helicoid for 5 cm lenses and a fixed outer bayonet for wide-angle and telephoto lenses.",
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
      referenceGrade: ["lens_side_lug_widths", "inner_register", "contax_compatibility_offsets"],
    },
    profileModel: {
      baseProfileId: BASE,
      selectedMvpProfileId: OUTER,
      variantStrategy: "variant_profiles_defined",
      variantProfiles: [
        {
          profileId: BASE,
          profileType: "base",
          appliesTo: "Nikon I, M, S, S2, SP, S3, S4 and S3M bodies",
          adds: [
            "bore of the focusing helicoid (internal bayonet diameter)",
            "rotating helicoid ring with the distance scale",
            "fixed outer ring",
            "red-dot mounting index on the front plate",
            "34.85 mm register",
          ],
          removes: ["electrical contacts", "SLR mirror clearance"],
          changes: [],
          cameraSideOverlayLayers: ["camera-side-variant-mechanical"],
          lensSideOverlayLayers: ["lens-side-variant-mechanical"],
          status: "partial",
          sourceRefs: [...W, ...NW, ...LM, ...P, ...MR, ...RW, ...STANDIN],
        },
        {
          profileId: INNER,
          profileType: "variant",
          appliesTo: "standard 5 cm lenses, which have no helicoid and focus with the body's",
          adds: [
            "three unequal lip segments (claws) in the helicoid bore, with entry gaps between them",
            "spring catch (lens release spring) on the helicoid ring that holds the lens's red-dot projection",
          ],
          removes: ["outer bayonet lugs and hooks (present on the body but not used by these lenses)"],
          changes: [
            "lens turns counter-clockwise, seen from the front, until it clicks; about 41 deg from the red dot to the catch on the Nikon SP photograph",
          ],
          cameraSideOverlayLayers: [],
          lensSideOverlayLayers: [],
          status: "partial",
          sourceRefs: [...NW, ...LM, ...P, ...M, "ns-m3", ...STANDIN],
        },
        {
          profileId: OUTER,
          profileType: "variant",
          appliesTo: "wide-angle and telephoto lenses, which carry their own focusing helicoid",
          adds: [
            "three fixed outward lugs on the outer ring",
            "three inward hooks in the lens skirt",
            "release claw (safety catch) on the lens barrel",
          ],
          removes: ["inner bayonet as a lens seat"],
          changes: [
            "lens turns counter-clockwise, seen from the front, until it clicks and the release claw on the lens springs back; the angle of the turn is not stated",
          ],
          cameraSideOverlayLayers: [],
          lensSideOverlayLayers: [],
          status: "partial",
          sourceRefs: [...NW, ...P, ...MR, ...STANDIN],
        },
      ],
    },
  },

  coreDimensions: {
    flangeFocalDistanceMm: v(34.85, "secondary", [...W, ...NW]),
    nominalThroatDiameterMm: v(36.5, "secondary", NW),
    effectiveClearApertureMm: v(34, "secondary", LM),
    cameraMountOuterDiameterMm: v(49, "secondary", NW),
    lensMountOuterDiameterMm: v(50, "photo_scaled", STANDIN),
    contactCount: naV(),
  },

  // Lock geometry is that of the selected outer-bayonet profile. The instruction book gives the
  // direction but not the angle of the turn.
  lockGeometry: {
    insertionAngleDeg: v(66, "photo_scaled", P),
    lockAngleDeg: unknownV(M),
    lockRotationDeg: unknownV(M),
    lockRotationDirection: dirV("counterclockwise", "official", MR),
  },

  cameraSideFeatures: [
    {
      featureId: "body-throat",
      featureType: "body_throat",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "secondary", NW),
      startAngleDeg: v(0, "secondary", NW),
      endAngleDeg: v(360, "secondary", NW),
      innerRadiusMm: v(0, "secondary", NW),
      outerRadiusMm: v(18.25, "secondary", NW),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "bore of the body's focusing helicoid at the internal bayonet, 36.5 mm in the infobox; the mount table gives a 34 mm throat, taken here as the clear opening inside the lip",
    },
    {
      featureId: "body-helicoid-ring",
      featureType: "mount_ring",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", P),
      startAngleDeg: v(0, "photo_scaled", P),
      endAngleDeg: v(360, "photo_scaled", P),
      innerRadiusMm: v(18.25, "secondary", NW),
      outerRadiusMm: v(21.4, "photo_scaled", PN),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "front face of the rotating helicoid, with the black distance scale; it carries the inner bayonet and turns with focusing. Outer edge scaled off the Nikon SP photograph.",
    },
    {
      featureId: "body-mount-ring",
      featureType: "mount_ring",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", P),
      startAngleDeg: v(0, "photo_scaled", P),
      endAngleDeg: v(360, "photo_scaled", P),
      innerRadiusMm: v(21.4, "photo_scaled", PN),
      outerRadiusMm: v(23.1, "photo_scaled", PN),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "fixed ring around the helicoid, with the focusing index at 12 o'clock; the outer bayonet lugs stand out from it. Radii scaled off the Nikon SP photograph, good to about half a millimetre.",
    },
    innerClaw(1, 0, 60, 30),
    innerClaw(2, 106, 181, 143.5),
    innerClaw(3, 233, 288, 260.5),
    outerLug(1, 332, 26, 359),
    outerLug(2, 109, 141, 125),
    outerLug(3, 219, 249, 234),
    {
      featureId: "body-index-mark",
      featureType: "index_mark",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(66, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: v(26.6, "photo_scaled", PN),
      depthMm: naV(),
      matesWith: "lens-index-mark",
      shapeNotes:
        "red dot on the front plate beside the mount; the lens's red dot is set against it before the lens goes on, for both bayonets. Angle and radius scaled off the Nikon SP photograph.",
    },
    {
      featureId: "body-lock-pin",
      featureType: "lock_pin",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(25.5, "photo_scaled", P),
      startAngleDeg: v(20, "photo_scaled", P),
      endAngleDeg: v(31, "photo_scaled", P),
      innerRadiusMm: v(20.2, "photo_scaled", PN),
      outerRadiusMm: v(20.7, "photo_scaled", PN),
      depthMm: unknownV(P),
      matesWith: "lens-lock-notch",
      shapeNotes:
        "spring catch: a flat spring screwed to the helicoid ring, free end with its button near 15 deg, over a recess from about 20 to 31 deg where the lens is held. Pressing the spring with the left thumb frees the lens (the lens release spring of the S3 2000 instructions). Position scaled off the Nikon SP photograph.",
    },
  ],

  lensSideFeatures: [
    {
      featureId: "lens-throat",
      featureType: "lens_throat",
      profileId: BASE,
      count: 1,
      centerAngleDeg: unknownV(M),
      startAngleDeg: unknownV(M),
      endAngleDeg: unknownV(M),
      innerRadiusMm: unknownV(M),
      outerRadiusMm: unknownV(M),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes:
        "rear barrel of the lens that enters the helicoid bore; its diameter and rear opening are not sourced for either lens class, so it is drawn as a placeholder at the bore",
    },
    {
      featureId: "lens-index-mark",
      featureType: "index_mark",
      profileId: BASE,
      count: 1,
      centerAngleDeg: v(66, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: unknownV(P),
      outerRadiusMm: unknownV(P),
      thicknessMm: naV(),
      matesWith: "body-index-mark",
      shapeNotes:
        "red dot on the lens, stored at the body's red dot, where the lens goes on. On a standard lens it is on the projection of the barrel that the spring catch later holds (S3 2000 instructions); on wide-angle and telephoto lenses it is on the barrel (SP 2005 instructions). Its radius is not sourced",
    },
    innerLug(1, 83),
    innerLug(2, 207),
    innerLug(3, 324),
    {
      featureId: "lens-lock-notch",
      featureType: "lock_notch",
      profileId: INNER,
      count: 1,
      centerAngleDeg: v(25.5, "photo_scaled", P),
      startAngleDeg: unknownV(P),
      endAngleDeg: unknownV(P),
      innerRadiusMm: v(20.2, "photo_scaled", PN),
      outerRadiusMm: v(20.7, "photo_scaled", PN),
      thicknessMm: unknownV(P),
      matesWith: "body-lock-pin",
      shapeNotes:
        "the projection on the barrel of a 5 cm lens that carries its red dot and is held by the spring catch (S3 2000 instructions: the lens comes off when the projection's red dot is turned back to the body's); stored at the catch, with radii copied from the body recess. Its width is not sourced.",
    },
    {
      featureId: "lens-mount-ring",
      featureType: "lens_mount_ring",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(0, "photo_scaled", STANDIN),
      startAngleDeg: v(0, "photo_scaled", STANDIN),
      endAngleDeg: v(360, "photo_scaled", STANDIN),
      innerRadiusMm: v(23.1, "photo_scaled", PN),
      outerRadiusMm: v(25, "photo_scaled", STANDIN),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes:
        "skirt of the lens that fits over the body's outer ring. Inner radius copied from the ring it seats on; the 50 mm outer diameter is the earlier stand-in.",
    },
    outerHook(1, 359),
    outerHook(2, 125),
    outerHook(3, 234),
    {
      featureId: "lens-outer-catch",
      featureType: "lens_release_button",
      profileId: OUTER,
      count: 1,
      centerAngleDeg: v(95, "photo_scaled", ["ns-m2"]),
      startAngleDeg: unknownV(["ns-m2"]),
      endAngleDeg: unknownV(["ns-m2"]),
      innerRadiusMm: unknownV(["ns-m2"]),
      outerRadiusMm: unknownV(["ns-m2"]),
      thicknessMm: unknownV(["ns-m2"]),
      matesWith: "",
      shapeNotes:
        "release claw on the barrel of a wide-angle or telephoto lens (the safety catch; lens release claw in the SP 2005 instructions): pressed to free the lens, it springs back when the lens locks. Read off fig. 17 of the SP 2005 instructions, an oblique front view of a W-Nikkor 3.5 cm f/1.8 locked on the body, where it sits at about 3 o'clock; the view is oblique, so the angle is good to about 15 deg. Drawn as a marker at a placeholder radius; the body feature it engages is not sourced.",
    },
  ],

  axialStack: [
    {
      planeId: "flange_datum",
      zPositionMm: v(0, "secondary", NW),
      thicknessMm: v(0, "secondary", NW),
      diameterMm: v(49, "secondary", NW),
    },
    {
      planeId: "bayonet_lug_engagement",
      zPositionMm: v(1.2, "photo_scaled", STANDIN),
      thicknessMm: v(1.8, "photo_scaled", STANDIN),
      diameterMm: v(47, "photo_scaled", STANDIN),
    },
    {
      planeId: "sensor_film_plane",
      zPositionMm: v(-34.85, "secondary", [...W, ...NW]),
      thicknessMm: v(0, "secondary", W),
      diameterMm: v(43.3, "secondary", W),
    },
  ],

  contacts: [],

  mechanicalCouplings: [
    {
      featureId: "rangefinder-focusing-coupler",
      side: "both",
      profileId: BASE,
      centerAngleDeg: v(180, "photo_scaled", STANDIN),
      radiusMm: v(18, "photo_scaled", STANDIN),
      sizeOrTravel: "helical/cam coupling",
      function: "couples lens focus to rangefinder mechanism",
      compatibilityNotes:
        "marker position is the earlier stand-in; the coupling runs through the body helicoid, whose movement is matched to Nikon's own 5 cm lens rather than the Contax one",
    },
  ],

  screwsGasketsBaffles: [],

  svgLayers: {
    mvpRequired: ["datum-axis", "camera-side-metal", "lens-side-metal", "axial-section", "uncertainty"],
    conditionalCoreRequired: ["clear-aperture", "camera-side-core-interface", "lens-side-core-interface"],
    variantRequired: ["camera-side-variant-mechanical", "lens-side-variant-mechanical"],
  },

  sourceRefs: [
    {
      ref: "ns-1",
      sourceType: "secondary",
      citation: "“Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03.",
      liveUrl: "https://en.wikipedia.org/wiki/Flange_focal_distance",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397",
      archiveDate: "2026-12-03",
      appliesTo: "Nikon S-mount row: 34.85 mm register",
      confidence: "medium",
    },
    {
      ref: "ns-2",
      sourceType: "secondary",
      citation: "Nikon S rangefinder mount visual references. Accessed 2026-06-06.",
      liveUrl: "camera-wiki / Nikon S mount references",
      archiveUrl: "unknown",
      archiveDate: "unknown",
      appliesTo:
        "stand-in values only: 32 deg lens lug and hook width, 50 mm lens flange diameter, lug engagement plane in the axial view, rangefinder coupling marker",
      confidence: "low",
    },
    {
      ref: "ns-3",
      sourceType: "secondary",
      citation: "“Nikon S-mount,” Wikipedia, revision of 2026-10-07. Accessed 2026-11-21.",
      liveUrl: "https://en.wikipedia.org/wiki/Nikon_S-mount",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Nikon_S-mount&oldid=1378943424",
      archiveDate: "2026-11-21",
      appliesTo:
        "infobox: 36.5 mm internal bayonet and 49 mm external bayonet, 34.85 mm flange distance, three tabs. The infobox figures carry no citation there.",
      confidence: "low",
    },
    {
      ref: "ns-4",
      sourceType: "secondary",
      citation: "“Lens mount,” Wikipedia, revision of 2026-11-13, comparison table. Accessed 2026-11-21.",
      liveUrl: "https://en.wikipedia.org/wiki/Lens_mount",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741",
      archiveDate: "2026-11-21",
      appliesTo: "Nikon S row: 34.85 mm flange focal distance and 34 mm throat",
      confidence: "medium",
    },
    {
      ref: "ns-5",
      sourceType: "field_photo",
      citation:
        "S. Shenoy, “Nikon-S-mount.jpg,” Wikimedia Commons, 2009-11-21, CC BY 3.0 (Nikon SP body without lens). Accessed 2026-11-21.",
      liveUrl: "https://commons.wikimedia.org/wiki/File:Nikon-S-mount.jpg",
      archiveUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Nikon-S-mount.jpg",
      archiveDate: "2026-11-21",
      appliesTo:
        "camera-front view of a Nikon SP with no lens and focus at infinity; the mount sits right of the frame centre but its front rings image as circles, so angles were read directly in the camera-front frame, with no mirroring: outer lug ends, inner slot edges, spring catch and red dot. Radii are scaled against the 49 mm external bayonet.",
      confidence: "medium",
    },
    {
      ref: "ns-m1",
      sourceType: "official",
      citation:
        "Nippon Kogaku, Nikon SP Instructions, “Changing Lenses,” pp. 14–15, figs. 14–15; scan in M. Butkus’s camera manual library. Accessed 2026-11-21.",
      liveUrl: "https://butkus.org/chinon/nikon/nikon_sp/nikon_sp.htm",
      archiveUrl: "https://www.cameramanuals.org/nikon_pdf/nikon_sp.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "lenses changed at infinity; red dot on the lens lined up with the red dot on the body; lens turned counter-clockwise until it clicks and clockwise to remove; spring catch for the standard lens and a safety catch on wide-angle and telephoto lenses",
      confidence: "high",
    },
    {
      ref: "ns-m2",
      sourceType: "official",
      citation:
        "Nikon Corporation, ニコンSP 復刻モデル 使用説明書 (Nikon SP Limited Edition instructions, Japanese), 2005, pp. 20, 32 and 42, figs. 17 and 37. Accessed 2026-12-03.",
      liveUrl: "https://nij.nikon.com/support/manual/slr/SP_(10)02.pdf",
      archiveUrl: "https://nij.nikon.com/support/manual/slr/SP_(10)02.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "text: both distance scales at infinity; the lens's index or red dot set to the body's red dot; the lens turned to the left (anti-clockwise) until it clicks and stops, for the supplied W-Nikkor 3.5 cm f/1.8 (p. 20) and for wide-angle and telephoto lenses (p. 32); the claw on the lens springs back when locked and is pressed to remove; lens mount listed as the Nikon S bayonet (p. 42). Fig. 17, an oblique front view, is the only basis for the release claw's angle. Maker-hosted PDF; no independent copy was found, so the archive field repeats it",
      confidence: "high",
    },
    {
      ref: "ns-m3",
      sourceType: "official",
      citation:
        "Nikon Corporation, ニコンS3 2000年記念モデル 使用説明書 (Nikon S3 Year 2000 Limited Edition instructions, Japanese), pp. 12 and 31, figs. 6 and 36. Accessed 2026-12-03.",
      liveUrl: "https://nij.nikon.com/support/manual/slr/S3_Jp_03.pdf",
      archiveUrl: "https://nij.nikon.com/support/manual/slr/S3_Jp_03.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "text: to remove the standard 50 mm lens, set infinity, press the lens release spring with the left thumb and turn the barrel to the right (seen facing the lens) until the red dot on the barrel's projection meets the body's red dot (p. 12); wide-angle and telephoto lenses go on with the red dots together, turn to the left (anti-clockwise) until they click, and the claw on the barrel springs back (p. 31). Maker-hosted PDF; no independent copy was found, so the archive field repeats it",
      confidence: "high",
    },
    {
      ref: "ns-6",
      sourceType: "secondary",
      citation:
        "“Байонет Contax RF,” Russian Wikipedia, revision of 2025-07-16; its Nikon passage cites K. Nakamura (Photoethnography) and S. Gandy (CameraQuest). Accessed 2026-11-21.",
      liveUrl: "https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF",
      archiveUrl:
        "https://ru.wikipedia.org/w/index.php?title=%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF&oldid=146423487",
      archiveDate: "2026-11-21",
      appliesTo:
        "the Nikon variant of the mount: focusing movement worked out for a 51.6 mm lens instead of the Contax 52.3 mm, a difference of up to 7 deg of ring rotation at the closest distance, and Contax lenses focusing exactly on a Nikon body only at infinity. Not used for any Nikon dimension.",
      confidence: "medium",
    },
  ],

  openQuestions: [
    {
      issue:
        "Every body angle here comes from one photograph of a Nikon SP body, not from a dimensioned drawing. Outer lug ends, the catch and the red dot are good to about 3 deg; the inner gap edges sit in shadow and are good to about 5 deg.",
      affectedFields: ["cameraSideFeatures", "lockGeometry.insertionAngleDeg"],
      candidateValues: [],
      resolution:
        "Replace with a Nippon Kogaku drawing, a repair manual with a dimensioned mount, or a calibrated measurement of a body. The Nikon SP repair manual compiled by E. Romney (1984) shows the focusing mount only in undimensioned exploded views and sets the flange distance with shims without stating it. Pass 2 (2026-12-03): Nikon's own S3 2000 and SP 2005 reissue instructions (nij.nikon.com) give procedure and direction only, and their mount photographs are oblique; Wikimedia Commons has only the one SP photograph in its Nikon S-mount category; Richard Haw's Nikkor-H.C 5 cm teardown has no square-on mount view.",
    },
    {
      issue:
        "The instruction books give the direction of the locking turn but not its angle. The Zeiss Ikon Contax II book states 90 deg for outer-bayonet lenses, and the outer lugs measured here sit within about 3 deg of those on a Contax-pattern body, but no usable source states the Nikon angle. The inner bayonet's 40.5 deg turn (red dot to catch) also places the 5 cm lens's lugs, so an error in it moves them too.",
      affectedFields: ["lockGeometry.lockRotationDeg", "lockGeometry.lockAngleDeg", "lensSideFeatures.lens-lug-1..3"],
      candidateValues: [90],
      resolution:
        "Confirm on a body or from Nippon Kogaku documentation; then set the lock angle from the 66 deg red dot.",
    },
    {
      issue:
        "Lens-side lug and hook widths are a 32 deg stand-in from the earlier label-only reference [ns-2], as are the 50 mm lens flange diameter and the lug engagement plane in the axial view; the inner lugs are placed by assuming each is centred in its entry gap when the red dots meet. No square-on Nikkor lens-rear source was found. The release claw on wide-angle and telephoto lenses is now placed from an oblique manual photograph only (about 15 deg), at a placeholder radius.",
      affectedFields: ["lensSideFeatures", "coreDimensions.lensMountOuterDiameterMm", "axialStack"],
      candidateValues: [],
      resolution:
        "Measure or photograph square-on the rear of a 5 cm Nikkor and of an outer-mount Nikkor. Pass 2 searched Wikimedia Commons, Richard Haw's repair pages and Ken Rockwell's S-mount pages (the last refused the fetch).",
    },
    {
      issue:
        "The register of the inner bayonet is not drawn. A Japanese adapter review gives 31.95 mm for Nikon S against 31.75 mm for Contax, and one mount list gives 34.54 mm instead of 34.85 mm for the outer register; neither could be added as a source. JAPB's Nikon S page says the Nikon body is 0.31 mm shallower than the Contax (34.85 - 0.31 = 34.54 mm), citing a zeisscamera.com article that no longer loads; that runs opposite to the 31.95 against 31.75 mm claim. Nikon's S3 2000 and SP 2005 instructions give no register.",
      affectedFields: ["axialStack", "coreDimensions.flangeFocalDistanceMm"],
      candidateValues: [31.95, 34.85, 34.54],
      resolution:
        "Confirm both registers from Nikon documentation or a measured body. The Soviet handbook that gives the Kiev registers (Kratkii spravochnik fotoliubitelia, 1985) has no Nikon figure.",
    },
    {
      issue:
        "The nominal throat was 44 mm; it is now the 36.5 mm internal bayonet, with the 34 mm table throat as the clear opening. Both are uncited Wikipedia figures; on the photograph the bore scales to roughly 35.5 mm.",
      affectedFields: ["coreDimensions.nominalThroatDiameterMm", "coreDimensions.effectiveClearApertureMm"],
      candidateValues: [36.5, 34, 44],
      resolution: "Confirm the bore and lip diameters against a drawing or a measured body.",
    },
    {
      issue:
        "What separates Nikon S from Contax is not drawn: the body helicoid is matched to a 5 cm lens of about 51.6 mm focal length against about 52.3 mm for Contax, so the two agree at infinity and drift apart at close range [ns-6]. No helicoid lead or rotation figure was found, and the rangefinder coupling marker is still the earlier stand-in position [ns-2].",
      affectedFields: ["mechanicalCouplings"],
      candidateValues: [],
      resolution: "Add the helicoid lead and the rangefinder cam travel from a repair manual if one states them.",
    },
  ],
} satisfies MountSpecInput;

export default NIKON_S_MOUNT;
